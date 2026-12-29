import { NextRequest, NextResponse } from 'next/server';
import { badOrigin, rateLimited } from '@/lib/guard';
import { sendAlert } from '@/lib/alerts';
import { productById } from '@/lib/shop/catalog';

// Quote request for heavy or unconfirmed items. Does not create a Stripe charge.
export async function POST(req: NextRequest) {
  if (badOrigin(req)) return NextResponse.json({ ok: false }, { status: 403 });
  if (rateLimited(req, 'shop-quote', 8)) return NextResponse.json({ ok: false }, { status: 429 });
  const b = await req.json().catch(() => ({}));
  if (b.website) return NextResponse.json({ ok: true });
  const product = productById(String(b.productId ?? ''));
  const name = String(b.name ?? '').trim().slice(0, 80);
  const email = String(b.email ?? '').trim().slice(0, 120);
  const zip = String(b.zip ?? '').trim().slice(0, 5);
  if (!product?.quoteOnly || name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{5}$/.test(zip)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  await sendAlert(`Retail quote: ${product.supplierSku}`, `${name}\n${email}\nZIP ${zip}\n${product.title}\nPlaceholder price only. Freight not confirmed.`).catch(console.error);
  return NextResponse.json({ ok: true });
}
