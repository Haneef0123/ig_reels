# QA — "run Claude Code for free" (FreeLLMAPI) — rebuild v1

**What:** 37.7 s rebuild of `reels/free_llm_api/reel_freellmapi_v1_bed.mp4` on the current haneefbuilds kit (paper grid,
salmon accent, white cards, mono labels, two-tone headline, 16-sample motion blur). Same script and facts; 16 spoken
beats: price $24.89→$0 → agent → brain → swap → **full-salmon** "Free LLM API." → 87 providers → 10B tokens → one
key → the trick → localhost → **the route** → failover → **full-dark** catch/truth → side projects vs client work →
Comment FREE.

**Facts:** carried over from the approved v1 folder at the owner's instruction (`facts.md`); no research or fact-check
pass this time. 87 providers / 1,313 endpoints / 10.1B tokens / 55,731 stars are a 2026-11-21 snapshot.

**Voice:** fresh VoiceStudio take, profile `4aacc994`, speed 1.04, three seeds.
- seed 7 — 36.31 s, every word heard, tight pacing → **picked**
- seed 21 — 34.36 s (5% faster than the approved v1 take; rejected as rushed)
- seed 42 — 36.46 s, all words heard, but a 0.84 s pause after "month" (rejected)

No-prompt Whisper on seed 7: all 126 words in order, "Qwen" → "Quen", "LLM API" low confidence but present; 0.31 s of
tail after "repo.", not clipped. Words aligned with `align_words.py`, then hand-fixed: zero-length `Claude` /
`Claude.` tokens, and the aligner put "The" (of "The catch?") at 29.94 s — Whisper on the take has it at 30.44 s, so
it was moved to 30.44 s (the dark beat starts on the right word).

**Picture — four passes**
1. Style board: the "I don't recommend this" sticker sat on the browser-bar title; the localhost card had a dead lower
   half; the one-key card was empty for ~2 s; the fit cards were still visible under the CTA card.
2. Contact sheet (2 fps): fit cards under the CTA; the one-key key pill only appeared at 19.1 s; the terminal request
   log arrived after the card was already on screen.
3. Transitions: the one-key push (3.2×) bled across the whole 0.7 s "trick" beat; the failover push (3×) washed out
   the dark beat before the darkness landed; the trick's toggle showed "Claude" twice.
4. Fixes: sticker moved clear of the bar; fit cards fade out during the salmon wipe; a dashed "one key" placeholder +
   a mono line fill the one-key card; faster command typing and an earlier request log; the CTA card rises later; the
   one-key and failover pushes now finish before the next scene; the failover card darkens itself so the push becomes
   the dark beat; the toggle labels no longer double.

**Export:** `reel_free_llm_api_v1.mp4` — 1080×1920, 30/1, **1131 frames** (= composition), H.264 High, AAC LC 44.1 kHz
stereo, **−14.0 LUFS**, true peak **−1.4 dBFS**, 23.8 MB. Master: `remotion/out/free_llm_api_v4.mp4`.

**Word check on the exported mix (Whisper small.en, no prompt):** all lines in order, 125 tokens. Only differences:
"LLM API" heard as one token "LLMAPI", "Qwen" → "Quen". No missing or phantom words.

**Not verified**
- Nobody has listened to the mix: voice vs the Mixkit Cat Walk bed, the impact under "FREE", the riser into the CTA,
  the three transition whooshes.
- Not watched end to end on a phone (IG safe areas were checked on stills).
- Numbers drift weekly — re-check the README before posting.

**New tool:** `$SKILL/scripts/word_check.py <mix> --script script.txt` (no-prompt Whisper + diff), which was missing
during the first test reel.
