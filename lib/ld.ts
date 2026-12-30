import { SAME_AS, PHONE } from './constants';
import { TIERS } from './pricing';
import { STORE } from './store';

export const breadcrumbsLd = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
});

export const homeLd = (faqs: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      name: 'US Water Pros',
      url: 'https://uswaterpros.com/',
      telephone: '+1-253-777-0901',
      email: 'support@uswaterpros.com',
      image: 'https://uswaterpros.com/opengraph-image.png',
      description: 'Whole-home water filtration with the price up front, installed by licensed local plumbers in Pierce County, WA.',
      areaServed: { '@type': 'AdministrativeArea', name: 'Pierce County, WA' },
      address: { '@type': 'PostalAddress', addressLocality: 'Tacoma', addressRegion: 'WA', addressCountry: 'US' },
      priceRange: `${STORE.from}–${STORE.to}`,
      sameAs: SAME_AS,
    },
    {
      '@type': 'ItemList',
      name: 'Whole-home water systems',
      itemListElement: TIERS.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: `${t.name} whole-home water system`,
          description: t.fit,
          offers: { '@type': 'Offer', price: t.price, priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
});

void PHONE;
