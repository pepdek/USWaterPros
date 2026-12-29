// Shop prices are stored in cents so catalog edits stay numeric. Display always goes through these helpers.
export const formatShopUSD = (cents: number): string =>
  (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export const dollarsToCents = (dollars: number): number => Math.round(dollars * 100);
