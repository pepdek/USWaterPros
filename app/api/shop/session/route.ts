import { NextRequest, NextResponse } from 'next/server';
import { rateLimited } from '@/lib/guard';
import { parseCartMetadata, priceCart } from '@/lib/shop/cart';
import { retailStripeKey } from '@/lib/shop/site';

// Returns a paid retail session summary for the success page and the purchase event. No card data.
export async function GET(req: NextRequest) {
  if (rateLimited(req, 'shop-session', 30)) return NextResponse.json({ ok: false }, { status: 429 });
  const id = req.nextUrl.searchParams.get('session_id') || '';
  if (!/^cs_[A-Za-z0-9_]+$/.test(id)) return NextResponse.json({ ok: false }, { status: 400 });
  const key = retailStripeKey();
  if (!key) return NextResponse.json({ ok: false }, { status: 503 });
  const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${key}` } });
  const s = await res.json().catch(() => ({}));
  if (!res.ok || s.metadata?.order_type !== 'retail') return NextResponse.json({ ok: false }, { status: 404 });
  const priced = priceCart(parseCartMetadata(s.metadata?.cart));
  return NextResponse.json({
    ok: true,
    paid: s.payment_status === 'paid' || s.payment_status === 'no_payment_required',
    orderNumber: s.metadata?.order_number || '',
    amountCents: s.amount_total ?? priced.totalCents,
    items: priced.lines.map((l) => ({ id: l.product.id, name: l.product.title, brand: l.product.brand, priceCents: l.product.priceCents, qty: l.qty })),
  });
}
