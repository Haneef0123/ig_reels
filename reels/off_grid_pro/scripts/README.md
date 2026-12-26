# off_grid_pro — four script versions

All four use the same verified facts (`../facts.md`, checked 2026-12-07) and the same CTA keyword: **pro**.
Pace target 3.1–3.3 words/s (the approved Content Skills reel: 94 words / 29.7 s).

| # | File | Words | ~Time | Opening | What it sells hardest |
|---|---|---|---|---|---|
| 1 | `v1_price_slam_best_plan.txt` | 91 | 28 s | "Off Grid AI Pro is 119 dollars." | the price slam + "best plan they sell, 30 once not 7.99/month" |
| 2 | `v2_best_plan_hook.txt` | 91 | 28 s | "Off Grid AI has three prices. Take the third one." | the plan comparison itself: monthly vs lifetime vs my code |
| 3 | `v3_feature_led_price.txt` | 92 | 29 s | "Your AI can remember your work and never leave your phone." | what Pro is (memory + actions + sync) before the price |
| 4 | `v4_short_deal.txt` | 65 | 20 s | "Everyone's posting free AI, so here's a paid one." | the deal only, no feature tour — cheapest to produce, fastest scroll |

V1 and V2 are the previous script with the "best plan" framing added; V3 and V4 are the two other angles.

## Claims added in this round

| Line | Where | Check |
|---|---|---|
| "This is the best plan they sell" (V1) / "Take the third one" (V2) / "Best plan they sell" (V3) | V1, V2, V3 | the lifetime tier is the site's own **RECOMMENDED · ONE PAYMENT** plan and the cheapest total; it is framed as an opinion about the plans, **never** as "lowest price anywhere" — the $20 country price exists |
| "30 once, instead of 7.99 every month" (V1) | V1 | 7.99 is the monthly price; $30 once is a lifetime licence. True |
| "less than four months of monthly" (V2) | V2 | 4 × 7.99 = 31.96 > 30. True |
| "119 is the real price. 39.99 is their sale" (V3) | V3 | 119 = `lifetime` in their pricing JSON; 39.99 = the live Christmas offer. True today |
| "no monthly ever" (V4) | V4 | lifetime licence, "Yours for life", doesn't expire when the sale ends. True |
| "They pay me for this" (V1–V4) | all | Mac's email: 30 % of every sale through the code. Required disclosure |

## Not claimed anywhere, on purpose

- **Never "cheapest" or "best price it's been"** — 82 countries (India included) get $20 lifetime with no code, and the
  creator code *overrides* that local price. The caption carries the warning; the voice stays clear of the claim.
- No "75 % off" or "save $89" arithmetic on screen: $89 off is measured against $119, not against the $39.99 a viewer
  actually sees. The number on screen is the price they pay — 30.
- Nothing about AppSumo ($34.99) or the $149 post-sale price.
- "Uncensored" is not repeated; the last reel covered it and it invites a fight this reel doesn't need.

## Written for the voice

`tts.txt` holds the spoken forms for the working script ("a hundred and nineteen dollars", "thirty nine ninety nine").
Whichever version wins needs the same pass before VoiceStudio: numbers spelled, **pro** lowercase, `off grid ai` kept
as one phrase.
