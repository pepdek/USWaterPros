'use client';
import { useState } from 'react';
import { useCart } from './CartProvider';

export default function AddToCart({ id, label = 'Add to cart' }: { id: string; label?: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <button type="button" className="btn btn-cta" onClick={() => { add(id); setAdded(true); }}>
      {added ? 'Added to cart' : label}
    </button>
  );
}
