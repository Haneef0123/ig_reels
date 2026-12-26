# off_grid_pro — QA

Reel: `reels/off_grid_pro/reel_off_grid_pro_v1.mp4` · 1080×1920 · 30 fps · 882 frames · 29.5 s · −14.0 LUFS · TP −1.0 dBFS
Built from `remotion/src/reels/off_grid_pro/` on the shared kit. Script v3 (feature-led, price last), spoken disclosure
line removed by the owner; `● paid partnership · recreated demo` sits in the footer of every frame instead.

## What was checked

| Check | Result |
|---|---|
| frame count / size / fps | 882 frames, 1080×1920, 30 fps, 29.5 s |
| loudness (ebur128 on the export) | −14.0 LUFS integrated, true peak −1.0 dBFS |
| voice word check (faster-whisper small.en, no prompt) on the **exported mix** | 86/86 script words heard; only "39.99" comes back as "39 .99" (the spoken form, expected). Low confidence: `39` 0.35, `and` 0.45, `pro.` 0.51 — all present and in the right place |
| contact sheet at 2 fps, every beat + every transition looked at | `contact_sheet_v2.png` |
| numbers on screen vs `facts.md` | $119 / $39.99 / $30 / 5 devices / 5,000 seats — all sourced 2026-12-07 |

## Voice takes (VoiceStudio, profile 4aacc994, speed 1.05)

| seed | length | verdict |
|---|---|---|
| 7 | 27.59 s | **chosen** — no false start, "off grid" read as one unit, last word 27.48 s |
| 21 | 24.40 s | rejected — opens on a hallucinated "But" (p 0.50) before the first word |
| 42 | 25.44 s | rejected — "off grid." lands as its own sentence (0.24 s break before "AI") |

Aligner: `align_words.py` → 86 words. `39.99` was filled between neighbours (heard as "39 .99"), so its entry was moved
to 18.62–19.54, where the number is actually spoken.

## Fixes made after looking at stills (three passes)

1. **headline overflow** — "Your AI can remember your work" wrapped to 3 lines at 98 px and ran into the
   `HANEEFBUILDS.AI` header. `blockSize()` in `kit.tsx` now estimates the wrap (0.58 em per glyph, 920 px) and steps the
   size down until the phrase holds inside the 240 px box. This is a kit change — it can only shrink type that would
   have overflowed, and it left the off_grid reel's blocks alone.
2. **cover frame** — frame 0 is the cover, so the phone's four memory rows are on screen from the first frame (they used
   to fade in on "remember"). The four ✓ now tick on "remember", one per 0.22 s.
3. **price card was an empty white shell** for ~2 s before $39.99 landed — the card now unrolls downward as the sale
   number slams in, and its height is the content's height.
4. **sync → price** — the salmon diagonal wipe was hiding the sync card while the price card rode over it (both cards are
   the same footprint, so the overlap read as a double exposure). Wipe removed; the sync card now flies up 760 px while
   the price card pushes up from below, i.e. one stack scroll.
5. **name → memory** — the salmon panel faded out (a crossfade). It now only collapses to 0.34 and is covered by the
   memory card, as in the house reel.
6. **code footnote** — "applied by the link · check your country price first" now lands with the code pill, not into an
   empty salmon frame.

## Known / unverified

- **Nobody has listened to the mix.** Voice + music + SFX balance was not heard by a human (I can't listen). The
  levels are the house defaults (bed 0.40, ducked 0.38× under speech); the one thing to check by ear is whether the
  $30 impact and the comment-card whoosh bury "my code is thirty".
- Frame 0: for the first ~0.4 s the phone's window still overlaps the footer while it climbs into place (same as the
  approved off_grid reel). The disclosure stays legible because the chrome is drawn on top, but it is grey on the dark
  phone for those frames.
- The salmon name panel is visible above and below the memory card for ~0.25 s while it collapses behind it. Reads as
  the frame shrinking behind the card; not fixed.
- `$39.99` and the $20-in-82-countries price are today's site state (2026-12-07). Re-check both on posting day.
- Positively no "cheapest"/"best price" claim on screen or in the caption: the code can sit above a country's local
  price, and the code frame says so in small type.
