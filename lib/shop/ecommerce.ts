'use client';
import { trackEvent } from '@/lib/analytics/track';
import type { ShopProduct } from './catalog';

type Item = { item_id: string; item_name: string; item_brand: string; price: number; quantity: number };

const itemOf = (p: ShopProduct, qty = 1): Item => ({ item_id: p.id, item_name: p.title, item_brand: p.brand, price: p.priceCents / 100, quantity: qty });

// GA4 ecommerce events. Pushed to the existing GTM dataLayer. The published container still needs these event names added before GA4 records them.
export function trackEcommerce(event: 'view_item' | 'view_item_list' | 'add_to_cart' | 'begin_checkout' | 'purchase', ecommerce: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer = w.dataLayer || []).push({ ecommerce: null });
  (w.dataLayer = w.dataLayer || []).push({ event, ecommerce });
  trackEvent(event, { currency: 'USD', value: Number(ecommerce.value ?? 0) });
}

export const trackViewItem = (p: ShopProduct) => trackEcommerce('view_item', { currency: 'USD', value: p.priceCents / 100, items: [itemOf(p)] });
export const trackAddToCart = (p: ShopProduct, qty = 1) => trackEcommerce('add_to_cart', { currency: 'USD', value: (p.priceCents * qty) / 100, items: [itemOf(p, qty)] });
export const trackBeginCheckout = (items: { product: ShopProduct; qty: number }[], valueCents: number) =>
  trackEcommerce('begin_checkout', { currency: 'USD', value: valueCents / 100, items: items.map((l) => itemOf(l.product, l.qty)) });
export const trackPurchase = (orderNumber: string, valueCents: number, items: { id: string; name: string; brand: string; priceCents: number; qty: number }[]) =>
  trackEcommerce('purchase', {
    transaction_id: orderNumber,
    currency: 'USD',
    value: valueCents / 100,
    items: items.map((i) => ({ item_id: i.id, item_name: i.name, item_brand: i.brand, price: i.priceCents / 100, quantity: i.qty })),
  });
