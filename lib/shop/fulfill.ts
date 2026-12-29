import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { sendAlert } from '@/lib/alerts';
import { sendCustomerMail } from '@/lib/mail';
import { SUPPORT_EMAIL } from '@/lib/constants';
import { SUPPLIERS, productById } from './catalog';
import { parseCartMetadata, priceCart } from './cart';
import { formatShopUSD } from './money';

type StripeSession = {
  id?: string;
  payment_status?: string;
  amount_total?: number | null;
  customer_details?: { email?: string | null; name?: string | null; phone?: string | null };
  shipping_details?: { name?: string | null; address?: Record<string, string | null> | null } | null;
  collected_information?: { shipping_details?: { name?: string | null; address?: Record<string, string | null> | null } | null };
  metadata?: Record<string, string> | null;
};

const REVIEW_STATES = new Set(['AK', 'HI', 'PR', 'GU', 'VI', 'AS', 'MP']);

function shippingOf(session: StripeSession) {
  return session.shipping_details || session.collected_information?.shipping_details || null;
}

function addressText(ship: ReturnType<typeof shippingOf>): string {
  const a = ship?.address ?? {};
  return [ship?.name, a.line1, a.line2, [a.city, a.state, a.postal_code].filter(Boolean).join(' '), a.country].filter(Boolean).join(', ');
}

// Record a paid retail Checkout session. Safe to call twice: the Stripe session id is unique.
export async function recordRetailOrder(session: StripeSession): Promise<void> {
  if (!session.id || !['paid', 'no_payment_required'].includes(session.payment_status ?? '')) return;
  const orderNumber = session.metadata?.order_number || session.id;
  const lines = parseCartMetadata(session.metadata?.cart);
  const priced = priceCart(lines);
  const ship = shippingOf(session);
  const state = (ship?.address?.state || '').toUpperCase();
  const needsReview = REVIEW_STATES.has(state) || priced.lines.length === 0;
  const email = session.customer_details?.email || '';
  const fulfillments = priced.suppliers.map((supplier) => ({
    supplier,
    status: 'ready_to_order',
    skus: priced.lines.filter((l) => l.product.supplier === supplier).map((l) => ({ id: l.product.id, supplierSku: l.product.supplierSku, qty: l.qty, name: l.product.name })),
  }));

  const admin = supabaseAdmin();
  let already = false;
  if (admin) {
    const { data } = await admin.from('retail_orders').select('id,status').eq('stripe_session_id', session.id).maybeSingle();
    already = data?.status === 'paid' || data?.status === 'needs_review';
    const row = {
      order_number: orderNumber,
      stripe_session_id: session.id,
      status: needsReview ? 'needs_review' : 'paid',
      email: email || null,
      customer_name: session.customer_details?.name || ship?.name || null,
      phone: session.customer_details?.phone || null,
      shipping: ship ?? null,
      amount_cents: session.amount_total ?? priced.totalCents,
      cart: priced.lines.map((l) => ({ id: l.product.id, qty: l.qty, supplier: l.product.supplier, supplierSku: l.product.supplierSku, priceCents: l.product.priceCents })),
      fulfillments,
      paid_at: new Date().toISOString(),
    };
    const { error } = data
      ? await admin.from('retail_orders').update(row).eq('stripe_session_id', session.id)
      : await admin.from('retail_orders').insert(row);
    if (error) console.error('retail order save', error);
  } else {
    console.error('retail order: SUPABASE_SERVICE_ROLE_KEY missing; owner alert still sent');
  }

  if (already) return;

  const skuLines = priced.lines.map((l) => `${l.qty} x ${l.product.supplierSku} (${SUPPLIERS[l.product.supplier].name}) ${l.product.name}`).join('\n');
  const shipLines = fulfillments.map((f) => `${SUPPLIERS[f.supplier].name}: ${f.skus.map((s) => `${s.qty} x ${s.supplierSku}`).join(', ')}`).join('\n');
  await sendAlert(
    `RETAIL PAID ${orderNumber} ${formatShopUSD(session.amount_total ?? priced.totalCents)}${needsReview ? ' NEEDS REVIEW' : ''}`,
    `Place supplier orders only after checking stock.\n\nShip to:\n${addressText(ship) || 'address missing'}\nEmail: ${email || 'none'}\n\nItems:\n${skuLines || session.metadata?.cart || 'cart missing'}\n\nSplit by supplier:\n${shipLines}\n\nDo not use the install CRM job flow for this order.`,
  ).catch(console.error);

  if (email) {
    const text = `Thank you for your US Water Pros filter order ${orderNumber}.\n\nWe received payment of ${formatShopUSD(session.amount_total ?? priced.totalCents)}. Items may ship separately if they come from more than one supplier.\n\n${skuLines}\n\nShip to: ${addressText(ship)}\n\nQuestions: ${SUPPORT_EMAIL}\nThis retail order is covered by the shop shipping and returns policy, not the local install refund promise.`;
    await sendCustomerMail(email, { subject: `Order ${orderNumber} received`, text, html: `<p>${text.replace(/\n/g, '<br>')}</p>` }).catch(console.error);
  }
}

export function retailAlertPreview(session: StripeSession): string {
  const lines = parseCartMetadata(session.metadata?.cart).map((l) => productById(l.id)?.supplierSku ?? l.id);
  return lines.join(',');
}
