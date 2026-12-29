import { NextRequest, NextResponse } from 'next/server';
import { badOrigin, rateLimited } from '@/lib/guard';
import { cartMetadata, normalizeCart, priceCart } from '@/lib/shop/cart';
import { SUPPLIERS } from '@/lib/shop/catalog';
import { newRetailOrderNumber, retailOrigin, retailStripeKey } from '@/lib/shop/site';

// Retail Stripe Checkout. Prices come from the catalog, never from the browser.
// Uses STRIPE_RETAIL_SECRET_KEY so this path cannot fall through to the live install key.
export async function POST(req: NextRequest) {
  if (badOrigin(req)) return NextResponse.json({ ok: false }, { status: 403 });
  if (rateLimited(req, 'shop-checkout', 20)) return NextResponse.json({ ok: false }, { status: 429 });
  const key = retailStripeKey();
  if (!key) return NextResponse.json({ ok: false, error: 'checkout_unconfigured' }, { status: 503 });

  const body = await req.json().catch(() => ({}));
  const lines = normalizeCart(body.items);
  const priced = priceCart(lines);
  if (!priced.lines.length) return NextResponse.json({ ok: false, error: 'empty' }, { status: 400 });

  const orderNumber = newRetailOrderNumber();
  const origin = retailOrigin();
  const f = new URLSearchParams({
    mode: 'payment',
    success_url: `${origin}/shop/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/shop/cart`,
    'shipping_address_collection[allowed_countries][0]': 'US',
    'phone_number_collection[enabled]': 'true',
    'metadata[order_type]': 'retail',
    'metadata[order_number]': orderNumber,
    'metadata[cart]': cartMetadata(lines),
    'payment_intent_data[metadata][order_type]': 'retail',
    'payment_intent_data[metadata][order_number]': orderNumber,
  });

  priced.lines.forEach((line, i) => {
    f.set(`line_items[${i}][quantity]`, String(line.qty));
    f.set(`line_items[${i}][price_data][currency]`, 'usd');
    f.set(`line_items[${i}][price_data][unit_amount]`, String(line.product.priceCents));
    f.set(`line_items[${i}][price_data][product_data][name]`, line.product.title);
    f.set(`line_items[${i}][price_data][product_data][metadata][sku]`, line.product.id);
  });
  priced.shipping.filter((ship) => ship.cents > 0).forEach((ship, i) => {
    const n = priced.lines.length + i;
    f.set(`line_items[${n}][quantity]`, '1');
    f.set(`line_items[${n}][price_data][currency]`, 'usd');
    f.set(`line_items[${n}][price_data][unit_amount]`, String(ship.cents));
    f.set(`line_items[${n}][price_data][product_data][name]`, `${SUPPLIERS[ship.supplier].name} shipping (placeholder)`);
  });

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: f,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.url) {
    console.error('retail stripe', json?.error?.message);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true, url: json.url, orderNumber });
}
