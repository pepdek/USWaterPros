'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/shop/CartProvider';
import { formatShopUSD } from '@/lib/shop/money';
import { trackPurchase } from '@/lib/shop/ecommerce';

export default function SuccessPage() {
  const { clear } = useCart();
  const [state, setState] = useState<'loading' | 'paid' | 'pending' | 'missing'>('loading');
  const [order, setOrder] = useState<{ orderNumber: string; amountCents: number } | null>(null);

  useEffect(() => {
    const id = new URLSearchParams(location.search).get('session_id') || '';
    if (!id) { setState('missing'); return; }
    fetch(`/api/shop/session?session_id=${encodeURIComponent(id)}`).then((r) => r.json()).then((j) => {
      if (!j.ok) { setState('missing'); return; }
      setOrder({ orderNumber: j.orderNumber, amountCents: j.amountCents });
      if (!j.paid) { setState('pending'); return; }
      setState('paid');
      clear();
      const key = `uswp_purchase_${j.orderNumber}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, '1');
        trackPurchase(j.orderNumber, j.amountCents, j.items || []);
      }
    }).catch(() => setState('missing'));
  }, [clear]);

  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-16">
      <h1>{state === 'paid' ? 'Payment received. Thank you.' : state === 'pending' ? 'Payment is still processing.' : state === 'loading' ? 'Checking your order…' : 'We could not confirm this order.'}</h1>
      {order && <p className="mt-4">Order {order.orderNumber}. Amount {formatShopUSD(order.amountCents)}.</p>}
      <p className="mt-3">Retail orders ship from the supplier. If your cart had more than one supplier, packages may arrive separately. Tracking is sent after the supplier order is placed.</p>
      <p className="mt-3"><Link href="/shop" className="underline">Back to the shop</Link></p>
    </main>
  );
}
