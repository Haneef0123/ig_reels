# phonebox — three storyboards, one script, one voice

Owner's reference: a PhoneBox reel (29 s, 720×1280, **no audio track**). Script is the reference's, verbatim; the
picture is ours (haneefbuilds house look). Three *different* picture versions share one voice take and one word timing.
Each version gets its own music bed.

## The script (77 words, 12 sentences) — `reels/phonebox/script.txt`

```
Don't throw away your old Android phone.
Turn it into a desk panel for your computer.
It's called Phone Box.
Free, and open source.
It shows your CPU, your music, your weather, and your Claude Code sessions.
When Claude needs you, the phone buzzes.
It even tracks your Claude limits, with a burn rate forecast.
Dozens of widgets.
USB or Wi-Fi.
No cloud.
Works on Windows, Mac, and Linux.
Comment PHONE, and I'll send you the link.
```

Word indices live in `remotion/src/reels/phonebox/script.tsx` (file header). Everything keys off
`ws(i)` / `A.<anchor>` — **never** a hard-coded second, never `Math.random`, no state. The reel is a pure function of `t`.

## Shared timing (`script.tsx`)

| anchor | word | meaning |
|---|---|---|
| `A.hook` | 0 | "Don't" |
| `A.desk` | 7 | "Turn" → the second-life beat |
| `A.name` | 16 | "It's" → **full-salmon beat**, product name |
| `A.free` | 20 | "Free," |
| `A.show` | 24 | "It shows" → widgets |
| `A.cpu` 27 · `A.music` 29 · `A.weather` 31 · `A.sessions` 33 | | four widget sub-beats inside one scene |
| `A.buzz` | 37 | "When" → **the one dark beat** |
| `A.quota` | 44 | "It even" → limits + burn-rate forecast |
| `A.widgets` 55 · `A.usb` 58 · `A.cloud` 61 | | one scene, three headline blocks |
| `A.os` | 63 | "Works" → platforms |
| `A.cta` | 69 → `A.slam` 70 "PHONE" → `A.send` 73 | the keyword CTA |

`B = [hook, desk, name, show, buzz, quota, widgets, os, cta, end]` — the `B` array in script.tsx.

## Non-negotiables (same in all three versions)

- House look only: paper `#E9E7E3` + 64 px grid, salmon `#F4A884` as the **only** accent, ink `#1A1A1E`, white cards
  with `SHADOW`, Plus Jakarta Sans + Geist Mono, `HANEEFBUILDS.AI` header, mono scene tag + status pill, footer
  `● recreated demo` (end beat: `● recreated demo · not affiliated with PhoneBox`). Green **only** for ✓ / done.
- Use the kit: `Stage` (paper + grid + glow + grain + camera), `Chrome`, `Wipe`, `Headline` or a local `Title`
  (video_effects uses a local one so two blocks never superimpose), `KeywordCta` or a local CTA, `ReelAudio`.
- One full-salmon beat (`A.name` → `A.free`), one dark beat (`A.buzz` → `A.quota`), paper for everything else.
  `salmonW(t)` and `darkW(t)` are already wired in `script.tsx` — pass them to `Chrome` and the headline.
- A new beat every 1–2 s; the camera never settles; every scene **exits with a move that becomes the next scene**
  (no hard cuts, no plain crossfades). Peak motion under ~120 px/frame; full-screen moves ≥ 0.34 s.
- `<CameraMotionBlur shutterAngle={180} samples={16}>` around the picture only; audio outside.
- Text lives inside y 190–1680; cards may bleed during moves but settle inside x 40–1040.
- Headline: ≤ 2 lines, ≤ ~45 chars per block; `HB` in script.tsx defines the blocks.

## Facts allowed on screen (verified 2026-11-21, `facts.md`)

PhoneBox by Ersin Koç · github.com/ersinkoc/phonebox · **MIT, free** · **4,472 ★** · Windows / macOS / Linux agent +
Android 5+ phone · USB or paired Wi-Fi · no account, no PhoneBox cloud · widgets: Home template, AI quotas, AI sessions,
Now Playing, Metric tile, Process list, Control Deck, Smart Stack, Rules · **"dozens of widgets"** — never an exact
widget count. It is **not** a second-screen/mirroring tool. Anthropic is not involved: end footer says not affiliated
with PhoneBox.

---

# Version A — "DESK" (product demo)

The reference's information design, rebuilt in our look: the physical object on a desk, then the UI. Closest to a
product film. Most literal and the safest for a cold viewer.

| beat | headline | picture | exit |
|---|---|---|---|
| hook | Don't throw away your old Android phone. | A white card with an old Android phone (thick bezel, cracked corner, `battery 12%` chip) lying on a paper desk next to a waste bin drawn in mono line work. Small mono annotation `2016 · still works`. | the camera pushes into the phone screen → salmon |
| desk | Turn it into a desk panel for your computer. | A desk card: monitor (rounded dark screen) with the phone docked beside it on a stand, a salmon USB-C cable drawing from phone to monitor; `21:17` + `desk panel` on the monitor. | monitor card flies up |
| name (SALMON) | It's called PhoneBox. | Giant `PhoneBox` in a selection box on full salmon, a 2×2 app-icon grid behind it, chip `MIT · free · open source`, a small "phone + box" mark. | the frame collapses into one widget tile |
| show (paper) | It shows your CPU, / your music, / your weather, / and your Claude Code sessions. | One widget grid card (2×2 or 3×2) on the desk monitor: CPU sparkline, Now Playing, Weather 24°, Claude sessions list. Each tile lifts + lights on its spoken word and the camera drifts across it. | whip left |
| buzz (DARK) | When Claude needs you, / the phone buzzes. | Dark: the phone alone, a Claude Code notification card, expanding buzz rings, the phone shaking 2 px; `waiting` mono state. | push into the screen → paper |
| quota | It even tracks your Claude limits, / with a burn rate forecast. | Quota card: three rings 32% / 42% / 5% (session · weekly · codex) + burn-rate line chart with a dashed projection and `full in 1d 5h`; `example data` tag. | rings collapse → grid |
| widgets / usb / cloud | Dozens of widgets. / USB or Wi-Fi. / No cloud. | A 6×4 contact sheet of widget tiles filling row by row, then a `USB-C` + `Wi-Fi` dock strip plugs in, then a cloud icon gets a salmon strike-through and a `local` stamp. | rise |
| os | Works on Windows, Mac, and Linux. | Three OS cards (Windows / Mac / Linux) under the monitor, ticks popping, `Android 5+` tag. | whip right |
| cta | Comment PHONE, / and I'll send you the link. | Comments card + `PHONE` sticker slam, `@you now PHONE`, `link sent ✓ · free · MIT`. | — |

# Version B — "BIG TYPE" (editorial / print poster)

The script as a print campaign: type does the work, UI appears as small evidence. Kinetic, poster-like, more attitude.
No card-on-a-desk framing — full-bleed type, big numbers, one printed page per beat.

| beat | headline | picture | exit |
|---|---|---|---|
| hook | Don't throw away your old Android phone. | `OLD ANDROID` set at ~180 px, two lines, ink on paper, a phone silhouette in outline behind it, mono `2016 · 12% battery` vertical label; the type slams in skewed then settles. | the type splits and the phone outline pushes through |
| desk | Turn it into a desk panel for your computer. | `DESK PANEL` giant, `for your computer` as a salmon chip on the second line; a line-art monitor draws under it; a mono spec line `phone → monitor · USB-C`. | the whole page slides up |
| name (SALMON) | It's called PhoneBox. | Full salmon poster: `PhoneBox` in a selection box, repeated small in a 4×3 grid behind, `FREE / MIT` stamp rotated −8°, `rev 0.9` mono. | poster folds into a strip |
| show (paper) | It shows your CPU, / your music, / your weather, / and your Claude Code sessions. | A "spread": left column the four words as a numbered list (`01 CPU`, `02 MUSIC`, `03 WEATHER`, `04 SESSIONS`), each row inking on its word; right column a small real widget card that swaps art per word. | page turn (horizontal wipe) |
| buzz (DARK) | When Claude needs you, / the phone buzzes. | Dark: one huge cream `BUZZ.` slamming with a salmon full stop, eyebrow `CLAUDE NEEDS YOU`, a phone outline with three expanding rings behind. | salmon diagonal wipe |
| quota | It even tracks your Claude limits, / with a burn rate forecast. | Three big numbers `32 · 42 · 5` with `%` small and labels under, then a giant `1d 5h` forecast stamp; `example data`. | numbers fly off upward |
| widgets / usb / cloud | Dozens of widgets. / USB or Wi-Fi. / No cloud. | A checklist page: `dozens of widgets ✓`, `USB or Wi-Fi ✓`, `no cloud ✓` — rows land and tick on their words; a `LOCAL ONLY` stamp. | rise |
| os | Works on Windows, Mac, and Linux. | Three words `WINDOWS / MAC / LINUX` stacked as a type tower, each with a ✓ and a mono line (`agent · .exe`, `agent · .dmg`, `agent · .AppImage`). | whip |
| cta | Comment PHONE, / and I'll send you the link. | Comments card + `PHONE` sticker slam, `@you now PHONE`, `link sent ✓ · free · MIT`. | — |

# Version C — "BLUEPRINT" (annotated technical drawing)

The reel as a spec sheet: dense mono callouts, arrows, dimension lines, drawn widgets. Cold, precise, satisfying.
Everything is "measured"; salmon is the annotation colour.

| beat | headline | picture | exit |
|---|---|---|---|
| hook | Don't throw away your old Android phone. | A blueprint card: dense 32 px grid, phone drawn in outline with dimension lines and callouts (`battery 12%`, `4 cores idle`, `2016`), a salmon arrow labelled `REUSE`. Camera pans across the callouts. | zoom into the phone |
| desk | Turn it into a desk panel for your computer. | Exploded diagram: phone → USB-C dock → monitor, connectors drawing left to right with arrowheads, `5 V · 1 A`, `21:17` on the screen. | connectors collapse into the monitor |
| name (SALMON) | It's called PhoneBox. | Spec plate on salmon: `PHONEBOX`, `rev 0.9.25`, `MIT`, a barcode-ish mono strip, a stamped seal. | plate collapses into a part |
| show (paper) | It shows your CPU, / your music, / your weather, / and your Claude Code sessions. | Parts list: `01 CPU`, `02 NOW PLAYING`, `03 WEATHER`, `04 CLAUDE SESSIONS` — each row with a leader line to a small drawn widget on the right; row + leader draw on the word. | sheet slides (whip) |
| buzz (DARK) | When Claude needs you, / the phone buzzes. | Signal trace: a dark oscilloscope card, a pulse waveform drawing, `WAITING` state, the phone outline pulsing with buzz lines; big cream `BUZZES.` | the trace sweeps off → paper |
| quota | It even tracks your Claude limits, / with a burn rate forecast. | Three drawn gauges (needles sweep to 32 / 42 / 5), then a burn-rate graph with a dashed projection line to `full in 1d 5h`; `example data`. | needle sweep |
| widgets / usb / cloud | Dozens of widgets. / USB or Wi-Fi. / No cloud. | Data-path diagram: phone ⇄ agent ⇄ OS, a crossed-out cloud node, `0 cloud calls`, and a small widget tile count grid that fills. | rise |
| os | Works on Windows, Mac, and Linux. | Compatibility matrix table: rows Windows / macOS / Linux, columns `agent` / `Android 5+` / `USB` / `Wi-Fi`; ticks fill on the words. | whip |
| cta | Comment PHONE, / and I'll send you the link. | Comments card + `PHONE` stamp, `link sent ✓ · free · MIT`. | — |

---

## How to build one version

1. Read `.claude/skills/haneefbuilds-reel/references/01_theme.md` and `04_motion.md`, then
   `remotion/src/reels/video_effects/Reel.tsx` (the approved 12-beat build — copy its plumbing: `Beat` wrapper, `off()`
   move helper, local `Title`, `Strip`-style fixed chrome).
2. Write **only** `remotion/src/reels/phonebox/Reel<X>.tsx`, exporting `PhoneBox<X>`. Import timing, chrome and cues
   from `./script`. Do not edit `script.tsx`, `Root.tsx`, `theme/`, or another version's file.
3. Check: `cd remotion && npx tsc --noEmit -p .` (the three `motion_repos/HookLab.tsx` unused-import errors are
   pre-existing and harmless).
4. Render stills and LOOK at them: `npx remotion still PhoneBox<X> /tmp/pb_<x>_<frame>.png --frame=<n> --scale=0.5 --port=3417`.
   Required frames: every beat's settled frame and every transition peak (the `A.*` times × 30). Fix and re-render.
5. Report back: beat table as built, frames checked, anything you could not do.
