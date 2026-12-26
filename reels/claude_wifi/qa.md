# QA — claude_wifi (v9, final)

**File:** `reels/claude_wifi/reel_claude_wifi_v9.mp4`
**Master:** `remotion/out/claude_wifi_final.mp4`
**Composition:** `ClaudeWifi` · 1080×1920 · 30 fps · 1680 frames · 56.1 s
**Loudness:** −14.0 LUFS · true peak −1.1 dBFS · H.264 High · AAC 192k 44.1 kHz stereo
**Voice:** VoiceStudio profile `4aacc994`, seed 7, 53.71 s, 172/172 words (seeds 21/42 rejected)
**Music:** Kraft Twerk (Arulo, 117.5 BPM), bar-aligned cut, music break under “just comment Wi-Fi”, beat return on the WIFI slam at 51.84 s, 0.42 with speech ducking

## Checks run
| Check | Result |
|---|---|
| Frame count / duration | 1680 frames, 56.00 s video, 56.1 s container |
| Resolution / fps / codec | 1080×1920, 30/1, H.264 High, yuv420p |
| Integrated loudness | −14.0 LUFS (target −14 ± 0.5) |
| True peak | −1.1 dBFS (≤ −1) |
| Whisper `small.en`, no prompt, on the **exported** file | 172/172 words heard in order; only “Claude” → “Clod” (known Whisper behaviour, same on every reel) |
| Keyword | “Wi-Fi” heard at the end (comment Wi-Fi) |
| Frame-by-frame metrics (`qa/run_v1`, `run_v3`) | no black frames, no frozen scene > 3 frames, no cuts except the two designed pushes |
| A/V sync | every picture and SFX cue keyed to a word index; the music return lands on the slam frame |
| Marks vs headline blocks | 0 straddles across 35 blocks |
| Palette | one salmon accent; green only for ✓/done; dark beat `#221D19 → #120F0D` |

## Review passes (what changed)
1. **v1 → v2**: scenes overlapped up to 3.2 s (router entered during the prompt) — all windows re-keyed to their own anchor and exits moved 0.05–0.1 s before the next anchor. Router card dead space fixed; speed-test cards moved down and filled; channel bars appear on entry; duplicate “2 blocked” chip removed; approval press moved to 0.95 s so the dialog reads; prompts/headlines split where a chip forced a 3rd line.
2. **v2 → v3**: “recreated UI” example-data tags added (channel, devices, per-app %, 42 checks); 9→94 removed from the 2× beat (it contradicted “doubled”); 23/23 and “approved · all 23” unified; “Mbps” units added; DM words inked.
3. **v3 → v4**: the dark beat was a translucent wash over the Fixes card, producing olive/maroon mud — it now paints its own opaque night, and the 2×/constellation fade out before the lights-on.
4. **v4 → v5**: the remaining blob was `CameraMotionBlur` compositing the full-screen dark layer — motion blur now wraps the scenes only, with the dark beat, chrome and headline above it. Two house salmon `Wipe`s added (salmon→paper at “Here's how it works”, dark→paper at “Show me every device”). Chrome pills synced to card state (`searching→found`, `picking→2 blocked`, `link ready→link sent`). IP/axis type raised to the 22 px floor. “using my Wi-Fi for free” stamp moved off the row text. Constellation enters on “doubled” so the dark frame is never half empty.

## Known / accepted
- Owner decision 2026-11-23: reference wording verbatim, including “Claude can now fix your slow Wi-Fi”, “for absolutely free” and the `$0` sticker; **no extra qualifier tags** beyond `● recreated demo`. `facts.md` records that no such Anthropic feature exists and that Claude Code is paid-only.
- Numbers 23, 9/94 Mbps, 2 devices, 42 checks and the per-app percentages are recreated UI values; the 23/9/94 cards carry `my run · example data`, other cards carry `example data` / `recreated`.
- Nobody has **listened** to the mix; nobody has watched it on a phone. The music bed was cut mathematically (break/return verified against the slam), not by ear.
- The 2× beat no longer shows a before/after bar: a doubling cannot be shown with 9→94.

## Artefacts
- `contact_sheet_v9.png` — 2 fps overview
- `style_frames/board.png` — 16-frame style board (approval gate)
- `qa/run_v1/`, `qa/run_v3/` — per-frame metrics + strips + reports
- `ref/` — reference stills and sheet
