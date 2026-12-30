# US Water Pros

Whole-home water filtration for Pierce County, WA, with the installed price shown before anyone visits.

Live site: https://uswaterpros.com  
Host: Netlify, deployed from this GitHub repo (`pepdek/USWaterPros`). Production follows `main`. Pull requests get a Netlify preview.

## What is on the site
- Instant price and booking for three installed systems
- Service, city, and county pages
- Quiz and free tools
- Support, privacy, and terms

Prices live in one file: `lib/pricing.ts`. Do not type a dollar amount anywhere else. See `docs/PRICING.md`.

Current Pierce County installed prices (tax included):
- Essential: $2,799
- Complete: $2,999
- Iron-Free: $3,799
- Reverse osmosis add-on: $699
- Carbon add-on: $949

## Run it locally
```bash
npm install
npm run dev
```

Checks:
```bash
npm run verify
```

## Design
Calm white and teal. See `docs/DESIGN.md`.

## Launch checklist
Use this before publishing a change.

1. `npm run verify` passes.
2. Homepage and `/pricing` stay usable at 320px and 375px, with no sideways scroll.
3. Prices on the page match `lib/pricing.ts`.
4. Forms still have a honeypot and still reach `/api/leads` or checkout.
5. Preview the Netlify deploy, then ask Pep before merging to `main`.

## Still waiting on Pep
- Confirm the broad claims: "America's Water Professionals" and "background-checked ... across 50 states".
- Google Ads, Meta pixel, and Clarity IDs, if those should be added.
- Bing Webmaster and IndexNow, if wanted.
- Turn on GitHub dependency alerts in the repo settings.
- Review the Netlify preview before merge. Do not treat this README as approval to publish.
