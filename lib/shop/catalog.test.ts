import { describe, expect, it } from 'vitest';
import { CATEGORIES, PRODUCTS, feedProducts, productBySlug, publishedCategories } from './catalog';
import { normalizeCart, priceCart } from './cart';
import { feedLooksValid, googleShoppingXml } from './feed';
import { formatShopUSD } from './money';

describe('shop catalog', () => {
  it('has the 23 starter products and unique slugs and ids', () => {
    expect(PRODUCTS).toHaveLength(23);
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(23);
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(23);
  });
  it('publishes only categories that have a product', () => {
    expect(publishedCategories().length).toBe(CATEGORIES.length);
    for (const c of publishedCategories()) expect(PRODUCTS.some((p) => p.categories.includes(c.slug))).toBe(true);
  });
  it('marks every starter price as a placeholder and keeps the softener quote-only', () => {
    expect(PRODUCTS.every((p) => p.pricePlaceholder && p.imagePlaceholder)).toBe(true);
    expect(productBySlug('crystal-quest-whole-house-softener')?.quoteOnly).toBe(true);
    expect(feedProducts().some((p) => p.quoteOnly)).toBe(false);
  });
  it('does not invent GTINs', () => {
    expect(PRODUCTS.every((p) => !p.gtin)).toBe(true);
  });
});

describe('shop cart pricing', () => {
  it('ignores quote-only items and prices from the catalog', () => {
    const lines = normalizeCart([{ id: 'WD-G3P600', qty: 2 }, { id: 'CQE-WH-01123', qty: 1 }, { id: 'nope', qty: 1 }]);
    expect(lines).toEqual([{ id: 'WD-G3P600', qty: 2 }]);
    expect(priceCart(lines).subtotalCents).toBe(87800);
  });
  it('splits a mixed cart by supplier', () => {
    const priced = priceCart([{ id: 'WD-G3P600', qty: 1 }, { id: 'CQE-SP-00801', qty: 1 }]);
    expect(priced.splitShipment).toBe(true);
    expect(priced.suppliers.sort()).toEqual(['crystal-quest', 'waterdrop']);
  });
  it('formats cents', () => {
    expect(formatShopUSD(56085)).toBe('$560.85');
  });
});

describe('google shopping feed', () => {
  it('is structurally valid and excludes install packages and the quote-only softener', () => {
    const xml = googleShoppingXml();
    expect(feedLooksValid(xml)).toEqual({ ok: true, errors: [] });
    expect(xml).toContain('<g:id>WD-G3P600</g:id>');
    expect(xml).not.toContain('CQE-WH-01123');
    expect(xml).not.toContain('CQE-WC-00908');
  });
});
