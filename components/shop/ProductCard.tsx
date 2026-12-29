import Link from 'next/link';
import Image from 'next/image';
import { productPath, type ShopProduct } from '@/lib/shop/catalog';
import { formatShopUSD } from '@/lib/shop/money';

export default function ProductCard({ product }: { product: ShopProduct }) {
  return (
    <article className="card p-4 flex flex-col">
      <Link href={productPath(product)} className="block">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-ice">
          <Image src={product.image} alt={`Placeholder image for ${product.name}. Supplier photo not used yet.`} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" />
        </div>
        <p className="!py-0 mt-3 text-[13px] font-medium text-[#5b6472]">{product.brand}</p>
        <h3 className="mt-1 !text-[18px]">{product.name}</h3>
      </Link>
      <p className="!py-0 mt-2 text-[14px] font-light text-[#5b6472]">{product.summary}</p>
      <p className="!py-0 mt-3 font-mono text-[22px] font-semibold">{product.quoteOnly ? 'Quote only' : formatShopUSD(product.priceCents)}</p>
      {product.pricePlaceholder && <p className="!py-0 text-[12px] text-[#5b6472]">Placeholder price — owner review</p>}
      {product.compatibleNote && <p className="!py-0 mt-1 text-[12px] text-[#5b6472]">{product.compatibleNote}</p>}
      <Link href={productPath(product)} className="mt-3 font-semibold text-blue underline min-h-11 inline-flex items-center">View product</Link>
    </article>
  );
}
