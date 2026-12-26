# QA — unslop × haneefbuilds (v2)

**v2 supersedes v1.** The only change is the "before" screen: it is now a light lavender AI-slop dashboard instead of a greyscale one, rebuilt from the real pattern vocabulary in `slop_reference.md`. Voice, music, timing, the other eight beats and every word are unchanged.

Built 2026-11-23 from `remotion/src/reels/unslop/` (composition `Unslop`). Facts from `facts.md`, all readings
2026-11-23.

## What it is
The owner's reference (1080×1920, 40.1 s, 163 words = 4.05 w/s, talking head + screencap, blue) is a promo for
**heydamir/unslop** — a free anti-AI-slop design skill for Claude Code / Codex. This is the same story in our format:
no talking head, paper grid, one salmon accent, 88 words, 29.7 s, keyword **UNSLOP**.

Two things in the reference are corrected on screen: its 13,000 stars (repo is at **20,373**, 1,246 forks today) and
its "nine steps" (the repo says **nine passes**, in the order shown).

## Picture — beats and the move that joins each one
| t | line | scene | exit |
|---|---|---|---|
| 0–1.9 | Your app looks like AI built it. | greyscale vibecoded dashboard rises | push into the screen |
| 1.9–3.0 | And everyone can tell. | 1.85× crop, four salmon redlines stamp on | crop whips left |
| 3.0–6.1 | It's the purple gradient, the glow, the emoji labels. | tell cards 800 wide, 860 apart, camera pans card to card | cards fly up |
| 6.1–8.3 | This dashboard has all three. | 3/3 card rises, rows tick | push into the frame |
| 8.3–9.6 | So I pointed unslop at it. | **full salmon**: unslop in a selection box, free · CC BY 4.0 | panel collapses to 0.30 |
| 9.6–11.5 | It's a free skill for Claude Code and Codex. | terminal grows out of that 0.30, types `/unslop this dashboard`, ✓ chips | shrink + fade |
| 11.5–13.1 | Twenty thousand stars on GitHub. | repo card, 0 → 20,373 in four hard steps, sparkline draws | collapse to the audit sheet |
| 13.1–14.9 | It audits every tell first. | six rows: grey bar → ✕ finding, salmon scan line | rows fly up |
| 14.9–17.4 | Then it picks one design direction… | direction card (character / world / moments / signature) | collapses into the grid |
| 17.4–25.3 | …rebuilds the screen in nine passes. Spacing…Motion. | 3×3 grid: nine salmon ✕ become green ✓ on each pass word | collapses into the split card |
| 25.3–26.1 | Same app. | before/after split, grey → designed | push into the after panel |
| 26.1–26.9 | Designed. | **dark beat**: cream slam + salmon full stop | salmon diagonal wipe |
| 26.9–29.8 | Comment unslop… | keyword CTA, sticker slams on the keyword | holds |

Every picture event is keyed to a word index in `script.tsx`; nothing is a hard cut.

## Picture fixes across the six render passes
1. Pass 1 — the redlines and the tell strip overlapped: the whip ran at 1.9 s while the redlines land at 2.0–3.0 s.
   Moved the whip to 3.04–3.30 s and retimed the fourth redline to 2.90 s.
2. Pass 1 — the "unslop" headline mark duplicated the giant selection box on the salmon beat. Removed the headline box.
3. Pass 2 — the Install fly-up smeared into a white slug under the 16-sample motion blur. Replaced with a collapse to
   0.24 + a 0.18 s fade; the repo card's 1,330 px slide was cut to 610 px with a 0.16 s fade-in for the same reason.
4. Pass 3 — the chrome pill said "9 / 9" from 20.1 s while the card's own counter said 2/9. The pill now reads
   "ticking" until the last pass, then "9 / 9" green.
5. Pass 3 — the nine-pass beat was dead for 2.4 s before the first tick. Tiles now open as salmon ✕ findings and flip
   to green ✓ on their spoken word, so the grid means something before and after each tick.
6. Pass 3 — the audit sheet was an empty white card until 13.82. Rows now sit as grey bars the scan resolves.
7. Pass 4 — the repo card's star row appeared only on "stars", leaving a void under the description. The row is on
   screen from the landing with 0, and the number still climbs on "stars" → "GitHub".
8. Pass 4 — the comments card rose visibly under the dark beat. Paint order changed so the CTA sits under the
   lights-out layer and only appears through the wipe.
9. Pass 5 — before-screen text wrapped ("Welcome back, / Damir!") at 40 px; set to 34 px, nowrap.

## Sound
- Voice: VoiceStudio, owner's profile `4aacc994`, seed 7, 28.96 s. Seeds 21 (25.6 s, ran sentences together) and 42
  (26.6 s, dropped "Designed") were rejected.
- Bed: `content_skills` instrumental time-stretched `atempo=0.9642` to 30.50 s, so its break sits 25.22–27.10 and the
  beat returns at **27.10**, two frames before the spoken UNSLOP slam at 27.12. Ducked under speech by the kit.
- SFX: 44 cues, all on picture events (redline pops, card pans, ticks, the nine clicks, riser into the slam, ding on
  "send", sting on the last word).

## Export numbers
- `reels/unslop/reel_unslop_v1.mp4` — 1080×1920, 30/1, 891 frames, 29.8 s, H.264 High, AAC 44.1 kHz stereo.
- **−14.0 LUFS**, true peak **−1.3 dBFS** (two-pass loudnorm, `export_ig.py`).
- Music-only tail (28.7–29.7 s): RMS −20.7 dB, peak −4.7 dB.

## Word check (on the exported file, faster-whisper small.en, no prompt)
88 / 88 words heard, none low-confidence. Diffs, all expected spoken forms:
- "Claude" → "cloud"
- "Codex" → "codecs"
- "twenty thousand" → "20,000"
No swallowed keyword ("unslop" heard twice, both clear).

## Not verified
- Nobody listened to the mix on speakers or headphones; only measurements above.
- Not watched on a phone (safe zones are respected on stills, but Instagram's own crop was not simulated).
- 20,373 stars / 1,246 forks drift daily; re-check before posting if it matters.
- The demo screen and the direction text are illustrative, tagged `example data`; they are not the project's real UI.

## v2 — the light slop screen (2026-11-23)

Owner picked the light marketing-hero direction from the v2 frames, then chose to keep the script ("this dashboard"), so the hero look was rebuilt
as a light dashboard rather than a landing page — no re-record.

**Sourced, not invented** (`slop_reference.md`):
- Gradient text `135deg #f0abfc → #c084fc → #818cf8` (the repo's own examples).
- Glass card: white radial sheen over an indigo base, `1px rgba(167,139,250,.5)` border, `inset 0 1px 0 rgba(255,255,255,.22)`.
- Four-corner neon ring (`3px 3px 20px #926fff66`, `-3px 3px 20px #6c89ff66`, `-3px -3px 20px #6baeff66`, `3px -3px 20px #ffc14a66`) on the sidebar search.
- Emoji labels, `New 🚀` badge, pink→violet "Upgrade to Pro ✨", glowing violet chart bars.
- The audit sheet now names what is actually on the screen: purple→violet gradient, colored glow, emoji in nav labels, "New 🚀" badges, glowing chart bars, uneven 13px rhythm. The earlier "rainbow chart bars" row was dropped — no source showed one.

**Picture fixes in this pass**
1. The dashboard was 896 px wide inside a 1000 px card, leaving a white gutter; it is now 996 (fills the card) and the hook still frames at the same size.
2. The "Sign Up Free 🚀" pill overflowed the card's right edge; removed. The "✨ Introducing 2.0" pill is nowrap and shrink-0.
3. In the redline beat the browser bar landed behind the headline. The zoom's origin moved to (540, 700) and the bar is no longer drawn in the zoom, so the screen starts under the tag row.
4. Redline slots re-anchored: gradient → the headline, glow → the overdue card, emoji labels → the active-users label, uneven spacing → the gap above revenue. None covers the $48,210 number any more.
5. Audit placeholder rows dropped from 0.9 to 0.55 opacity — they read as "not read yet", not as empty rows.
6. The split card's before panel was a greyscale mini-screen; it is now the same light slop screen (lavender glass, gradient headline, purple bars), so "Same app." compares two real-looking interfaces.

**Export (v2)** — `reels/unslop/reel_unslop_v2.mp4`: 1080×1920, 30/1, 891 frames, 29.8 s, H.264 High, AAC 44.1 kHz,
−14.0 LUFS, true peak −1.3 dBFS. Word check on the export: 88/88, none low-confidence (Claude→cloud, Codex→codecs,
twenty thousand→20,000 are the expected spoken forms).

**Still not verified** — nobody listened to the mix; not watched on a phone; the before screen is fictional (`vibe.app`,
tagged example data) and is not a screenshot of any real product.
