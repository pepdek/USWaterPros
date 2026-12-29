'use client';
import { useEffect } from 'react';
import { productById } from '@/lib/shop/catalog';
import { trackViewItem } from '@/lib/shop/ecommerce';

export default function ViewItem({ id }: { id: string }) {
  useEffect(() => { const p = productById(id); if (p) trackViewItem(p); }, [id]);
  return null;
}
