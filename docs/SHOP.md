# Nationwide retail shop (preview branch)

The local Pierce County install site is unchanged in purpose. The shop lives at `/shop` and uses a separate Stripe Checkout.

## Edit products
Change `lib/shop/catalog.ts`. Pages, cart, checkout, structured data and `/feeds/google-shopping.xml` all read that file.
Prices and many specs are placeholders. Images are `/images/shop/placeholder.svg`. Do not hotlink supplier photos.

## Environment variables
| Variable | What for |
|---|---|
| `STRIPE_RETAIL_SECRET_KEY` | Creates retail Checkout sessions. Use `sk_test_...` on the preview. Live keys are refused unless `STRIPE_RETAIL_ALLOW_LIVE=1`. |
| `STRIPE_RETAIL_WEBHOOK_SECRET` | Optional. Verifies a test-mode webhook. If unset, the existing `STRIPE_WEBHOOK_SECRET` is accepted. |
| `STRIPE_RETAIL_ALLOW_LIVE` | Leave unset until the owner approves live retail charges. |
| `STRIPE_WEBHOOK_SECRET` | Existing install webhook secret. Retail events are split off first when `metadata.order_type=retail`. |
| `SUPABASE_SERVICE_ROLE_KEY` | Saves retail orders after `docs/shop-orders.sql` is applied. |
| `NEXT_PUBLIC_SITE_URL` | Used for return URLs on production. Deploy previews use Netlify `DEPLOY_PRIME_URL`. |

Existing install variables stay as they are. Retail checkout does not use `STRIPE_SECRET_KEY`.

## Database
Apply `docs/shop-orders.sql` only after owner approval. Until then a paid test order still alerts the owner if email is configured.

## Before launch
Supplier approval, real prices, permitted images, GTINs, shipping rates, tax collection, policy review, GTM ecommerce tags, and a live Stripe key.
