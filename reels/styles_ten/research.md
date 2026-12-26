# Research — "one rocket, ten art styles"

Date: 2026-11-22. Owner supplied a 32 s reference (`@ai.nxtlvl`), 720×1280, 30 fps.

## What the reference actually does
Beat map from 1 fps / 4 fps / 12 fps contact sheets and a Whisper pass (44 words in 30.2 s = 1.46 words/s):

| time | beat |
|---|---|
| 0.0–1.5 | headline `Claude can animate anything.` with `animate` in a salmon italic box; black mono chip `10 CLAUDE ANIMATION STYLES`; `@handle` |
| 1.8–3.1 | `One rocket, 10 styles.` + style counter `01/10` |
| 3.9–20.3 | ten style beats, one word each: Blueprint → Paper cut-out → Neon → Isometric → Watercolor → ASCII code → Stained glass → Glass → Notebook doodle → Sticker |
| 20.3–23.7 | ten-thumbnail grid + `</> CODED BY CLAUDE` |
| 24.1–26.4 | comment/DM mockup: `Comment CLAUDE`, "Your 10 animation prompts" list |
| 26.4–30 | Instagram profile / highlight `prompts` screen |
| 30.0–32 | `Thanks for watching!` |

No hard cuts (`scdet` found 0): every change is a motion transition — the card flips, slides or morphs while the art itself
animates inside it. Chrome is constant: mono chips, salmon label pill under the card, `01/10` counter, `Made with Claude`.

## What we kept, what we changed (owner decisions, 2026-11-22)
- Kept: the one-subject/ten-styles idea, ten 1.7 s beats, a counter, the ten-up grid reveal, the "comment KEYWORD → prompts" offer.
- Changed: our chrome (HANEEFBUILDS.AI header, mono tag + status pill, `● recreated demo` footer), our voice (VoiceStudio, owner's profile), our keyword (`STYLES`), our end card (house `KeywordCta`).
- Owner chose **full colour per style** (each style keeps its palette) instead of strict paper/ink/salmon, and **no on-screen credit** to the reference author.
- All ten illustrations are redrawn from scratch as SVG components — no reference frames, prompts or audio were reused.

## Why this format works
The proof is the product: ten visibly different renders of the same object in under 20 s. There is nothing to explain, so the
script stays at ~47 words and the picture carries the argument. The only claim that needs backing is the last one ("every
frame is code"), which is verified by the repo itself.
