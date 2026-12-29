import type { MetadataRoute } from 'next';
import { SERVICES } from '@/lib/services';
import { LOCATIONS } from '@/lib/locations';
import { CITIES, UPDATED } from '@/lib/cities';
import { PRODUCTS, SHOP_UPDATED, productPath, publishedCategories } from '@/lib/shop/catalog';

const BASE = 'https://uswaterpros.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/quiz',
    '/tools',
    '/support',
    '/pricing',
    '/privacy',
    '/terms',
    '/shop',
    '/shop/shipping-and-returns',
    '/shop/privacy',
    '/install-help',
    ...publishedCategories().map((c) => `/shop/${c.slug}`),
    ...PRODUCTS.map(productPath),
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...LOCATIONS.map((l) => `/locations/${l.slug}`),
    ...CITIES.map((c) => `/services/whole-home-water-filtration-${c.slug}`),
  ];
  return paths.map((p) => ({ url: BASE + p, lastModified: p.startsWith('/shop') || p === '/install-help' ? SHOP_UPDATED : UPDATED }));
}
