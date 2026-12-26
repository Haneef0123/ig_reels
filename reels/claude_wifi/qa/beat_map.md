# Beat map — claude_wifi (for QA)

17 reference beats → 15 scenes, 31 headline blocks, ~56 s. Times are word-keyed (`ws(i)`), so they move with the take;
this file lists the *order* and what must be visible at each beat.

| # | Scene file | Window | Spoken line | Hero on screen | Exit move → |
|---|---|---|---|---|---|
| 1 | `Hook.tsx` | 0 → ten | Claude can now fix your slow Wi-Fi | gauge at **9 Mbps**, `slow` tag, 3 app rows | card scales ×2.4 into the poster |
| 2 | `TenX.tsx` | ten → how | and make it 10 times faster / for absolutely free | **full salmon**: white poster, `10×`, `$0` stamp, 9→94 bar | poster collapses into the 3 steps |
| 3 | `How.tsx` | how → app | Here's how it works | 3 step cards + arrows | strip pushes into the desktop window |
| 4 | `Desktop.tsx` | app → say | Open the Claude desktop app, switch to code | window, sidebar, **Code** tab clicked | push into the composer |
| 5 | `Prompt.tsx` | say → find | connect to my router and find everything slowing my Wi-Fi down | prompt card types, send turns ✓ | prompt flies up, router rises |
| 6 | `FindRouter.tsx` | find → password | Claude finds your router on its own | router + scan arc + `192.168.1.1 found` | slide left, login enters right |
| 7 | `Password.tsx` | password → detective | you just type the admin password | field dots typing, Connect pressed | card scales up, magnifier sweeps in |
| 8 | `Detective.tsx` | detective → speed | Then it goes full detective | audit card, scanner row, magnifier | magnifier zooms into the dial |
| 9 | `SpeedTest.tsx` | speed → neighbor | It runs a speed test, catches every app secretly eating your internet | dial 94 + 5 app rows filling | whip-pan left |
| 10 | `Channel.tsx` | neighbor → fixes | neighbour's Wi-Fi crowding the same channel | 11-channel chart, switch to 6 | bars collapse into the ring |
| 11 | `Fixes.tsx` | fixes → boom | Mine found 23 fixes / asked before touching / fixed every one | 23 ring → approval dialog → green 23/23 + 5 ticks | push into the dark 2× |
| 12 | `TwoX.tsx` | boom → devices | and boom, speed literally doubled / But the craziest part? | **dark beat**: `2×` + 9→94 + device constellation | everything flies up |
| 13 | `DevicePrompt.tsx` | devices → two | show me every device … flag anything I don't recognize | second prompt types | flies up, list rises |
| 14 | `Devices.tsx` | two → guide | two devices weren't mine / using my Wi-Fi for free / picked the ones I knew, blocked the rest | 6 rows, 2 unknown → stamp → blocked | card slides out under the wipe |
| 15 | CTA (`Reel.tsx`) | guide → end | comment Wi-Fi, DM the guide | salmon keyword sticker WIFI + comments card | 2.4 s hold, push-in |

## Must-check moments
- 0.0 s: frame 0 is a readable cover (headline + gauge card, nothing mid-animation).
- ten ± 0.3: salmon arrives exactly with `10 times faster`, poster lands, `$0` sticker pops on `free`.
- how: the 3-step strip is on screen < 1.6 s — legible at a glance.
- say → find: caret typing visible for the full prompt; send button turns ✓ before the card leaves.
- password: `you type it` message readable; Connect press coincides with `type`.
- fixes: 0→23 counter lands on `23`; approval dialog only after `asked`; all-green state before the dark push.
- boom: dark frame has cream 2×, salmon full stop; nothing else competes with it.
- two: two `unknown` rows in salmon; stamp on `for free`.
- blocked: `2 blocked` chip + strikethrough rows; green ticks on the known four.
- CTA: WIFI sticker slam on the spoken keyword; `link sent ✓` only after DM.
