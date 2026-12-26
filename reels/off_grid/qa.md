# off_grid — QA

**What it is.** A 25.6 s, 1080×1920, 30 fps reel rebuilt from the reference video: the on-device AI story
(uncensored models, no internet, free, open source on GitHub) in the haneefbuilds look, with the **real** product —
Off Grid AI, repo `off-grid-ai/OGAM` — instead of the reference's "Private LLM" label and its fabricated GitHub page.

## Voice

- VoiceStudio, owner's profile `4aacc994`, speed 1.05. Three seeds; **seed 7** shipped: 23.95 s, 89/89 words heard by
  `small.en` with no prompt, `filled: none`. Seed 21 (23.5 s) was clean but flatter; seed 42 (21.4 s, 4.1 w/s) too rushed.
- Rate 3.72 words/s — between our usual ~3.0 and the reference's 4.31. `words.json` installed at
  `remotion/src/reels/off_grid/words.json`; every picture and sound event keys to it.
- Nothing was sped up, trimmed or spliced.

## Picture — the nine beats and their exits

| Time | Line | Scene | Exit |
|---|---|---|---|
| 0–2.4 | You can now run uncensored AI on your phone | iPhone on paper, roast chat typing, **NO INTERNET** sticker slams on "uncensored", 1 app / 0 servers / 12 GB card | whip left |
| 2.1–4.8 | No internet, no account, and it's free | privacy card, four rows landing one per word | push into the name |
| 4.8–6.4 | It's called Off Grid AI | **full salmon**: chip mark, empty selection box opens, name smears in | frame collapses into the repo card |
| 6.1–8.6 | the whole thing is open source on GitHub | GitHub card, stars counting to 3,451, language bar draws | collapses into the phone |
| 8.2–12.8 | It checks what your phone can run / then sets it all up | phone: finding model choices, 4 rows ✓, best fit, progress to 64 % | fly-up |
| 12.4–16.6 | Download any model you want / unrestricted, whatever | models browser, "uncensored" typed, abliterated row snaps to the top | push into the phone |
| 16.4–19.0 | Then chat with it / with the internet completely off | **dark beat**: airplane-mode chat, reply types, **OFFLINE** stamp on "completely" | salmon wipe |
| 18.5–21.7 | It even generates AI images on your phone | Image Studio, prompt typed, render sweeps left→right | salmon wipe |
| 21.3–25.6 | So comment PHONE and I'll send you the repo | PHONE sticker + comments card, link sent ✓ | 1.9 s hold, push-in |

No hard cuts and no plain crossfades: each scene leaves in the move the next one arrives with.

## Fixes made across the render passes

1. **Chrome painted over the stage** in the style frames (background layer drew last) — split into `bgOnly` + `uiChrome`.
2. **`A.then` pointed at the wrong "then"** (word 42, "then sets…", not word 50, "Then download…") — the setup beat was
   cut short by 1.6 s. Renamed to `A.thenUp` / `A.thenDownload`; `S.models` is now 12.82.
3. **The phone slab was content-box**, so every crop sliced 32 px off the right bezel — fixed with `boxSizing`, plus a
   rotation-aware pad on the crop window (a 2° tilt of a 1160 px slab overhangs by 40 px each side).
4. **The salmon beat was near-empty for 0.4 s** (only the chip mark) — the empty selection box now opens with the panel.
5. **The models card lit its first row permanently** — the "whatever" sweep was active at t = 0 (`swRow` 0 matched row 0);
   gated on `t >= A.whatever`.
6. **The abliterated row was already at the top**, so "unrestricted" had nothing to show — reordered so it climbs one slot
   on the word, with the highlight, the uncensored tag and a green ring.
7. **The dark beat was invisible**: the wipe started at 18.48 and covered the OFFLINE slam at 18.80. The stamp now lands
   on "completely" (18.10, 0.56 s of air) and the wipe runs 18.54 → 18.90.
8. **The dark layer was translucent** over paper (read as grey) and, after a fix, **never turned off** — the second half sat
   on black. Now a full-frame 0.2 s dip driven by `darkW`, which also fades it back out under the wipe.
9. **The cover (frame 0) had an empty reply bubble** — it shows the thinking dots until "uncensored".
10. **The models card rose while empty** and the previous phone smeared into barcodes — entrance moved to 12.86 with a
    shorter 250 px rise.
11. **The end card peeked up while the images beat was still on screen**, then the frame went blank under the wipe — the
    card now rises at `S.cta − 0.56`, under the sweep.
12. **The image window was a blank white slab for ~1 s** — added a RENDERING state with a progress track, a warm canvas and
    a feathered reveal with a salmon render head.

## Checks run on the exported file

| Check | Result |
|---|---|
| Resolution / rate / frames | 1080×1920, 30/1, **766 frames** (= composition), 25.60 s |
| Codec | H.264 **High**, AAC LC 44.1 kHz **stereo** |
| Loudness | **−14.0 LUFS** integrated (ebur128) |
| True peak | **−1.5 dBFS** |
| Whisper, no prompt, on the export | **89/89 words, 0 diffs** against `script.txt` |
| Low-confidence words | "off" (0.40) and "and" (0.47) — the brand "Off Grid" is read with a small gap; not a defect |
| Frame scan (every frame, luma/detail/motion) | no blank or flat frames; the only frame-to-frame jumps > 40 are at 559–560, the salmon wipe (the kit's own transition) |
| Contact sheet | `contact_sheet_v1.png`, 2 fps, reviewed frame by frame |

## Not verified

- **Nobody has listened to the mix.** The bed is ducked 0.38× under speech by `ReelAudio`; the Kraft Twerk break sits under
  "So comment PHONE" and its beat return lands at 22.30 s, three frames after the spoken keyword at 22.20 s (measured on
  the stem; in the mix it is under the word). That is the one thing to listen for.
- Not watched on a phone. Instagram covers the top ~150 and bottom ~250 px; nothing important sits there, but the 22 px
  footer line is small at arm's length.
- Stars (3,451), forks (346) and the version (v0.0.125) drift — they were true on 2026-11-22.
- The UI numbers (2.0 / 2.5 GB, 64 %, "18.4 s", the roast reply) are illustrative and carry the `example data` note in
  `facts.md`; the model names and licences are real.
