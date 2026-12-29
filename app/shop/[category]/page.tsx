import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ProductCard from '@/components/shop/ProductCard';
import PierceCrossSell from '@/components/shop/PierceCrossSell';
import { categoryBySlug, productsInCategory, publishedCategories } from '@/lib/shop/catalog';

export function generateStaticParams() {
  return publishedCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const c = categoryBySlug((await params).category);
  if (!c) return { title: 'Shop | US Water Pros' };
  return { title: `${c.name} | US Water Pros Shop`, description: c.description, alternates: { canonical: `/shop/${c.slug}` } };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const c = categoryBySlug((await params).category);
  if (!c || productsInCategory(c.slug).length === 0) notFound();
  const products = productsInCategory(c.slug);
  return (
    <main id="main">
      <section className="bg-surge">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <p className="eyebrow !py-0 !text-white/85"><Link href="/shop" className="!text-white underline">Shop</Link></p>
          <h1 className="!text-white mt-4">{c.name}</h1>
          <p className="!text-white mt-4 max-w-2xl">{c.description}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="mt-12"><PierceCrossSell /></div>
      </section>
    </main>
  );
}
