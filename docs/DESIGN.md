# Design system: openai (calm white and teal)

US Water Pros uses the Open Design `openai` package as a calm white-and-teal surface for drinking-water work. Tokens live in `app/globals.css`. Change them there and the site follows.

This is aesthetic inspiration only. The site does not use OpenAI's name, logo, or imply a partnership.

## Type
| Voice | Font | Where |
|---|---|---|
| Display | Source Serif 4 (free stand-in for Signifier) | `h1`, `h2`. Tailwind `font-serif` |
| Text | Source Sans 3 (free stand-in for Söhne) | body, UI, `h3`, prices. Tailwind `font-sans` and `font-mono` |

Two typefaces only. Weights stay at 400 / 500 / 600.

## Color
| Token | Value | Use |
|---|---|---|
| `--bg` | `#ffffff` | page |
| `--fg` | `#0d0d0d` | text, dark bands |
| `--muted` | `#6e6e6e` | secondary text |
| `--accent` | `#10a37f` | small highlights, focus tint |
| `--accent-hover` | `#0a7a5e` | buttons and links (white text passes 4.5:1) |
| `--surface-warm` | `#fafafa` | alternate sections, footer |

## Shape
Buttons and inputs: 12px. Cards: 16px. Chips: pills. No glass, stars, stripes, or paper grain.

## Distinctive element
The real garage install photo and the ZIP-first price flow. The homepage headline still changes with local water (`Chlorine taste gone` / `Hard water gone` / `Metal taste gone`) and now includes the service name in the H1.

## Email
`lib/emails/orderConfirmed.ts` uses the same white, ink, and teal with email-safe fonts.
