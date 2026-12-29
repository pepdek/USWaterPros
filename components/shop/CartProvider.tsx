'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CART_KEY, MAX_QTY, normalizeCart, priceCart, type CartLine } from '@/lib/shop/cart';
import { buyable, productById } from '@/lib/shop/catalog';
import { trackAddToCart } from '@/lib/shop/ecommerce';

type CartApi = {
  lines: CartLine[];
  count: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setLines(normalizeCart(JSON.parse(localStorage.getItem(CART_KEY) || '[]'))); } catch { setLines([]); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(CART_KEY, JSON.stringify(lines)); }, [lines, ready]);

  const add = useCallback((id: string, qty = 1) => {
    const product = productById(id);
    if (!product || !buyable(product)) return;
    setLines((cur) => normalizeCart([...cur, { id, qty }]));
    trackAddToCart(product, qty);
  }, []);
  const setQty = useCallback((id: string, qty: number) => {
    setLines((cur) => normalizeCart(cur.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)).filter((l) => l.qty > 0)));
  }, []);
  const remove = useCallback((id: string) => setLines((cur) => cur.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);
  const count = useMemo(() => lines.reduce((n, l) => n + l.qty, 0), [lines]);
  const api = useMemo(() => ({ lines, count, add, setQty, remove, clear }), [lines, count, add, setQty, remove, clear]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart needs CartProvider');
  return ctx;
}

export function usePricedCart() {
  const { lines } = useCart();
  return priceCart(lines);
}
