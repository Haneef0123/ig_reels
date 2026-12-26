# off_grid_pro — facts on screen and in the voice

Verified **2026-12-07** against `getoffgridai.co/pro/` (its server-rendered pricing JSON), the licence server, the
FAQ copy inside the page's JS bundle, and the GitHub API. This is a **paid partnership**: Haneef earns 30 % of every
sale through the code, so every price claim has to survive a screenshot of the checkout.

## On screen / in the voice

| Claim | Source | Date | Verdict |
|---|---|---|---|
| Pro lifetime regular price **$119** | `/pro/` pricing JSON `"lifetime":119`; banner "Regular price $119" | 2026-12-07 | true |
| Current offer price **$39.99** ("Christmas sale", save $79.01, 5,000 seats, then $149) | banner + `lifetime_offer{"original_price":119,"amount_off":79.01,"name":"Christmas"}` | 2026-12-07 | **true, limited time** — re-check the day it posts |
| Code **HANEEFBUILDSAIPRO** = **$30** lifetime | `GET https://license.getoffgridai.co/stripe/creator?code=HANEEFBUILDSAIPRO` → `{"code":"HANEEFBUILDSAIPRO","name":"Haneef","amount_off":89}`; page computes lifetime = 119 − 89 = **30** | 2026-12-07 | true — the same endpoint returns `{"code":null}` for a made-up code, so the code is live and code-specific |
| The link applies the code automatically | `pro.js`: reads `utm_medium=creator` + `utm_campaign` as the code, stores it in `localStorage["offgrid-creator-code"]` for 30 days, then sends it to checkout | 2026-12-07 | true |
| **For life** — the licence doesn't expire when the sale ends | FAQ "How does the lifetime offer work?" — "Your lifetime access does not expire when the offer ends." | 2026-12-07 | true |
| One key, **5 devices**, desktop + mobile, every update | pricing JSON `"devices":5`; FAQ "How many devices?" / "Desktop and mobile?" | 2026-12-07 | true |
| Free version still chats offline (chat, files, voice, images; no account) | FAQ "What does Free include?" | 2026-12-07 | true |
| Pro = memory, actions you approve, God, Sync, Video Studio (page also lists Reflect, Vault, Clipboard) | FAQ "What does Free include?" + `/pro/` features | 2026-12-07 | true |
| Memory: screens, meetings, mail and docs become one **local** memory | `/pro/` "What Pro is" — Memory | 2026-12-07 | true |
| Actions draft replies, issues and docs via Gmail, Linear, Jira, Notion; nothing runs without approval | `/pro/` — Actions | 2026-12-07 | true |
| Phone + Mac in sync, encrypted device-to-device, no server copy | `/pro/` — Pro Sync | 2026-12-07 | true |
| Paid partnership ("they're paying me for this") | Mac's email, 2026-12-07: 30 % of every sale through the code | 2026-12-07 | true — and required disclosure, not optional |
| 250,000+ downloads · 3,400+ stars · 600+ community | `/pro/` counters | 2026-12-07 | the site's own claim; GitHub API today says **3,804 stars / 390 forks** (pushed 2026-12-05). Not used in this reel |

## Deliberately not on screen

- **Country pricing ($20 lifetime in 82 countries, India included, no code needed).** FAQ: "In 82 countries, including
  India, Brazil, Indonesia, Mexico, Nigeria and the Philippines, Pro lifetime is $20 once… with no code." And the
  creator code **overrides** it: `Vj()` in `pro.js` drops `country_price`/`local` and sets lifetime to
  `119 − amount_off = 30`. So a viewer in India pays **$30 with my link vs $20 without it**. The caption says to check
  the page's local price first; the voice does not make a "cheapest" claim. **Flagged to Mac.**
- **30 % commission** — never on screen or in the voice; the spoken disclosure says only that they pay me.
- **AppSumo at $34.99** (Christmas side-promo) — a competing checkout; not mentioned.
- **$7.99/month** and the **$149** post-sale price — not mentioned, would muddy a one-payment story.
- Monthly rising to $9.99 — not mentioned.
- "Uncensored" is not repeated here: this reel is about Pro, and the last reel already made that case.

## Open items before render

1. **Re-check the $39.99 sale the day it posts** — if the sale has ended, the line "their Christmas sale is 39.99 today"
   becomes false and the script must change to the plain $119 comparison.
2. **Ask Mac to make the creator price respect country pricing** (charge `min(30, local)`) — otherwise the code
   actively costs Indian viewers $10 more, which is the sort of thing a comment section finds in an hour.
3. Sale seat counter (5,000 → $149) means the $39.99 is not permanent; the script never calls it permanent.
