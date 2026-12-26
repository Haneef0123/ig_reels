# phonebox — QA

**One script, one voice take, three picture versions.** 1080×1920, 30 fps, 759 frames, 25.30 s each.

| | file | direction |
|---|---|---|
| A | `reel_phonebox_a_desk.mp4` | **desk / product film** — the spare phone on a desk, docked beside the monitor, then the live widgets, the buzz, quotas, the widget contact sheet, three OSes, CTA |
| B | `reel_phonebox_b_bigtype.mp4` | **big type / print** — the script as a campaign: giant display words, mono evidence, the script as a checklist page, a type tower for the three OSes |
| C | `reel_phonebox_c_blueprint.mp4` | **blueprint / spec sheet** — annotated technical drawings: dimension lines, leader callouts, a product plate, a parts list, gauges, a compatibility matrix |

Masters: `remotion/out/phonebox_{a,b,c}_final.mp4`. Style boards: `style_frames/board_{a,b,c}.png`.
Contact sheets: `contact_sheet_v_{a,b,c}.png`.

## Voice

- Reference reel had **no audio**: the script was recovered from its burned-in captions (77 words, 12 sentences) and
  re-voiced with the owner's VoiceStudio profile (`4aacc994`).
- Three seeds: 7 (24.80 s), 21 (23.68 s), 42 (23.84 s). **Seed 42** shipped: no duplicate word starts, cleanest
  alignment. Seed 7 had "Dozens/of" sharing a start (would divide by ~0 in word-keyed ramps).
- `words.json` = Whisper small.en alignment. `Wi-Fi` is the only filled token (Whisper hears it as two words); its
  times are interpolated between "or" and "No" — correct by ~1 frame.
- Final-mix word check on **all three exports**, no prompt: 77/77 words heard in order, no phantom word, no dropped
  word. Expected mis-hearings: `Claude → cloud` (p 0.19–0.93), `PhoneBox → Phonebox`, `Wi-Fi` split. Nothing to fix.

## Picture

Every one of the three was built on the same word timing (`ws(i)` / `A.*`) — a new take retimes all three with no
scene edits. Nine scenes each, one full-salmon beat (the name) and one dark beat (the buzz), a new beat every 1–2 s.

Review passes, in order:

1. **Crossfades between scenes** (A, found on the transition board): scenes had transparent gaps, so two beats were
   visible at once at every boundary. Fixed by giving every scene an **opaque paper slab**; moves became rise / whip /
   drop instead of push-with-fade. The same fix applied to B and C after their first renders.
2. **Motion-blur smear** at 1500 px whips (B, C): peak ~360 px/frame because easeOut peaks at 3× the average. Travel
   cut to 820 px (B) / 760 px (C) over 0.42–0.44 s → ~150 px/frame.
3. **A 4×-tiled frame** at C 205 (browser compositor glitch on a full-bleed `perspective(2000px) rotateX`): the page
   lift was rebuilt as a 2D translate+scale. Re-render is clean (frame-check: no TILED in any of the three finals).
4. **A**: salmon beat ended 0.45 s before its scene (paper with a ghost name) → scene window and `salmonW` both end on
   `A.show`. Hook card faded itself out at 0.3 s (`vac` sign error). Headline chip was ink-on-ink on the salmon beat →
   cream text. Widget tiles each stayed "active" forever → one tile owns the frame at a time, others dim. Quota rings'
   labels sat inside the circles; burn-rate headline collided with its chart. Widgets card arrived empty → tiles fill
   from 0.42 s before the beat. CTA rose *behind* the wipe → starts during the wipe.
5. **B**: duplicated section label under the chrome tag (two stacked labels) removed on three beats; checklist rows
   pre-printed at 0.42 so the page reads before its ticks; rows enlarged to fill the content zone.
6. **B, text on text**: the right-hand widget card crossfaded its four arts with a 0.2 s overlap, so at every sub-beat
   two arts printed on top of each other (e.g. "CLAUDE CODE" over "24°"). The swap is now sequential — the outgoing
   art is gone by the incoming word — and the card's file label follows the same moment (it was 0.2 s early, so the
   title said `sessions.tsx` over weather art).
6. **C**: product plate carried an `example data` tag although its facts are real (MIT, 4,472 ★, platforms) → `rev
   0.9.25 · MIT`; chrome pill said "4 of 126" (an exact widget count, against the rule) → "4 of dozens".

## Frame-by-frame checks run

- `check_frames.py` on every master: **0 TILED, 0 BLANK-CARD** for A and B; C has a 2-frame blank card at 16.60–16.63
  (the data-path page arriving before its first row is drawn) — 66 ms, accepted.
- Contact sheet at 4–6 fps for each version, read end to end; full-res stills at every beat's settled frame, every
  transition peak, every word-in that lands on a different line.
- Beat windows verified against the voice: A.desk 2.08, A.name 4.34, A.free 5.72, A.show 7.14, A.cpu 7.66, A.music 8.62,
  A.weather 9.42, A.sessions 10.06, A.buzz 11.58, A.quota 13.70, A.widgets 16.90, A.usb 18.06, A.cloud 19.32,
  A.os 20.12, A.cta 22.04, A.slam 22.26.

## Export

All three: 1080×1920, 30/1, 759 frames, H.264 High, AAC 192k 44.1 kHz stereo, **−14.0 LUFS**, true peak **−1.4 dBFS**
(`export_ig.py`, two-pass loudnorm).

## Sound

SFX: whoosh per move, pop per element, click on the dock, type ticks, riser into the slam, low impact under the
spoken keyword, ding on "link sent", sting after the last word. All keyed to `ws()` / `A.*`.

Music, one track per version (Mixkit, no attribution required, instrumental stems only), each cut so a **beat return
lands on the spoken PHONE at 22.26 s** (measured onset +0 ms after the cutter's 30 ms compensation):

| version | track | BPM | bed level |
|---|---|---|---|
| A | Cat Walk (Arulo, house) | 129.2 | 0.38 |
| B | Kraft Twerk (Arulo, electronica) | 117.5 | 0.46 (track is ~2 dB quieter) |
| C | Golden Storm (Diego Nava, EDM) | 129.2 | 0.40 |

## Not verified — say this to the owner

- **Nobody listened to any of the three mixes.** Levels, ducking and the bed choices were set by measurement, not ear.
- Not watched on a phone, and not run through Instagram's compressor.
- Star count (4,472) is dated 2026-11-21 and only appears as a small mono line on the salmon beat.
- B is the least literal version: the hook line is carried by the giant "OLD ANDROID" plus a word-timed headline, and
  its middle beats are sparser than A and C on purpose (print-poster grammar).
