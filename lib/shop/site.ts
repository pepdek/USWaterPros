// Where Stripe should send a retail shopper back. Preview deploys must not return customers to the live site.
export function retailOrigin(): string {
  const context = process.env.CONTEXT || process.env.NETLIFY_CONTEXT || '';
  if ((context === 'deploy-preview' || context === 'branch-deploy') && process.env.DEPLOY_PRIME_URL) return process.env.DEPLOY_PRIME_URL.replace(/\/$/, '');
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://uswaterpros.com').replace(/\/$/, '');
}

// Retail checkout uses its own key so a preview cannot charge the live install account by accident.
export function retailStripeKey(): string | null {
  const key = process.env.STRIPE_RETAIL_SECRET_KEY || '';
  if (!key) return null;
  if (key.startsWith('sk_live_') && process.env.STRIPE_RETAIL_ALLOW_LIVE !== '1') return null;
  return key;
}

export function newRetailOrderNumber(now = new Date()): string {
  const day = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  return `R-${day}-${rand}`;
}
