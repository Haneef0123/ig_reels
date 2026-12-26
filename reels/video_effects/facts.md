# Facts — "Twelve video effects Claude can create"

Checked 2026-11-21. Every claim on screen or in the voice, with where it comes from.

| Claim | Status | Source |
|---|---|---|
| Claude can write code that renders video | true — Claude Code writes HTML/React; Remotion renders it to MP4 | Remotion docs (remotion.dev), Anthropic docs, 2026-11-21 |
| **12** effects | this reel shows 12, all built in code in this workspace | `remotion/src/reels/video_effects/Reel.tsx` |
| Every one of them is just code | true for this reel: every demo is React/CSS/SVG on the house theme, no footage, no stock | same file |
| Each demo is a real, working effect | true — each is animated, not a still of someone else's work | same file |
| Chart value **1.2M** | **illustrative** — carries the `example data` tag on screen | — |

## Notes

- The reference reel (a creator demoing 17 effects over a talking-head clip) is someone else's work. This is a
  recreation of the *format* in this workspace's own theme, and the footer says `● recreated demo · not affiliated with
  Anthropic`. Nothing was traced or reused from it: the demos here are drawn from scratch.
- "Twelve video effects Claude can create" is framing, not a statistic. No counts, prices or benchmarks are claimed.
- Claude is a product of Anthropic; this reel is not affiliated with or endorsed by them.
