// SINGLE SOURCE OF TRUTH for the nationwide retail catalog.
// Edit a product here and the shop pages, cart, checkout, structured data and Google feed all follow.
// Prices below are PLACEHOLDERS taken from public supplier pages on 2026-12-29. They are not confirmed
// selling prices, wholesale costs, or proof that the item is in a dropship program. Replace them before launch.
// Do not put wholesale costs or margins in this file: the GitHub repository is public.
// Images are local placeholders. Do not hotlink supplier photos until the supplier grants permission.

export type SupplierId = 'waterdrop' | 'crystal-quest';
export type LaunchWave = 1 | 2;
export type MarginTier = 'high' | 'medium' | 'low';
export type ProductKind = 'system' | 'replacement' | 'test' | 'accessory';

export type ShopCategory = {
  slug: string;
  name: string;
  short: string;
  description: string;
};

export type ShopProduct = {
  id: string; // stable internal SKU used in the cart, checkout and feed
  slug: string; // /shop/products/<slug>
  supplier: SupplierId;
  supplierSku: string;
  brand: string;
  name: string;
  title: string; // feed / page title: brand + type + model
  categories: string[];
  kind: ProductKind;
  wave: LaunchWave;
  marginTier: MarginTier; // advertiser label only; not a measured margin
  priceCents: number;
  pricePlaceholder: true;
  priceNote: string;
  quoteOnly?: boolean;
  inFeed: boolean;
  availability: 'in_stock' | 'out_of_stock' | 'preorder';
  image: string;
  imagePlaceholder: true;
  summary: string;
  description: string;
  bestFor: string;
  compatibility: string;
  installDifficulty: string;
  replacementIds: string[];
  annualFilterNote: string;
  warrantyNote: string;
  specs: { label: string; value: string; placeholder?: boolean }[];
  compatibleNote?: string; // set when the item is a compatible replacement, not a genuine OEM part
  gtin?: string; // leave empty until the supplier confirms a real GTIN; never invent one
  mpn?: string;
  googleCategory?: string;
};

export const SHOP_UPDATED = '2026-12-29';
export const PLACEHOLDER_IMAGE = '/images/shop/placeholder.svg';
export const SHOP_BASE = 'https://uswaterpros.com';

export const SUPPLIERS: Record<SupplierId, { name: string; shipsFrom: string }> = {
  waterdrop: { name: 'Waterdrop', shipsFrom: 'Waterdrop dropship (confirm after approval)' },
  'crystal-quest': { name: 'Crystal Quest', shipsFrom: 'Crystal Quest dropship (confirm after approval)' },
};

// Placeholder shipping charged to the customer, per supplier shipment. Confirm with each supplier before launch.
// Waterdrop publicly advertises free shipping on its own store; that is not yet confirmed for dropship orders.
export const SHIPPING_CENTS: Record<SupplierId, number> = {
  waterdrop: 0,
  'crystal-quest': 0,
};
export const SHIPPING_PLACEHOLDER = true;
export const SHIPPING_NOTE =
  'Shipping amounts are placeholders until each supplier confirms dropship rates. Items from different suppliers may arrive separately.';

export const CATEGORIES: ShopCategory[] = [
  { slug: 'whole-house-water-filters', name: 'Whole-house water filters', short: 'Whole house', description: 'Equipment-only whole-house filters you can buy and have shipped. Installation is not included.' },
  { slug: 'under-sink-reverse-osmosis', name: 'Under-sink reverse osmosis', short: 'Under-sink RO', description: 'Tankless and under-sink reverse osmosis systems for drinking water at the kitchen sink.' },
  { slug: 'under-sink-water-filters', name: 'Under-sink water filters', short: 'Under-sink filters', description: 'Under-sink filters that are not reverse osmosis, including ultrafiltration systems.' },
  { slug: 'countertop-water-filters', name: 'Countertop water filters', short: 'Countertop', description: 'Countertop systems for renters and homes that cannot add an under-sink install.' },
  { slug: 'shower-filters', name: 'Shower filters', short: 'Shower', description: 'Shower filters and the cartridges that fit them.' },
  { slug: 'refrigerator-water-filters', name: 'Refrigerator water filters', short: 'Fridge filters', description: 'Refrigerator and inline fridge filters. Compatible replacements are labeled as compatible, not genuine manufacturer parts.' },
  { slug: 'replacement-filters', name: 'Replacement filters', short: 'Replacements', description: 'Replacement cartridges and sets matched to systems sold in this shop.' },
  { slug: 'water-softeners', name: 'Water softeners', short: 'Softeners', description: 'Softener equipment. Heavy units stay quote-only until freight is confirmed.' },
  { slug: 'well-water-and-iron-filters', name: 'Well water and iron filters', short: 'Well and iron', description: 'Well-water sediment, iron and manganese equipment, plus a well-water test kit.' },
  { slug: 'uv-water-purifiers', name: 'UV water purifiers', short: 'UV', description: 'Ultraviolet add-on equipment, often used after other well-water treatment.' },
  { slug: 'commercial-water-filtration', name: 'Commercial water filtration', short: 'Commercial', description: 'Bottleless coolers and other equipment for small offices. Confirm freight before advertising.' },
];

const placeholderPrice = (note: string) => note;

export const PRODUCTS: ShopProduct[] = [
  {
    id: 'WD-G3P600', slug: 'waterdrop-g3p600', supplier: 'waterdrop', supplierSku: 'WD-G3P600', brand: 'Waterdrop',
    name: 'G3P600 Reverse Osmosis System', title: 'Waterdrop G3P600 Tankless Under Sink Reverse Osmosis System, 600 GPD',
    categories: ['under-sink-reverse-osmosis'], kind: 'system', wave: 1, marginTier: 'high',
    priceCents: 43900, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Public Waterdrop pages on 2026-12-29 showed a 439.00 sale price and a 539.00 list price. Confirm the current price, MAP and dropship eligibility before publishing.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Tankless under-sink reverse osmosis system listed at 600 gallons per day. Equipment only.',
    description: 'The Waterdrop G3P600 is a tankless reverse osmosis system meant to sit under a kitchen sink and feed a dedicated drinking-water faucet. This listing is equipment only. A plumber or a confident DIY install is separate. Confirm faucet options and bundle contents on the supplier listing before launch, because this model has more than one configuration.',
    bestFor: 'Homes that want reverse osmosis drinking water at one sink and can install an under-sink system.',
    compatibility: 'Needs a cold-water supply, a drain connection and space under the sink. Confirm the faucet and bundle SKU before ordering.',
    installDifficulty: 'Moderate DIY or plumber install. Not included.',
    replacementIds: ['WD-G3-CFCB-N'], annualFilterNote: 'Plan on the matching G3P600 replacement set. Yearly cost depends on the confirmed cartridge price.',
    warrantyNote: 'Warranty terms come from the manufacturer. Confirm the current warranty before launch.',
    specs: [
      { label: 'Type', value: 'Tankless under-sink reverse osmosis' },
      { label: 'Listed capacity', value: '600 GPD', placeholder: true },
      { label: 'Installation', value: 'Equipment only' },
    ],
    mpn: 'WD-G3P600', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'WD-G3P800', slug: 'waterdrop-g3p800', supplier: 'waterdrop', supplierSku: 'WD-G3P800-W-FC', brand: 'Waterdrop',
    name: 'G3P800 Tankless Reverse Osmosis System', title: 'Waterdrop G3P800 Tankless Under Sink Reverse Osmosis System, 800 GPD',
    categories: ['under-sink-reverse-osmosis'], kind: 'system', wave: 1, marginTier: 'high',
    priceCents: 84900, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Public Waterdrop pages on 2026-12-29 showed an 849.00 sale price and a 999.00 list price. Confirm the variant SKU, current price and MAP before publishing.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Higher-capacity tankless under-sink reverse osmosis system listed at 800 gallons per day. Equipment only.',
    description: 'The Waterdrop G3P800 is the higher-capacity tankless reverse osmosis option in this starter catalog. Use the variant-specific supplier SKU when ordering, because faucet and bundle options exist. This page sells the equipment only.',
    bestFor: 'Households that want a higher listed flow rate than the G3P600 and can install under the sink.',
    compatibility: 'Same under-sink requirements as other tankless RO systems. Confirm the exact faucet bundle before launch.',
    installDifficulty: 'Moderate DIY or plumber install. Not included.',
    replacementIds: ['WD-G3-CFCB'], annualFilterNote: 'Use the matching G3P800 replacement set, not the G3P600 set.',
    warrantyNote: 'Warranty terms come from the manufacturer. Confirm before launch.',
    specs: [
      { label: 'Type', value: 'Tankless under-sink reverse osmosis' },
      { label: 'Listed capacity', value: '800 GPD', placeholder: true },
      { label: 'Supplier SKU', value: 'WD-G3P800-W-FC', placeholder: true },
    ],
    mpn: 'WD-G3P800-W-FC', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'CQE-RO-00112', slug: 'crystal-quest-thunder-4000m', supplier: 'crystal-quest', supplierSku: 'CQE-RO-00112', brand: 'Crystal Quest',
    name: 'Thunder Ultrafiltration / Reverse Osmosis Under Sink, 4000M', title: 'Crystal Quest Thunder Under Sink Reverse Osmosis System, 4000M, 17 Stages',
    categories: ['under-sink-reverse-osmosis'], kind: 'system', wave: 1, marginTier: 'high',
    priceCents: 56085, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 560.85 on 2026-12-29. Confirm wholesale price, MAP and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Crystal Quest under-sink reverse osmosis system listed as a 17-stage 4000M unit. Equipment only.',
    description: 'This is the alternate under-sink reverse osmosis brand in the starter catalog. The manufacturer listing describes a multi-stage under-sink system. Contaminant claims stay off this page until the exact model certification is checked.',
    bestFor: 'Shoppers who want a Crystal Quest under-sink reverse osmosis system rather than a Waterdrop model.',
    compatibility: 'Under-sink install with a dedicated faucet. Confirm included parts with Crystal Quest.',
    installDifficulty: 'Moderate DIY or plumber install. Not included.',
    replacementIds: [], annualFilterNote: 'Ask Crystal Quest for the exact replacement cartridge set and price before publishing a yearly cost.',
    warrantyNote: 'Confirm Crystal Quest warranty terms before launch.',
    specs: [
      { label: 'Type', value: 'Under-sink reverse osmosis / ultrafiltration' },
      { label: 'Listed stages', value: '17', placeholder: true },
      { label: 'Model', value: '4000M', placeholder: true },
    ],
    mpn: 'CQE-RO-00112', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'WD-TSV-A', slug: 'waterdrop-tsv-a', supplier: 'waterdrop', supplierSku: 'WD-TSV-A', brand: 'Waterdrop',
    name: 'TSV-A Ultrafiltration Under Sink Filter', title: 'Waterdrop TSV-A Ultrafiltration Under Sink Water Filter System',
    categories: ['under-sink-water-filters'], kind: 'system', wave: 1, marginTier: 'medium',
    priceCents: 18999, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 189.99 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Lower-cost under-sink ultrafiltration system. Not a reverse osmosis system.',
    description: 'The Waterdrop TSV-A is an under-sink ultrafiltration system for shoppers who want a simpler under-sink filter and do not need reverse osmosis. It does not replace a certified RO system when dissolved contaminants are the concern. Check the manufacturer sheet before making any reduction claim.',
    bestFor: 'Homes that want an under-sink filter without a reverse osmosis drain line.',
    compatibility: 'Under-sink cold water. Confirm faucet requirements with Waterdrop.',
    installDifficulty: 'Easier than a typical RO install, still equipment only.',
    replacementIds: [], annualFilterNote: 'Confirm the replacement cartridge SKU and price with Waterdrop before launch.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Under-sink ultrafiltration' }, { label: 'Reverse osmosis', value: 'No' }],
    mpn: 'WD-TSV-A', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'WD-C2S', slug: 'waterdrop-c2s', supplier: 'waterdrop', supplierSku: 'WD-C2S', brand: 'Waterdrop',
    name: 'C2S Countertop RO System with Glass Pitcher', title: 'Waterdrop C2S Countertop Reverse Osmosis Filtration System with Glass Pitcher',
    categories: ['countertop-water-filters'], kind: 'system', wave: 1, marginTier: 'medium',
    priceCents: 18999, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 189.99 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Countertop reverse osmosis system with a glass pitcher. No under-sink plumbing.',
    description: 'The Waterdrop C2S is a countertop reverse osmosis unit for renters and apartments where an under-sink install is not practical. Fill it, run it, and pour from the pitcher. Installation is not required beyond placing it on the counter and plugging it in, if the model needs power. Confirm power and capacity on the manufacturer sheet.',
    bestFor: 'Renters and apartments that cannot modify plumbing.',
    compatibility: 'Countertop use. No permanent plumbing.',
    installDifficulty: 'No plumbing install.',
    replacementIds: [], annualFilterNote: 'Confirm the C2S replacement filter SKU and price before launch.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Countertop reverse osmosis' }, { label: 'Plumbing', value: 'None' }],
    mpn: 'WD-C2S', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'CQE-CT-00121', slug: 'crystal-quest-countertop-80000', supplier: 'crystal-quest', supplierSku: 'CQE-CT-00121', brand: 'Crystal Quest',
    name: '80,000 Gallon Countertop Water Filter', title: 'Crystal Quest Countertop Water Filter System, 80000 Gallon',
    categories: ['countertop-water-filters'], kind: 'system', wave: 1, marginTier: 'medium',
    priceCents: 19900, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 199.00 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Crystal Quest countertop filter listed with an 80,000 gallon cartridge life. Equipment only.',
    description: 'This countertop filter is the Crystal Quest alternative for homes that want a counter unit. The 80,000 gallon figure is the manufacturer listed cartridge life and should be confirmed on the current spec sheet. No contaminant claim is made here until certification is checked.',
    bestFor: 'Shoppers who want a countertop filter and prefer Crystal Quest.',
    compatibility: 'Countertop. Confirm faucet adapter requirements.',
    installDifficulty: 'No permanent plumbing if the listed adapter setup is used. Confirm with the supplier.',
    replacementIds: [], annualFilterNote: 'Confirm the replacement cartridge SKU and price with Crystal Quest.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Countertop filter' }, { label: 'Listed cartridge life', value: '80,000 gallons', placeholder: true }],
    mpn: 'CQE-CT-00121', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'WD-WHF2E-PC', slug: 'waterdrop-whf2e-pc', supplier: 'waterdrop', supplierSku: 'WD-WHF2E-PC-US-D', brand: 'Waterdrop',
    name: 'WHF2E-PC Whole House Filter, 4-Stage', title: 'Waterdrop WHF2E-PC Whole House Water Filter System, 4-Stage',
    categories: ['whole-house-water-filters'], kind: 'system', wave: 1, marginTier: 'medium',
    priceCents: 16599, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 165.99 on 2026-12-29. Confirm price, MAP and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Entry whole-house filter listed as 4-stage. Equipment only; a plumber install is separate.',
    description: 'The Waterdrop WHF2E-PC is the entry whole-house filter in this catalog. It is equipment only. Pierce County shoppers who want a professionally installed whole-home system should use the local install packages instead. The manufacturer listing cites NSF/ANSI 372; confirm the current listing before repeating that mark in ads.',
    bestFor: 'DIY or plumber-installed whole-house filtration where the buyer is purchasing equipment only.',
    compatibility: 'Whole-house plumbing. Confirm pipe size and flow with the manufacturer sheet.',
    installDifficulty: 'Plumbing install. Not included.',
    replacementIds: ['WD-EF10PC'], annualFilterNote: 'The matching replacement is the EF10PC cartridge set. Confirm the change interval.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Whole-house filter' }, { label: 'Listed stages', value: '4', placeholder: true }, { label: 'Supplier SKU', value: 'WD-WHF2E-PC-US-D', placeholder: true }],
    mpn: 'WD-WHF2E-PC-US-D', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'CQE-WH-01307', slug: 'crystal-quest-whole-house-2-stage', supplier: 'crystal-quest', supplierSku: 'CQE-WH-01307', brand: 'Crystal Quest',
    name: '2-Stage Whole House Water Filter, Big Blue', title: 'Crystal Quest 2-Stage Whole House Water Filter, Big Blue',
    categories: ['whole-house-water-filters'], kind: 'system', wave: 1, marginTier: 'high',
    priceCents: 51899, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 518.99 on 2026-12-29. Confirm price, freight and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Mid-range Crystal Quest 2-stage whole-house filter using Big Blue housings. Equipment only.',
    description: 'This 2-stage Big Blue whole-house filter is the mid-range Crystal Quest option. Replacement cartridge SKUs and prices were not confirmed in the launch plan; ask Crystal Quest for the exact set before advertising a yearly filter cost. A compatible cartridge set was estimated only as a range and is not listed as its own product yet.',
    bestFor: 'Buyers who want a multi-stage whole-house filter and will arrange their own install.',
    compatibility: 'Whole-house plumbing. Confirm housing size and flow.',
    installDifficulty: 'Plumbing install. Not included.',
    replacementIds: [], annualFilterNote: 'Exact replacement cartridge SKU and price still needed from Crystal Quest.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: '2-stage whole-house filter' }, { label: 'Housing', value: 'Big Blue', placeholder: true }],
    mpn: 'CQE-WH-01307', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'CQE-WH-01293', slug: 'crystal-quest-whole-house-3-stage', supplier: 'crystal-quest', supplierSku: 'CQE-WH-01293', brand: 'Crystal Quest',
    name: '3-Stage Whole House Water Filter, Big Blue', title: 'Crystal Quest 3-Stage Whole House Water Filter, Big Blue',
    categories: ['whole-house-water-filters'], kind: 'system', wave: 1, marginTier: 'high',
    priceCents: 78999, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 789.99 on 2026-12-29. Confirm price, freight and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Higher-ticket Crystal Quest 3-stage whole-house filter. Equipment only.',
    description: 'The 3-stage Big Blue system is the higher-ticket whole-house filter in the starter set. Like the 2-stage unit, its replacement cartridges are not listed until Crystal Quest confirms the SKU and price.',
    bestFor: 'Buyers who want a 3-stage whole-house filter as equipment only.',
    compatibility: 'Whole-house plumbing. Confirm flow and housing size.',
    installDifficulty: 'Plumbing install. Not included.',
    replacementIds: [], annualFilterNote: 'Exact replacement cartridge SKU and price still needed from Crystal Quest.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: '3-stage whole-house filter' }, { label: 'Housing', value: 'Big Blue', placeholder: true }],
    mpn: 'CQE-WH-01293', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'WD-WHF21-SH', slug: 'waterdrop-whf21-sh', supplier: 'waterdrop', supplierSku: 'WD-WHF21-SH', brand: 'Waterdrop',
    name: 'WHF21-SH Whole House Filter for Well Water, 5 Micron', title: 'Waterdrop WHF21-SH Whole House Water Filter for Well Water, 5 Micron',
    categories: ['well-water-and-iron-filters', 'whole-house-water-filters'], kind: 'system', wave: 2, marginTier: 'medium',
    priceCents: 14999, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 149.99 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Whole-house sediment prefilter listed at 5 micron for well water. Equipment only.',
    description: 'The WHF21-SH is a sediment prefilter for well water. A sediment cartridge does not treat iron, bacteria or dissolved minerals by itself. Test the well before choosing a full treatment train.',
    bestFor: 'Wells that need a sediment prefilter ahead of other equipment.',
    compatibility: 'Whole-house plumbing on a well. Confirm micron rating and flow.',
    installDifficulty: 'Plumbing install. Not included.',
    replacementIds: [], annualFilterNote: 'Confirm the sediment cartridge SKU and change interval with Waterdrop.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Sediment prefilter' }, { label: 'Listed rating', value: '5 micron', placeholder: true }],
    mpn: 'WD-WHF21-SH', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'WD-WHF3T-FG', slug: 'waterdrop-whf3t-fg', supplier: 'waterdrop', supplierSku: 'WD-WHF3T-FG', brand: 'Waterdrop',
    name: '3-Stage Whole House Filter for Iron and Manganese', title: 'Waterdrop WHF3T-FG 3-Stage Whole House Water Filter, Iron and Manganese',
    categories: ['well-water-and-iron-filters', 'whole-house-water-filters'], kind: 'system', wave: 2, marginTier: 'high',
    priceCents: 41999, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 419.99 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: '3-stage whole-house filter listed for iron and manganese reduction. Test the water first.',
    description: 'The WHF3T-FG is listed by Waterdrop as a 3-stage whole-house filter for iron and manganese. Iron treatment depends on the form of the metal and the water chemistry, so a water test comes first. This page does not promise a result for every well.',
    bestFor: 'Wells with confirmed iron or manganese after a water test.',
    compatibility: 'Whole-house plumbing. Confirm the manufacturer limits for iron, manganese and pH.',
    installDifficulty: 'Plumbing install. Not included.',
    replacementIds: ['WD-WF20FG'], annualFilterNote: 'The matching replacement set is WD-WF20FG. Confirm the change interval.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: '3-stage whole-house iron and manganese filter' }],
    mpn: 'WD-WHF3T-FG', googleCategory: 'Home & Garden > Household Appliances > Water Filters',
  },
  {
    id: 'CQE-TS-1300', slug: 'crystal-quest-well-water-test', supplier: 'crystal-quest', supplierSku: 'CQE-TS-1300', brand: 'Crystal Quest',
    name: 'Well Water Test', title: 'Crystal Quest Well Water Test Kit',
    categories: ['well-water-and-iron-filters'], kind: 'test', wave: 2, marginTier: 'low',
    priceCents: 15900, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 159.00 on 2026-12-29. Confirm price, lab process and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Well water test kit. Use the result before choosing iron, UV or other well equipment.',
    description: 'A well test is the right first step before buying well-water equipment. Confirm with Crystal Quest what the kit measures, how the sample is returned, and how long results take. This listing does not replace a certified lab test required by a lender or health department.',
    bestFor: 'Well owners who want a test before choosing equipment.',
    compatibility: 'Private wells.',
    installDifficulty: 'No install. Follow the kit instructions.',
    replacementIds: [], annualFilterNote: 'Not a filter.',
    warrantyNote: 'Confirm what the kit includes before launch.',
    specs: [{ label: 'Type', value: 'Well water test kit' }],
    mpn: 'CQE-TS-1300',
  },
  {
    id: 'CQE-SP-00801', slug: 'crystal-quest-shower-filter', supplier: 'crystal-quest', supplierSku: 'CQE-SP-00801', brand: 'Crystal Quest',
    name: 'Shower Filter', title: 'Crystal Quest Shower Filter',
    categories: ['shower-filters'], kind: 'system', wave: 2, marginTier: 'low',
    priceCents: 4495, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 44.95 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Shower filter. Equipment only. Pair with the matching replacement cartridge.',
    description: 'The Crystal Quest shower filter is a small add-on for shoppers who want a shower-head filter. Confirm the current cartridge life and any reduction claims against the manufacturer listing before advertising them.',
    bestFor: 'Shoppers adding a shower filter to a larger order.',
    compatibility: 'Standard shower arm. Confirm thread size.',
    installDifficulty: 'Hand install on the shower arm.',
    replacementIds: ['CQE-RC-04045'], annualFilterNote: 'Use the Crystal Quest shower filter replacement cartridge.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Shower filter' }],
    mpn: 'CQE-SP-00801',
  },
  {
    id: 'CQE-RC-04045', slug: 'crystal-quest-shower-cartridge', supplier: 'crystal-quest', supplierSku: 'CQE-RC-04045', brand: 'Crystal Quest',
    name: 'Shower Filter Replacement Cartridge', title: 'Crystal Quest Shower Filter Replacement Cartridge',
    categories: ['replacement-filters', 'shower-filters'], kind: 'replacement', wave: 2, marginTier: 'low',
    priceCents: 2950, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 29.50 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Replacement cartridge for the Crystal Quest shower filter.',
    description: 'This cartridge is listed as the replacement for the Crystal Quest shower filter sold in this shop. Confirm fit before launch.',
    bestFor: 'Owners of the Crystal Quest shower filter.',
    compatibility: 'Crystal Quest shower filter CQE-SP-00801.',
    installDifficulty: 'Cartridge swap.',
    replacementIds: [], annualFilterNote: 'Replace on the manufacturer schedule.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Fits', value: 'Crystal Quest shower filter' }],
    mpn: 'CQE-RC-04045',
  },
  {
    id: 'WD-MXRC-1', slug: 'waterdrop-ge-mxrc-compatible', supplier: 'waterdrop', supplierSku: 'WD-MXRC-1', brand: 'Waterdrop',
    name: 'Replacement for GE MXRC Refrigerator Water Filter', title: 'Waterdrop Compatible Replacement for GE MXRC Refrigerator Water Filter',
    categories: ['refrigerator-water-filters', 'replacement-filters'], kind: 'replacement', wave: 2, marginTier: 'low',
    priceCents: 3899, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 38.99 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Compatible replacement for a GE MXRC refrigerator filter. Not a genuine GE part.',
    description: 'This Waterdrop filter is a compatible replacement for refrigerators that use a GE MXRC filter. It is not a genuine GE manufacturer part. Check the model number on the old filter before ordering.',
    bestFor: 'Refrigerators that take a GE MXRC style filter.',
    compatibility: 'Compatible with GE MXRC. Not a genuine GE part.',
    installDifficulty: 'Cartridge swap.',
    replacementIds: [], annualFilterNote: 'Replace on the refrigerator schedule, often about every 6 months. Confirm with the appliance manual.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Compatible refrigerator filter' }, { label: 'Genuine GE part', value: 'No' }],
    compatibleNote: 'Compatible replacement, not a genuine GE manufacturer part.',
    mpn: 'WD-MXRC-1',
  },
  {
    id: 'CQE-RF-00705', slug: 'crystal-quest-fridge-inline', supplier: 'crystal-quest', supplierSku: 'CQE-RF-00705', brand: 'Crystal Quest',
    name: 'Fluoride Removal + SMART Refrigerator / In-line Filter', title: 'Crystal Quest Fluoride Removal SMART Refrigerator Inline Water Filter System',
    categories: ['refrigerator-water-filters'], kind: 'system', wave: 2, marginTier: 'medium',
    priceCents: 11900, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 119.00 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Inline refrigerator filter system. Confirm fittings and any fluoride claim against the certification listing.',
    description: 'This Crystal Quest inline filter is meant for a refrigerator or similar line. Fluoride reduction is a manufacturer claim and stays off ads until the exact model certification is checked. Confirm tube size and fittings before launch.',
    bestFor: 'Homes that want an inline fridge filter rather than a drop-in cartridge.',
    compatibility: 'Inline refrigerator water line. Confirm fittings.',
    installDifficulty: 'Basic line install. Not included.',
    replacementIds: [], annualFilterNote: 'Confirm the replacement cartridge SKU and price with Crystal Quest.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Inline refrigerator filter' }],
    mpn: 'CQE-RF-00705',
  },
  {
    id: 'WD-G3-CFCB-N', slug: 'waterdrop-g3p600-replacement', supplier: 'waterdrop', supplierSku: 'WD-G3-CFCB-N', brand: 'Waterdrop',
    name: 'G3P600 RO Replacement Filters Set', title: 'Waterdrop G3P600 Reverse Osmosis Replacement Filters Set, 600 GPD',
    categories: ['replacement-filters'], kind: 'replacement', wave: 1, marginTier: 'medium',
    priceCents: 8997, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 89.97 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'One-year replacement filter set for the Waterdrop G3P600.',
    description: 'This set is listed for the Waterdrop G3P600, not the G3P800. Add it to a system order if you want a spare set on hand.',
    bestFor: 'Owners of the Waterdrop G3P600.',
    compatibility: 'Waterdrop G3P600.',
    installDifficulty: 'Cartridge swap.',
    replacementIds: [], annualFilterNote: 'Listed as a 1-year combo. Confirm the current schedule.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Fits', value: 'Waterdrop G3P600' }],
    mpn: 'WD-G3-CFCB-N',
  },
  {
    id: 'WD-G3-CFCB', slug: 'waterdrop-g3p800-replacement', supplier: 'waterdrop', supplierSku: 'WD-G3-CFCB', brand: 'Waterdrop',
    name: 'G3P800 RO Replacement Filters', title: 'Waterdrop G3P800 Reverse Osmosis Replacement Filters, 800 GPD',
    categories: ['replacement-filters'], kind: 'replacement', wave: 1, marginTier: 'medium',
    priceCents: 8997, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 89.97 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Replacement filter set for the Waterdrop G3P800.',
    description: 'This set is listed for the Waterdrop G3P800. It is not the G3P600 set.',
    bestFor: 'Owners of the Waterdrop G3P800.',
    compatibility: 'Waterdrop G3P800.',
    installDifficulty: 'Cartridge swap.',
    replacementIds: [], annualFilterNote: 'Listed as a 1-year combo. Confirm the current schedule.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Fits', value: 'Waterdrop G3P800' }],
    mpn: 'WD-G3-CFCB',
  },
  {
    id: 'WD-EF10PC', slug: 'waterdrop-ef10pc', supplier: 'waterdrop', supplierSku: 'WD-EF10PC-US-D', brand: 'Waterdrop',
    name: 'EF10PC Replacement Filter for WHF2E-PC', title: 'Waterdrop EF10PC Replacement Filter for WHF2E-PC Whole House Filter',
    categories: ['replacement-filters'], kind: 'replacement', wave: 1, marginTier: 'low',
    priceCents: 3799, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 37.99 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Replacement filter for the Waterdrop WHF2E-PC whole-house system.',
    description: 'Use this cartridge with the Waterdrop WHF2E-PC whole-house filter sold in this shop. Confirm the pack count before launch.',
    bestFor: 'Owners of the Waterdrop WHF2E-PC.',
    compatibility: 'Waterdrop WHF2E-PC.',
    installDifficulty: 'Cartridge swap.',
    replacementIds: [], annualFilterNote: 'Confirm the change interval with Waterdrop.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Fits', value: 'Waterdrop WHF2E-PC' }],
    mpn: 'WD-EF10PC-US-D',
  },
  {
    id: 'WD-WF20FG', slug: 'waterdrop-wf20fg', supplier: 'waterdrop', supplierSku: 'WD-WF20FG', brand: 'Waterdrop',
    name: 'WF20FG Replacement for WHF3T-FG', title: 'Waterdrop WF20FG Replacement Filter for WHF3T-FG Iron and Manganese System',
    categories: ['replacement-filters', 'well-water-and-iron-filters'], kind: 'replacement', wave: 2, marginTier: 'medium',
    priceCents: 20216, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Waterdrop listed 202.16 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Replacement filter set for the Waterdrop WHF3T-FG iron and manganese system.',
    description: 'This replacement set is listed for the Waterdrop WHF3T-FG whole-house iron and manganese system.',
    bestFor: 'Owners of the Waterdrop WHF3T-FG.',
    compatibility: 'Waterdrop WHF3T-FG.',
    installDifficulty: 'Cartridge swap.',
    replacementIds: [], annualFilterNote: 'Confirm the change interval with Waterdrop.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Fits', value: 'Waterdrop WHF3T-FG' }],
    mpn: 'WD-WF20FG',
  },
  {
    id: 'CQE-WH-01123', slug: 'crystal-quest-whole-house-softener', supplier: 'crystal-quest', supplierSku: 'CQE-WH-01123', brand: 'Crystal Quest',
    name: 'Whole House Water Softener with Sediment and Carbon Filters', title: 'Crystal Quest Whole House Water Softener with Sediment and Carbon Filters',
    categories: ['water-softeners'], kind: 'system', wave: 2, marginTier: 'high',
    priceCents: 153100, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 1531.00 on 2026-12-29. Quote-only until a freight quote is confirmed. Do not advertise this price as final.'),
    quoteOnly: true, inFeed: false, availability: 'preorder', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Whole-house softener equipment. Quote-only until freight cost is known.',
    description: 'This softener is heavy freight. The launch plan keeps it quote-only until Crystal Quest confirms shipping cost and dropship terms. The listed figure is a placeholder reference price, not an offer to sell at checkout.',
    bestFor: 'Homes with hard water that want softener equipment and can arrange installation.',
    compatibility: 'Whole-house plumbing. Size the softener from hardness and household use after a water test.',
    installDifficulty: 'Plumbing install. Not included.',
    replacementIds: [], annualFilterNote: 'Confirm sediment and carbon replacement SKUs with Crystal Quest.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Whole-house softener with sediment and carbon' }, { label: 'Checkout', value: 'Quote only' }],
    mpn: 'CQE-WH-01123',
  },
  {
    id: 'CQE-UVI-0006', slug: 'crystal-quest-uv-6-gpm', supplier: 'crystal-quest', supplierSku: 'CQE-UVI-0006', brand: 'Crystal Quest',
    name: '6 GPM Ultraviolet Inline Germicidal Sterilizer', title: 'Crystal Quest 6 GPM Ultraviolet Inline Water Sterilizer',
    categories: ['uv-water-purifiers', 'well-water-and-iron-filters'], kind: 'system', wave: 2, marginTier: 'medium',
    priceCents: 40900, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 409.00 on 2026-12-29. Confirm price and dropship eligibility.'),
    inFeed: true, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: '6 GPM ultraviolet inline unit, usually added after sediment and other well treatment.',
    description: 'UV equipment is an add-on, not a whole-house filter. Water generally needs to be clear enough for UV to work, so sediment treatment and a water test come first. Confirm the listed 6 GPM rating and lamp replacement schedule with Crystal Quest.',
    bestFor: 'Well owners adding UV after other treatment.',
    compatibility: 'Inline plumbing and power. Confirm flow and pretreatment needs.',
    installDifficulty: 'Plumbing and electrical. Not included.',
    replacementIds: [], annualFilterNote: 'Confirm the UV lamp replacement SKU and interval.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Ultraviolet inline unit' }, { label: 'Listed flow', value: '6 GPM', placeholder: true }],
    mpn: 'CQE-UVI-0006',
  },
  {
    id: 'CQE-WC-00908', slug: 'crystal-quest-turbo-bottleless-cooler', supplier: 'crystal-quest', supplierSku: 'CQE-WC-00908', brand: 'Crystal Quest',
    name: 'TURBO Countertop Bottleless Water Cooler', title: 'Crystal Quest TURBO Countertop Bottleless Water Cooler',
    categories: ['commercial-water-filtration'], kind: 'system', wave: 2, marginTier: 'medium',
    priceCents: 57400, pricePlaceholder: true,
    priceNote: placeholderPrice('Placeholder. Crystal Quest listed 574.00 on 2026-12-29. Confirm price, freight and dropship eligibility before advertising.'),
    inFeed: false, availability: 'in_stock', image: PLACEHOLDER_IMAGE, imagePlaceholder: true,
    summary: 'Countertop bottleless cooler for a small office. Held out of the product feed until freight is confirmed.',
    description: 'This bottleless cooler is the commercial starter item. It stays out of the Google product feed until a fixed online price and shipping cost are confirmed. The page can still be reviewed.',
    bestFor: 'Small offices that want a bottleless countertop cooler.',
    compatibility: 'Countertop with a water line or reservoir, depending on the current Crystal Quest configuration. Confirm before launch.',
    installDifficulty: 'Confirm the current install requirements with Crystal Quest.',
    replacementIds: [], annualFilterNote: 'Confirm replacement filter SKUs with Crystal Quest.',
    warrantyNote: 'Confirm manufacturer warranty before launch.',
    specs: [{ label: 'Type', value: 'Countertop bottleless cooler' }],
    mpn: 'CQE-WC-00908',
  },
];

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const productsInCategory = (slug: string) => PRODUCTS.filter((p) => p.categories.includes(slug));
export const publishedCategories = () => CATEGORIES.filter((c) => productsInCategory(c.slug).length > 0);
export const buyable = (p: ShopProduct) => !p.quoteOnly && p.availability !== 'out_of_stock';
export const feedProducts = () => PRODUCTS.filter((p) => p.inFeed && !p.quoteOnly);
export const productPath = (p: ShopProduct) => `/shop/products/${p.slug}`;
export const searchProducts = (q: string) => {
  const n = q.trim().toLowerCase();
  if (!n) return PRODUCTS;
  return PRODUCTS.filter((p) => [p.title, p.name, p.brand, p.supplierSku, p.id, p.summary].join(' ').toLowerCase().includes(n));
};
