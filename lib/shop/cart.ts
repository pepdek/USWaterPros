import { SHIPPING_CENTS, buyable, productById, type ShopProduct, type SupplierId } from './catalog';

export type CartLine = { id: string; qty: number };
export const CART_KEY = 'uswp_shop_cart';
export const MAX_QTY = 10;

export function normalizeCart(input: unknown): CartLine[] {
  if (!Array.isArray(input)) return [];
  const out: CartLine[] = [];
  for (const row of input) {
    const id = String((row as CartLine)?.id ?? '');
    const qty = Math.floor(Number((row as CartLine)?.qty));
    const product = productById(id);
    if (!product || !buyable(product) || qty < 1) continue;
    const existing = out.find((l) => l.id === id);
    const next = Math.min(MAX_QTY, (existing?.qty ?? 0) + qty);
    if (existing) existing.qty = next; else out.push({ id, qty: next });
  }
  return out;
}

export type PricedLine = { product: ShopProduct; qty: number; lineCents: number };

export function priceCart(lines: CartLine[]) {
  const priced: PricedLine[] = [];
  for (const line of normalizeCart(lines)) {
    const product = productById(line.id)!;
    priced.push({ product, qty: line.qty, lineCents: product.priceCents * line.qty });
  }
  const suppliers = [...new Set(priced.map((l) => l.product.supplier))] as SupplierId[];
  const shipping = suppliers.map((supplier) => ({ supplier, cents: SHIPPING_CENTS[supplier] }));
  const subtotalCents = priced.reduce((n, l) => n + l.lineCents, 0);
  const shippingCents = shipping.reduce((n, s) => n + s.cents, 0);
  return { lines: priced, suppliers, shipping, subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents, splitShipment: suppliers.length > 1 };
}

export function cartMetadata(lines: CartLine[]): string {
  return normalizeCart(lines).map((l) => `${l.id}:${l.qty}`).join(',');
}

export function parseCartMetadata(raw: string | undefined): CartLine[] {
  if (!raw) return [];
  return normalizeCart(raw.split(',').map((part) => {
    const [id, qty] = part.split(':');
    return { id, qty: Number(qty) };
  }));
}
