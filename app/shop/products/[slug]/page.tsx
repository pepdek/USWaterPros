import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import AddToCart from '@/components/shop/AddToCart';
import PierceCrossSell from '@/components/shop/PierceCrossSell';
import QuoteForm from '@/components/shop/QuoteForm';
import ViewItem from '@/components/shop/ViewItem';
import { PRODUCTS, SHOP_BASE, SUPPLIERS, buyable, productById, productBySlug, productPath } from '@/lib/shop/catalog';
import { formatShopUSD } from '@/lib/shop/money';
import { breadcrumbsLd } from '@/lib/ld';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return { title: 'Product | US Water Pros' };
  return { title: `${p.title} | US Water Pros Shop`, description: p.summary, alternates: { canonical: productPath(p) } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const replacements = p.replacementIds.map(productById).filter(Boolean);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    description: p.description,
    sku: p.id,
    mpn: p.mpn,
    brand: { '@type': 'Brand', name: p.brand },
    image: SHOP_BASE + p.image,
    offers: {
      '@type': 'Offer',
      url: SHOP_BASE + productPath(p),
      priceCurrency: 'USD',
      price: (p.priceCents / 100).toFixed(2),
      availability: p.quoteOnly ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };
  const crumbs = breadcrumbsLd([['Home', SHOP_BASE + '/'], ['Shop', SHOP_BASE + '/shop'], [p.name, SHOP_BASE + productPath(p)]]);
  return (
    <main id="main">
      <ViewItem id={p.id} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <section className="bg-surge">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <p className="!py-0 !text-white/85"><Link href="/shop" className="!text-white underline">Shop</Link></p>
          <h1 className="!text-white mt-3 !text-[clamp(2rem,1.2rem+2.4vw,3.2rem)]">{p.title}</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-square rounded-[28px] overflow-hidden bg-ice">
            <Image src={p.image} alt={`Placeholder image for ${p.name}. Supplier photo not used until permission is confirmed.`} fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" priority />
          </div>
          <p className="mt-3 text-[13px] text-[#5b6472]">Placeholder image. Supplier photos are not hotlinked and will be added only with permission.</p>
        </div>
        <div>
          <p className="eyebrow !py-0">{p.brand} · ships from {SUPPLIERS[p.supplier].name}</p>
          <p className="mt-3 font-semibold">Equipment only — installation not included.</p>
          {p.compatibleNote && <p className="mt-2 font-medium">{p.compatibleNote}</p>}
          <p className="mt-4 font-mono text-[36px] font-semibold">{p.quoteOnly ? 'Quote only' : formatShopUSD(p.priceCents)}</p>
          {p.pricePlaceholder && <p className="text-[14px] text-[#5b6472]">Placeholder price for owner review. {p.priceNote}</p>}
          <p className="mt-4">{p.description}</p>
          <dl className="mt-6 grid gap-3">
            <div><dt className="font-semibold">Best for</dt><dd>{p.bestFor}</dd></div>
            <div><dt className="font-semibold">Compatibility</dt><dd>{p.compatibility}</dd></div>
            <div><dt className="font-semibold">Installation</dt><dd>{p.installDifficulty}</dd></div>
            <div><dt className="font-semibold">Replacement filters</dt><dd>{p.annualFilterNote}</dd></div>
            <div><dt className="font-semibold">Warranty</dt><dd>{p.warrantyNote}</dd></div>
            <div><dt className="font-semibold">Returns</dt><dd>See the <Link href="/shop/shipping-and-returns" className="underline">shop shipping and returns draft</Link>. The local install refund promise does not apply to retail orders.</dd></div>
          </dl>
          <ul className="mt-4 grid gap-1 text-[15px]">
            {p.specs.map((s) => <li key={s.label}><b>{s.label}:</b> {s.value}{s.placeholder ? ' (placeholder spec)' : ''}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            {buyable(p) ? <AddToCart id={p.id} /> : null}
            <Link href="/shop/cart" className="btn btn-secondary">View cart</Link>
          </div>
          {p.quoteOnly && <QuoteForm productId={p.id} />}
          {replacements.length > 0 && (
            <div className="mt-8">
              <h2 className="!text-[24px]">Matching replacement filters</h2>
              <ul className="mt-3 grid gap-2">
                {replacements.map((r) => r && <li key={r.id}><Link href={productPath(r)} className="underline">{r.name}</Link> · {formatShopUSD(r.priceCents)} placeholder</li>)}
              </ul>
            </div>
          )}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12"><PierceCrossSell /></section>
    </main>
  );
}
