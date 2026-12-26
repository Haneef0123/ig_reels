# 01 — The haneefbuilds theme

Everything here is already implemented in `remotion/src/theme/` — use the kit, don't re-draw it. This file is the
spec, so you know what the pieces are for and what not to break.

## 1. Canvas and colour

| Token (`C.` in lib.ts) | Value | Use |
|---|---|---|
| paper → paper2 | `#E9E7E3` → `#D9D6D0` (176°) | page background |
| grid | 1 px `rgba(20,20,22,.06)`, 64 px cells, drifts 8 px/s | inside the camera |
| glow | warm radial `rgba(240,190,160,.38)` behind the content zone | inside the camera |
| grain | fractal-noise SVG, multiply, .22 | fixed, over everything except chrome |
| ink | `#1A1A1E` | emphasis words, card titles |
| lead | `#8A8780` | grey filler words in the headline |
| sub | `#6E6B64` | mono labels, secondary text |
| **peach** | `#F4A884` | **the only accent**: chips, tiles, stickers, active pills |
| peachLn / peachInk / peachD | `#E0875F` / `#C8693F` / `#97533C` | outlines + connectors / icons + prompts / text on full salmon |
| card | `#FFFFFF`, border 2 px `#E2DFDA`, radius 30, `SHADOW` | every card |
| green / greenT / greenBg | `#3FB950` / `#1E7A36` / `#E8F5EA` | **only** ✓, "done", "MIT · free", "link sent", "posted" |
| dark | `#2C2724` (radial to `#1F1B19`) | the one dark beat per reel |
| salmon full-bleed | `SALMON_BG` + `SALMON_GRID` | the one full-salmon beat per reel |

No second accent hue. Blue, purple, Instagram gradients etc. don't appear — draw brand marks in the palette.

## 2. Type

- **Plus Jakarta Sans** (`DISPLAY`) — headlines 600/800, card titles 800, UI 600–800.
- **Geist Mono** (`MONO`) — scene tag, status pill, paths (`/reel-scripter`), terminal text, `example data`.
- **Inter Tight 400** (`HEADER`) — `HANEEFBUILDS.AI` only, 24 px, letter-spacing .45em.
- Big type tracks tight (−0.035 to −0.06em); small caps labels track wide (+0.12em).
- Never smaller than 22 px on the 1080 canvas.

## 3. Layout zones (y in px on 1080×1920)

| Zone | y | Content |
|---|---|---|
| header | 192 | `HANEEFBUILDS.AI`, centred |
| headline | 246–486 | the spoken phrase, centred, 2 lines max |
| tag row | 548 (tag) / 530 (pill) | left: 14 px salmon square + mono caps tag; right: white status pill with a dot |
| content | ~600–1600 | one hero card or a composed cluster, 860–1000 wide, side margins 40–90 |
| footer | 1640 | `● recreated demo` (end beat: `… · not affiliated with X`) |

Instagram covers the top ~150 and bottom ~250 px — keep text inside y 190–1680. Cards *may* bleed past the edges
during camera moves; settled frames keep them inside x 40–1040.

## 4. Headline (kit `Headline`)

- **Blocks**: `HB` = first word index of each on-screen phrase. Keep phrases short (≤ ~45 characters) so the type
  stays big; the kit sizes each block `clamp(3240 / chars, 64, 98)` px to fit two lines.
- **Two tones**: lead words 600 grey; emphasis 800 ink. Emphasis = any word inside a mark + the `KEY` set.
- **Marks** (`MARKS`): `chip` = salmon rounded fill behind the run (the keyword of the phrase); `box` = thin salmon
  selection box with four corner squares (secondary emphasis). One or two marks per phrase; the mark lands when its
  *last* word is spoken.
- **Word-in**: at word start − 0.05 s, blur 14→0, opacity, translateY 10→0 over 0.22 s. Frame 0 is already sharp.
  Outgoing block blurs out over ~0.15 s as the next starts.
- On the salmon beat lead words turn `peachD`; on the dark beat ink becomes cream — pass `salmonW` / `darkW`.

## 5. Chrome (kit `Chrome`)

`CHROME: [time, TAG, pill, green?][]` switches with each beat; the pill pops (scale .88→1 with overshoot). Tags are
mono caps nouns ("THE ORG CHART", "AUTOPILOT", "COMMENT"); pills are lowercase states ("drafting", "posting",
"link ready"). Green dot only for done states.

## 6. Element vocabulary (`theme/ui.tsx` + patterns in the example)

| Element | How it's built | Example use |
|---|---|---|
| Browser card | `Card` + `Bar` (traffic lights, centred mono title) | GitHub repo, `skills/`, `/viral-hook-writer`, Claude window |
| Repo card | repo icon + `owner / repo`, big title, star count that ticks, sparkline that draws, tag row | the hook |
| Counter | huge 800 number counting up, salmon `+` pop | "50+ AI specialists" |
| Tile grid | 86 px salmon gradient tiles with a play glyph, filled row by row | "50+ skills", "100 variants" |
| Node + fan-out | dark `you` circle, salmon bezier connectors drawing with arrowheads, role pills | "a whole team" |
| Pills / tags | `Pill` (white, dot, mono) / `Tag` green · grey · salmon · dark | statuses, facts, `paid add-on`, `example data` |
| Phone | salmon gradient, white 8 px border, avatar + handle, post area, button, `posted ✓` | auto-posting |
| Comments card | header, avatar rows, `DM sent ✓` chips, input row + salmon send button | comment manager, CTA |
| Salmon sticker | salmon rounded card + corner ticks, bold ink text | role stickers, the end keyword |
| Dark contrast beat | full dark, letterspaced grey eyebrow, one huge cream word + salmon square full stop | "Boss." |
| Waveform / bars | dark rounded strip with grey bars + salmon cut markers; `PGRAD` score bars | editor, scripter |
| Avatars | `Av` initials on a salmon gradient (no drawn faces) | commenters, "you" |

Illustrative content (hook text, chart, DM counts) carries an `example data` tag.

## 7. Beats that make it pop

- **One full-salmon beat** — usually the product name: the camera pushes into a salmon highlight until it fills the
  frame; giant name in a selection box.
- **One dark beat** — the emotional payoff line ("You just became the boss"): one huge cream word + salmon full stop.
- Everything else on paper. Return to paper with the salmon diagonal `Wipe`.
- **End**: `KeywordCta` — keyword typed into the comment box, giant salmon sticker slams on the spoken keyword (with
  the music's beat return), `@you now KEYWORD`, `link sent ✓ · <link>`, one more commenter.
