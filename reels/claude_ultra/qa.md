# QA — claude_ultra (v1)

**What this reel is.** The reference reel's script, verbatim, in the haneefbuilds house look — no avatar, no orange paper:
the paper grid, one salmon accent, white UI cards, a camera that never stops. 1080×1920, 30 fps, 693 frames, 23.08 s.
Keyword FREE, link claude.com/open-source-max.

**Source.** Reference: owner-supplied `2ba0157d…mp4` (720×1280, 24.5 s, talking-head + floating Claude UI). Voice:
VoiceStudio, owner's profile 4aacc994, seed 7 at speed 1.04 — 20.9 s, 69/69 words heard by small.en. Seeds 21 and 42 were
rejected (21 misread the opening as "And the third is giving away"; 42 rushed the read).

**Facts (re-checked 2026-11-22, sources in facts.md).** Six months of Claude Ultra ($200/mo, $1,200 list) is real and
live: *Claude for Open Source*, approved applicants only, 10,000 recipients, rolling review, apply at
claude.com/contact-sales/claude-for-oss. Usage is **10× Pro per week** — the widely repeated "20×" is the old Max-20x
five-hour figure and is not used anywhere on screen.

## Picture — the six beats and their hand-offs

| t | beat | exit move |
|---|---|---|
| 0–3.9 | Offer card: $200/mo struck → $0, six-month strip, $1,200 value, "approved applicants only" | push into the $0 |
| 3.9–6.8 | **full salmon**: giant $0 in a selection box; "nobody's talking" sticker | salmon frame swells out, plan card lands |
| 6.8–10.0 | Plan card Free / Pro / Max / Ultra (Ultra lit, "top plan", 10× pro weekly) | matched-speed fly-up into the same card box |
| 10.0–14.1 | Usage card: 10× Pro weekly, bars 1× / 5× / 10×, messages/coding pills, limit meter stops short | push into 10×, lights out |
| 14.2–15.3 | **full dark**: APPLY. slams + "10,000 recipients · rolling review" | salmon diagonal wipe |
| 15.1–23.1 | CTA: FREE sticker slam, comments card, link sent, @haneefbuilds.ai Follow chip | push-in hold |

## Passes

**v1 → v2** (2 fps sheet + stills): an empty dashed placeholder sat where the $0 lands for the first 3.4 s → the chip is
live from frame 0; the $0's four selection corners floated with no outline → a real 3 px box tight to the digits;
Plan → Usage ghosted both cards → a hard fly-up; the Usage card left 550 px of empty paper → 960×825 with the limit row;
the end card rose over the dark APPLY and the wipe then uncovered the dark → CTA/wrap order and timing redone.

**v2 → v4** (frame metrics + dense strips): the wipe's paper slab hit full coverage in two frames and left ~0.2 s of
blank paper (04_motion §5's exact failure) → slower sweep, card already rising when the paper lands; the "and somehow
nobody's talking about it" headline ran to three lines and off the right edge (the kit's block sizing assumes two) →
three punch blocks, as the reference does.

**v4 → v6/v7** (three independent frame-by-frame QA passes, one per third of the reel): the plan card rose as an empty
slab over a dying $0 and half a sticker → faster salmon exit + opaque paper backdrop + rows arriving with the card; the
$0's mark was a salmon chip on salmon (1.02:1) → box; the frame-0 cover had no headline (the thumbnail!) → the kit now
sets block 1 sharp at frame 0; the lights-out was a muddy crossfade → screen dies, then the page; the "10× the usage"
sticker collided with the Ultra row and smeared across the headline on the fly-up → repositioned under the row.

**v7 → final** (a fourth pass re-measured every frame of the three joins): the plan card's salmon Ultra row striped
across the headline during the fly-up (17–37 % of the headline zone went salmon for 3 frames) → the exit layer is now
clipped at the tag row, so the card slides *under* the headline; the lights-out still held a mid-grey slab for 6 frames
→ screen dies in 2–3 frames and the page commits with it; the "link ready" pill sat 1 px off the FREE sticker
→ the end card sits 16 px lower.

## Numbers

| check | result |
|---|---|
| frames / duration | 693 / 23.08 s (master 23.10 with audio tail) |
| size / codec | 1080×1920, H.264 High, 30 fps; AAC 44.1 kHz stereo |
| loudness | −14.0 LUFS, true peak −1.5 dBFS (two-pass loudnorm) |
| word check | 74/74 tokens, in order, on the exported file, Whisper small.en with NO prompt; zero divergences from script.txt |
| frame metrics | 693 frames measured; 5 flags, all expected: the wipe's full-coverage frame, the lights-out hold, the final frame |

## Known, accepted

- The cover (frame 0) carries a salmon **FREE / 6 months** badge pinned on the offer card, always on screen from frame 0 — it is not tied to a spoken word.
- The end card's FREE slab still overshoots the frame edge for ~2 frames on its slam (the kit starts it at 1.8×), and
  the dark beat's warm gradient bands slightly in the 4:2:0 export. Both are in the shared components.
- The salmon wipe is a 0.40 s sweep of a 170 px band across 4400 px — ~110 px/frame, so the band reads as a flash more
  than a band for one or two frames. That is the kit's `Wipe` at house speed (Content Skills used 0.36 s).
- The chrome row switches under motion blur, so the outgoing pill/footer double-exposes for exactly one frame at 15.16.
  It is inside the wipe and 1/30 s long.
- The comments card is "Comments + input" only for ~0.2 s before the keyword is typed and the @you row posts — the
  kit's CTA recipe, unchanged.
- The second commenter's "RJ" avatar is the kit's faded style (#F6DCCD at 60 %) and reads low-contrast on white.
- **Kit change:** `theme/kit.tsx` `Headline` now starts block 1 at frame −1 and sets its words sharp, so frame 0 is a
  usable cover. This affects any reel re-rendered from now on (their first frame shows the first headline phrase).
  Nothing else in the kit was touched.

## Not verified

- **Nobody listened to this mix.** The bed is the phonebox "Kraft Twerk" cut at 0.42 with the house ducking; the keyword
  impact is deliberately low (0.28) so the spoken "free" stays audible — judge that by ear.
- **Not watched on a phone.** Type sizes pass at 1080; the mono lines on the plan card (22 px) are the tightest.
- **"Somehow nobody's talking about it" is not true.** It is the reference's line, kept because the owner chose the
  script verbatim. The program has been covered since March 2026 (820K+ views on the July post). Nothing on screen
  presents it as a statistic and the caption does not repeat it — but the voice says it.
- Counts drift: 10,000 recipients and the plan prices were correct on 2026-11-22.
