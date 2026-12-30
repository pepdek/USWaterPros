# UTM convention

Use these query parameters on every ad, email, and social post that should show up separately in analytics.

| Parameter | Use | Examples |
|---|---|---|
| `utm_source` | Where the click came from | `google`, `facebook`, `linkedin`, `newsletter`, `sms` |
| `utm_medium` | The channel type | `cpc`, `paid-social`, `email`, `organic-social`, `referral` |
| `utm_campaign` | The offer or flight | `pierce-complete-2026q1`, `filter-reminder` |
| `utm_content` | The specific creative or button | `hero-price`, `carousel-2` |
| `utm_term` | Paid search keyword, if any | `tacoma-water-filter` |

Rules:
- Lowercase, hyphens instead of spaces.
- Do not put prices or personal data in a UTM.
- The site already keeps UTMs through redirects.
- Example: `https://uswaterpros.com/?utm_source=google&utm_medium=cpc&utm_campaign=pierce-complete-2026q1&utm_content=hero-price`
