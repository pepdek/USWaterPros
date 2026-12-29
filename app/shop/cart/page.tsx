'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart, usePricedCart } from '@/components/shop/CartProvider';
import { SHIPPING_NOTE, SUPPLIERS } from '@/lib/shop/catalog';
import { formatShopUSD } from '@/lib/shop/money';
import { trackBeginCheckout } from '@/lib/shop/ecommerce';

export default function CartPage() {
  const { setQty, remove, lines } = useCart();
  const priced = usePricedCart();
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function checkout() {
    setBusy(true); setErr('');
    trackBeginCheckout(priced.lines, priced.totalCents);
    const r = await fetch('/api/shop/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: lines }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (j.url) { window.location.assign(j.url); return; }
    setErr(j.error === 'checkout_unconfigured' ? 'Retail checkout is not configured on this preview yet. A Stripe test key is required.' : 'Checkout could not start. Please try again.');
  }

  return (
    <main id="main">
      <section className="bg-surge">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h1 className="!text-white">Cart</h1>
          <p className="!text-white mt-3">Retail checkout is separate from Pierce County install booking.</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-10">
        {priced.lines.length === 0 ? <p>Your cart is empty. <Link href="/shop" className="underline">Continue shopping</Link>.</p> : (
          <>
            <ul className="grid gap-4">
              {priced.lines.map((l) => (
                <li key={l.product.id} className="panel p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <Link href={`/shop/products/${l.product.slug}`} className="font-semibold underline">{l.product.name}</Link>
                    <p className="!py-0 text-[14px] text-[#5b6472]">{SUPPLIERS[l.product.supplier].name} · placeholder {formatShopUSD(l.product.priceCents)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="sr-only" htmlFor={`qty-${l.product.id}`}>Quantity</label>
                    <input id={`qty-${l.product.id}`} className="field !w-20" type="number" min={1} max={10} value={l.qty} onChange={(e) => setQty(l.product.id, Number(e.target.value))} />
                    <button type="button" className="underline min-h-11" onClick={() => remove(l.product.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <dl className="mt-6 grid gap-2">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatShopUSD(priced.subtotalCents)}</dd></div>
              {priced.shipping.map((s) => <div key={s.supplier} className="flex justify-between"><dt>{SUPPLIERS[s.supplier].name} shipping (placeholder)</dt><dd>{formatShopUSD(s.cents)}</dd></div>)}
              <div className="flex justify-between font-semibold"><dt>Total before tax</dt><dd>{formatShopUSD(priced.totalCents)}</dd></div>
            </dl>
            <p className="mt-3 text-[14px] text-[#5b6472]">{SHIPPING_NOTE} Sales tax is not calculated in this preview.</p>
            {priced.splitShipment && <p className="mt-2">This cart has items from more than one supplier, so packages may arrive separately.</p>}
            <p className="mt-2 text-[14px]">Retail returns follow the <Link href="/shop/shipping-and-returns" className="underline">shop policy draft</Link>, not the install refund promise.</p>
            {err && <p role="alert" className="mt-3 text-coral">{err}</p>}
            <button type="button" className="btn btn-cta mt-6" disabled={busy} onClick={checkout}>{busy ? 'Opening checkout…' : 'Checkout with Stripe'}</button>
          </>
        )}
      </section>
    </main>
  );
}
