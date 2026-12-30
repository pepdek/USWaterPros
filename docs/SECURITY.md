# Security notes

## Content-Security-Policy
- Set in `next.config.js` as an enforced `Content-Security-Policy`. Browsers block anything outside the list and still report violations to `/api/csp-report`.
- `frame-src` allows Google Tag Manager and the Google Maps embed on city pages.
- When you add a third-party script (a chat widget, ads, a new GTM tag that loads other domains), add its domains to the policy first.
- `'unsafe-inline'` is needed for scripts because Next.js and the GTM snippet are inline. Removing it means nonces, which make every page render per request.

## Other headers
`X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy` and HSTS are set for every route.

## security.txt
`public/.well-known/security.txt` points researchers at `support@uswaterpros.com`.

## Spam guard
`lib/guard.ts`: per-IP rate limit (per server instance), foreign-Origin refusal, and a hidden honeypot field in every form, including the footer email list.

## Next.js
Upgraded to 16.x (React 19) on 2026-10-23 to clear published advisories. `params` and `searchParams` are Promises in pages: `await` them.
