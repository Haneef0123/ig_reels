# QA — TimesFM reel (v3)

**What it is.** A 39 s, 1080×1920, 30 fps haneefbuilds reel recreating @princiguptai's TimesFM explainer near-verbatim
(reels/_ref_new: 47.3 s, 540×960, 133 words at 2.8 w/s) in our look: paper grid, one salmon name beat, one dark 100B
beat, white UI cards, FUTURE CTA. Voice = owner (VoiceStudio profile 4aacc994, seed 7), 119 script words at 3.2 w/s.

**Two claims changed from the reference** (owner approved 2026-11-23, facts checked in `facts.md`):
- "holiday spikes" → "seasonal spikes": Google's paper shows trend + seasonality; no holiday covariates exist in v1–2.0.
- "inside BigQuery and Google Sheets" → "inside BigQuery, and in Sheets through BigQuery": Sheets forecasting is Connected
  Sheets → BigQuery (needs a GCP project, BQML permissions, billing). On screen: `connected to BigQuery` / `via BQML`.

**Facts on screen** (all from `facts.md`, checked 2026-11-23): 35.6k stars · 3.4k forks · Apache-2.0 **code** (3.0 weights
are non-commercial, not shown) · ICML 2024 · 330M params (v3.0) · **100B** labelled `TimesFM v1 · Google Research` ·
`AI.FORECAST` (never ML.FORECAST) · Sheets qualifier. Chart values, sales/inventory/etc. and the SQL result rows are
tagged `example data`.

## Structure and timing (word-anchored, from words.json)

| Beat | A | t | Picture |
|---|---|---|---|
| hook | — | 0.00 | forecast card, ink history + dashed salmon future |
| name | ws(9) | 2.48 | salmon full-bleed, TimesFM in a selection box |
| repo | ws(15) | 4.76 | GitHub card, 35.6k, tags |
| how it works | ws(19) | 6.18 | three mono steps + `✓ installed` |
| analogy | ws(24) | 7.44 | chatgpt window, tokens, next-word panel (mat 42%) |
| numbers | ws(36) | 11.32 | same window: 1,204 / 1,187 / 1,240 / ? + series |
| chunks | ws(44) | 13.70 | chart splits into 3 chunks, 2 next-chunk blocks |
| proof | ws(60) | 18.34 | dark beat, 100B slam, corpus pills |
| what it knows | ws(69) | 21.26 | trend arrow, weekly bands, seasonal spike |
| use cases | ws(79) | 25.00 | 2×2: sales, inventory, traffic, electricity |
| where it runs | ws(93) | 29.84 | AI.FORECAST card + Sheets card |
| CTA | ws(104) | 33.34 | wipe → FUTURE sticker slam (ws(105) 33.56) |

## Voice
- take_s7.wav: 37.26 s, 123 words heard by small.en with every script word present.
- seeds 21 (34.42 s) and 42 (36.96 s) rejected: s21 is 3.6 w/s (rushed); both merge line breaks more than s7.
- aligned with `align_words.py` (no prompt); `filled`: `real-world` only (Whisper heard it split), times kept from
  neighbours. No words share a start time.
- Composition = last word end 37.02 + hold → 38.72 s (1162 frames).

## Music
- Reused house bed (content_skills Tick Tick Boom instrumental), re-cut by pure splicing at its own 7.3846 s / 16-beat
  loop (130.0 BPM): 4-bar pre-roll, then the bed, break 31.72–33.52, beat return **33.560 s = the spoken "future"**,
  one bar looped, fade to zero at 38.72. No pitch change, no stretch.
- Known risk: the music steps down ~5 dB for ~50 ms at the 7.40 splice (under voiced line 1, ducked to 0.38×), and the
  post-return section is inherently 3–4 dB quieter than the pre-break groove.
- **Nobody has listened to the mix.**

## Passes
1. v1 — first full render. Found: repo card rose through the headline (fixed: rise ends before ws(15)); hook sticker
   covered the card title (removed); use-case grid 40 px off-centre (centred at x 100); the SQL query was empty for 0.8 s
   (typing moved to ws(93)+0.55); Analogy card was empty until ws(24)+2 s (tokens now land as the card arrives; candidate
   rows at ws(29)+0.3).
2. v2 — slowed card entrances and dropped the shutter to 120° after vertical rises smeared dense card text into barcodes
   at 1/2 s. Repo card content now crossfades after it lands.
3. v3 — final: Analogy fill timing above + caption fact qualifiers.

## Export checks (v3)
- `reels/timesfm/reel_timesfm_v3.mp4` — 1080×1920, 30/1, **1162 frames**, 38.80 s, H.264 **High** (L5.0), AAC 44.1 kHz stereo.
- Loudness **−14.0 LUFS**, true peak **−1.2 dBFS** (two-pass loudnorm in `export_ig.py`).
- Master: `remotion/out/timesfm_v3.mp4` (29.6 MB, crf 16).
- Whisper small.en, no prompt, on the export: 127 words heard vs 124 script tokens; only expected diffs:
  `timesfm → times fm` (×2) and `chatgpt → chat gpt`. Every script word present, no phantom words, keyword "future" heard.
- Render command: `cd remotion && npx remotion render src/index_timesfm.tsx Timesfm out/timesfm_v3.mp4 --codec=h264 --crf=16 --concurrency=8 --port=3417`.
  The isolated entry exists because the sibling reel `claude_wifi` in `Root.tsx` was missing scene files at build time and
  broke the shared bundle; Timesfm is still registered in Root.tsx.
- Contact sheet `reels/timesfm/contact_sheet_v3.png` read at every beat: no 3-line headlines, no card/headline
  collisions, footer clear, CTA sticker does not cover the tag row.

## Not verified
- Nobody listened to the final mix (voice/music balance, the 7.40 s music splice, the quieter post-return section).
- Not watched on a phone at arm's length.
- Star/fork counts drift: 35,666 / 3,499 on 2026-11-23 → shown as 35.6k / 3.4k.
- The bed's post-return groove is quieter than the pre-break groove (property of the source bed).
