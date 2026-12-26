# Worked example — Content Skills (approved 2026-11-21)

Code: `remotion/src/reels/content_skills/` (composition `ContentSkills`). Style frames: `content_skills_style_frames.png`.
The original project files (voice takes, research, QA) live in `~/Documents/Video_production/reels/content_skills_hb/`.

## The brief
Re-make an earlier Content Skills reel (same script and voice) so it "pops like the McDonald's reel" — keeping only
the haneefbuilds palette/theme, built the Remotion way. The owner reviewed 3 looks (Ootto Pop, Editorial, After
Dark), then their house reels as the palette reference, then approved 8 style frames in this theme before the build.

## Decisions
- Script verbatim from the earlier reel, except "54 AI specialists" → **"50+"** (the repo had 55 skills; 50+ stays
  true). Owner's choice when asked once.
- Voice: the owner's approved VoiceStudio take; only line 3 re-taken (seed 21 of 7/21/42) and spliced into the take's
  own silence gaps with a 40 ms fade — take length unchanged, so all word times and the music hit stayed put.
- Music: the owner-supplied *Tick Tick Boom* bed (instrumental stem), beat return on "AGENCY" at 26.2 s, ducked 0.38×.
- 19 headline phrases (≤ 45 chars) over 13 spoken beats; 11 scenes.

## Beat → scene → exit move
| Time | Line | Scene | Exit |
|---|---|---|---|
| 0–3.4 | Someone just built a complete Instagram agency / and made it free | GitHub repo card: stars 498→520, sparkline, `MIT · free` stamp | push into the title, salmon chip grows to full frame |
| 3.4–5.1 | It's called Content Skills | **full salmon**: giant name smears in, selection box, `/plugin install` pill | frame collapses into the grid's first tile |
| 5.1–8.3 | 50+ AI specialists / open source on GitHub | counter 0→50 + "+", 54 tiles fill, `MIT · open source` stamp, `on GitHub` pill | tiles collapse into the `you` node |
| 8.3–11.9 | You get a whole team / a strategist who finds what's blowing up | node, connectors to 5 role pills, Strategist lights, card rises with chart + `#yourniche` | whip-pan left |
| 11.9–14.1 | a hook writer, a scripter, an editor | 3 browser cards, camera pans card to card on each word | fly-up |
| 14.1–16.5 | even a comment manager who DMs your leads | comments card, salmon "Comment manager" sticker, `DM sent ✓` ×3, `3 leads logged ✓` | rise |
| 16.5–19.0 | Each one with its own job and its own method | `skills/` window: 5 rows, job tags light, `method ✓`, "+45 more" | window morphs into Claude |
| 19.0–20.3 | It plugs straight into Claude | Claude window, command typed, `✓ installed` | tilt down |
| 20.3–23.3 | and with Ootto it posts to your Instagram for you | connector → `Ootto` node + `paid add-on` → phone, cursor presses Post → `posted ✓` | push into the phone, lights out |
| 23.3–26.0 | You just became the boss of an Instagram agency | **full dark**: `you` avatar, "Boss." slam + salmon stop, eyebrow types, `50+ specialists report to you` | salmon diagonal wipe |
| 26.0–29.7 | Comment AGENCY and I'll send you the link | keyword typed, AGENCY sticker slams on the beat, `@you now`, `link sent ✓`, one more commenter | — (1.7 s hold, push-in) |

## Review passes
1. Desk cards overlapped (700 px apart for 800 px cards) → 860. Claude beat left the lower half empty → window
   moves to mid-zone for that beat. ~0.3 s blank paper after the wipe → end card enters during the wipe.
   Credit collided with the footer → merged into the footer.
2. Whisper heard a phantom "a" before "50 plus" → the spliced line's 8 ms fade-in became 40 ms.

## Final numbers
891 frames (29.7 s), −14.0 LUFS, true peak −1.3 dBFS, all 94 words heard in order. Not verified: nobody listened to
the mix; not watched on a phone; stars/forks (520/81) dated 2026-11-20.
