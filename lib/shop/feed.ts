import { SHOP_BASE, SUPPLIERS, feedProducts, productPath, type ShopProduct } from './catalog';
import { SHIPPING_CENTS } from './catalog';

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const availability = (p: ShopProduct) => (p.availability === 'in_stock' ? 'in_stock' : p.availability === 'preorder' ? 'preorder' : 'out_of_stock');

// Google Merchant Center RSS 2.0 feed. Quote-only and install packages are excluded.
export function googleShoppingXml(products = feedProducts()): string {
  const items = products.map((p) => {
    const ship = SHIPPING_CENTS[p.supplier];
    const price = `${(p.priceCents / 100).toFixed(2)} USD`;
    const fields = [
      `<g:id>${xml(p.id)}</g:id>`,
      `<g:title>${xml(p.title)}</g:title>`,
      `<g:description>${xml(`${p.summary} ${p.description}`.slice(0, 4900))}</g:description>`,
      `<g:link>${xml(SHOP_BASE + productPath(p))}</g:link>`,
      `<g:image_link>${xml(SHOP_BASE + p.image)}</g:image_link>`,
      `<g:availability>${availability(p)}</g:availability>`,
      `<g:price>${price}</g:price>`,
      `<g:condition>new</g:condition>`,
      `<g:brand>${xml(p.brand)}</g:brand>`,
      p.mpn ? `<g:mpn>${xml(p.mpn)}</g:mpn>` : '',
      p.gtin ? `<g:gtin>${xml(p.gtin)}</g:gtin>` : '',
      `<g:product_type>${xml(p.categories[0] ?? 'water filters')}</g:product_type>`,
      p.googleCategory ? `<g:google_product_category>${xml(p.googleCategory)}</g:google_product_category>` : '',
      `<g:custom_label_0>${xml(SUPPLIERS[p.supplier].name)}</g:custom_label_0>`,
      `<g:custom_label_1>${xml(p.marginTier)}</g:custom_label_1>`,
      `<g:custom_label_2>${xml(p.kind === 'replacement' ? 'replacement' : 'system')}</g:custom_label_2>`,
      `<g:custom_label_3>${xml(`wave-${p.wave}`)}</g:custom_label_3>`,
      `<g:shipping><g:country>US</g:country><g:service>Standard</g:service><g:price>${(ship / 100).toFixed(2)} USD</g:price></g:shipping>`,
    ].filter(Boolean);
    return `    <item>\n      ${fields.join('\n      ')}\n    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>US Water Pros retail filters</title>
    <link>${SHOP_BASE}/shop</link>
    <description>Equipment-only water filters shipped in the US. Placeholder prices until supplier approval. Installed Pierce County packages are not in this feed.</description>
${items.join('\n')}
  </channel>
</rss>
`;
}

export function feedLooksValid(xmlText: string): { ok: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!xmlText.startsWith('<?xml')) errors.push('missing xml declaration');
  if (!xmlText.includes('xmlns:g="http://base.google.com/ns/1.0"')) errors.push('missing Google namespace');
  if (!xmlText.includes('<channel>')) errors.push('missing channel');
  const items = xmlText.split('<item>').length - 1;
  if (items < 1) errors.push('no items');
  for (const tag of ['g:id', 'g:title', 'g:description', 'g:link', 'g:image_link', 'g:availability', 'g:condition', 'g:brand']) {
    const n = xmlText.split(`<${tag}>`).length - 1;
    if (n !== items) errors.push(`${tag} count ${n} != items ${items}`);
  }
  const itemPrices = xmlText.split('<item>').slice(1).filter((block) => /<g:price>\d+\.\d{2} USD<\/g:price>/.test(block)).length;
  if (itemPrices !== items) errors.push(`item price count ${itemPrices} != items ${items}`);
  if (xmlText.includes('Essential') || xmlText.includes('Iron-Free') || xmlText.includes('2799')) errors.push('install package leaked into feed');
  if (xmlText.includes('CQE-WH-01123')) errors.push('quote-only softener leaked into feed');
  return { ok: errors.length === 0, errors };
}
