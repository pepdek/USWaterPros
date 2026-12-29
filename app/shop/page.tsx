import type { Metadata } from 'next';
import Link from 'next/link';
import ProductCard from '@/components/shop/ProductCard';
import PierceCrossSell from '@/components/shop/PierceCrossSell';
import { PRODUCTS, publishedCategories, searchProducts } from '@/lib/shop/catalog';

export const metadata: Metadata = {
  title: 'Shop Water Filters Shipped in the US | US Water Pros',
  description: 'Buy equipment-only water filters shipped nationwide. Installation is not included. Placeholder prices pending supplier approval.',
  alternates: { canonical: '/shop' },
};

export default async function ShopHome({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = (await searchParams).q ?? '';
  const products = q ? searchProducts(q) : PRODUCTS;
  return (
    <main id="main">
      <section className="bg-surge">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <p className="eyebrow !py-0 !text-white/85">Nationwide shop</p>
          <h1 className="!text-white mt-4">Shop water filters shipped anywhere in the US</h1>
          <p className="!text-white mt-4 max-w-2xl">Equipment only. Installation is not included. Prices, specs and images on this preview are placeholders for owner review.</p>
          <form className="mt-6 max-w-md" action="/shop" method="get">
            <label className="sr-only" htmlFor="shop-q">Search products</label>
            <input id="shop-q" name="q" defaultValue={q} className="field" placeholder="Search filters and models" />
          </form>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2>Categories</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {publishedCategories().map((c) => <li key={c.slug}><Link href={`/shop/${c.slug}`} className="chip">{c.short}</Link></li>)}
        </ul>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        {products.length === 0 && <p className="mt-8">No products match that search.</p>}
        <div className="mt-12"><PierceCrossSell /></div>
        <p className="mt-8 text-[14px]"><Link href="/shop/shipping-and-returns" className="underline">Shipping and returns</Link> · <Link href="/shop/privacy" className="underline">Shop privacy</Link> · <Link href="/shop/cart" className="underline">Cart</Link></p>
      </section>
    </main>
  );
}
