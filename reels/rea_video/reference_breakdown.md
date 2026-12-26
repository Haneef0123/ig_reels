# Reference breakdown — "Reverse Engineer Any Viral Video" (rea-video)

**Source:** `e0fdd59e-…-91cf3799c431.mp4` · 720×1280 · 30 fps · 37.716 s · H.264 963 kb/s / AAC 62 kb/s
**Voice:** 159 words = **4.23 w/s** (our format's target is ~3.0 w/s — see §7)
**Analysis assets:** `reels/_ref_analysis/` (sheet_1fps, sheet_4fps, seg_*.png 12 fps grids, audio.wav, transcript.txt)
**Method:** scene-cut detection (ffmpeg `select=gt(scene,…)`), full-res stills pulled at every claimed change,
word-level re-transcription (faster-whisper base.en, word_timestamps), librosa band/periodicity analysis,
pixel sampling for colour + geometry. Cut times below are frame-accurate (±1 frame).

**Hard cuts (scene score > 0.8):** 4.47 · 7.07 · 10.10 · 16.03 · 21.67 · 25.17 · 29.60 · 34.30
→ 9 sections, avg **4.7 s**, zero dissolves, zero wipes.

---

## 1. Shot / beat map

Palette of shots used by the reference — only three: **(A) light paper canvas + card + cropped talking head**,
**(B) dark full-bleed product UI** (blurred video behind), **(C) extreme close-up head** (CTA only).

### S1 — HOOK · paper + head + "the viral video" card · 0.00–4.47 (A)

| t | Spoken (word-timed) | On screen | Move into next |
|---|---|---|---|
| 0.00–0.35 | You / can / now | Already-composed frame (no blank, no logo). Paper canvas w/ rulers + guide arcs. 2-line title: "Reverse Engineer" solid ink, "Any Viral Video" **mid-highlight**. Black card on a blue selection frame (x 62–643, y 334–640) showing a real IG reel playing. Cropped head enters bottom third. Caption "you" | title types on; caption chunk swaps |
| 0.35–0.90 | reverse / engineer | Line 2 types across a blue highlight band, then the box + caret + 8 handles snap on. Caption "reverse engineer" **in blue** | sticker pop |
| 0.90–1.50 | any / viral | Two pixel sprites drop (orange invader left, purple alien right). Inside card: app header "**11 shots · 20.7 s · all filmed**", thumbnails #1→#4 pop ~0.15 s apart, green "99%" pills | thumbnails keep filling |
| 1.50–2.40 | video / down / to / its | Thumbs 5–6; #5 expands mid-grid; caption "down", "its" | grid completes |
| 2.40–3.48 | frame / shot / by / shot | Full 2-row 11-thumb grid; #11 without a pill; card pushes in ~1.06 and drifts left | hold on grid |
| 3.48–3.92 | completely | Card is the hero; caption lands grey then resolves to ink | caption swap |
| 3.92–4.32 | free | "completely free" held on the card | **hard cut** |
| 4.32–4.47 | using | — | hard cut at 4.47 |

### S2 — "This is Reverse Engineer Any Video" · dark, GitHub page · 4.47–7.07 (B)

| t | Spoken | On screen | Move |
|---|---|---|---|
| 4.47–5.30 | using / this | Cut to dark blurred frame; GitHub repo card **small and off-centre** (x 224–695, y 110–649) — macOS chrome, `github.com/JuneYaooo/rea-video`, "rea-video." logo, one-line pitch, language row, `stars 6.9k · python ≥3.10 · runs in Claude Code / Codex`, "#6 Repository Of The Day" | camera push-in begins |
| 5.30–6.30 | plugin / This / is / reverse | Card scales ~1.6× and re-centres to x 60–659 (y 168–851). Caption goes **white on dark** with a soft shadow | push-in continues |
| 6.30–7.07 | engineer / any / video | Card fills the frame; handles + cursor ride the edges | **hard cut** |

### S3 — "…just like the Reverse Engineer Anything project" · paper + head · 7.07–10.10 (A)

| t | Spoken | On screen | Move |
|---|---|---|---|
| 7.07–7.90 | and / it / works / just | Cut to paper; **a second repo card** (`github.com/morluto/rea`, "REA: Reverse Engineer Anything", "#1 Repository Of The Day") at y 185–610; head below; caption "and" (grey), "and it works" | text-selection highlight |
| 7.90–8.86 | like / the / reverse / engineer | A blue **text-selection** band wipes across the card's H1 | page swap |
| 8.86–9.53 | anything / project | Card content swaps (About panel) — same frame, new page. Caption "anything project" | hold |
| 9.53–9.98 | but / for / videos | Card static; caption "but", "but for videos" | **hard cut** |

### S4 — "You just give it the video link" · dark app · 10.10–16.03 (B)

| t | Spoken | On screen | Move |
|---|---|---|---|
| 10.10–10.88 | You / just / give / it / the | Cut to app, **empty**: logo, one input "Paste a video link", blue "Break down" button. Card x 90–663, y 200–855 | URL pastes |
| 10.88–11.30 | video / link | `https://instagram.com/reel/…` appears in the field | thumbnail lands |
| 11.30–12.20 | and / it'll / break / it / down | Real IG reel thumbnail (9:16, likes 6,412 / 21.4K / 96.3K) inside the app | grid builds |
| 12.20–13.02 | shot / by / shot | 11-thumb grid + `#1 0.0–0.7s` timecodes; at 12.4 one shot **blows up to play** over the grid, then collapses back | classification builds |
| 13.02–13.67 | and / tell / you / whether | Empty area right of the input | 3 columns build L→R |
| 13.67–14.42 | each / one / was / filmed | `Filmed · 99% sure · Original ad · shot 3` (warm-orange edge), then the other two. Caption "one was **filmed**" ("filmed" blue) | column highlight |
| 14.42–15.18 | AI / -generated | `AI video · 85% sure · AI remake · shot 4` (violet edge) | next column |
| 15.18–15.96 | or / built / in / code | `Code · 99% sure · Mixed clip · shot 6` (grey edge). Caption "or built in **code**" | **hard cut** |

### S5 — "…every caption, every cut, the music's beats" · paper + head, editor · 16.03–21.67 (A)

| t | Spoken | On screen | Move |
|---|---|---|---|
| 16.03–16.30 | Then | Cut to paper; **small** editor card top (y 170–540); head below; caption "then" grey | card grows |
| 16.30–16.98 | it'll / pull / every / caption | Card scales to 596×727 (x 62–658, y 170–897). Lanes appear: `V1 Shots` (thumbnails), `A1 Voice` (green waveform), `V3` caption blocks fill. Timecode `00:00:03:06` | playhead scrubs |
| 16.98–17.70 | with / its / timing | Playhead + timecode advance (`00:00:06:16`); V3 blocks stack. Caption "with its timing" | scrub |
| 18.10–18.54 | every / cut | Cut boundaries appear on V1. Caption "every cut" | scrub |
| 18.72–19.26 | the music / beats | **Two "Music bed" clips drop on A3** at ~18.9. Caption "the music" then **"speeds"** ← actual caption text, does not match the voice | scrub |
| 19.56–20.88 | and / exactly / where / every / sound | Timecode `00:00:10:01 → 13:10`. Caption "and exactly" | scrub |
| 20.88–21.52 | effect / landed | A **yellow SFX clip** pops on A2 at ~20.9. Caption "every sound effect" | **hard cut** |

### S6 — "…write a full prompt" · dark, Shot 5 · 21.67–25.17 (B)

| t | Spoken | On screen | Move |
|---|---|---|---|
| 21.67–22.14 | And / for / each / shot | Card x 54–585 (slightly small, left); header `Shot 5 5.8–7.5 s` + pink chip `AI video 72%`; phone thumbnail; empty "Prompt" panel; "⌘ Copy prompt" | card grows + prompt types |
| 22.14–23.66 | it'll / write / a / full / prompt | Prompt text **types word-by-word** ("Static medium shot, a short-haired Asian gir…"); card scales to 597 wide | typing continues |
| 23.66–24.82 | that / you / can / use / to / recreate / it | Prompt completes (5 lines). Caption "that you" (incoming word grey) | micro drift |
| 24.82–25.12 | it, | Hold | **hard cut** |

### S7 — "…a full remake plan" · paper + head · 25.17–29.60 (A)

| t | Spoken | On screen | Move |
|---|---|---|---|
| 25.17–26.12 | and / in / the / end / you'll / get / a | Cut to paper. Card `Remake plan` **completely empty** — a 1.1 s blank hold (deliberate anticipation) | bar grows |
| 26.12–27.12 | full / remake / plan | Stacked bar sweeps L→R: `Code 59%` (blue) … `AI video 41%` (pink) | rows land |
| 27.12–28.08 | with / what / to / film | Row lands: `🎥 Film · 8.2 s screen recording · real material you supply` (salmon border) | rows |
| 28.08–29.42 | what / to / generate / and / what / to / code | Rows for Generate / Code; caption "what", "and what to code" | **hard cut** |

### S8 — "…remake the video with your own elements" · dark, A/B · 29.60–34.30 (B)

| t | Spoken | On screen | Move |
|---|---|---|---|
| 29.60–30.30 | Finally / it'll | Cut to a **small** A/B card (x 222–711, y 332–883) — two 9:16 panels `Original` / `Remake · your elements`, both playing in sync; two cut-strip rows below | card grows |
| 30.30–31.40 | remake / the / video / with / your / own | Card scales to x 62–659; the Remake panel gets a 2 px blue border ~31.0; caption "remake the video", "with your" | swap |
| 31.40–32.82 | element(s) / swapped / in / keeping / the / original / pacing | Remake content changes (element swapped) while cut marks stay put. Caption "swapped", "swapped in" | ticks draw |
| 32.82–34.06 | pacing / effect / and / transition | **Blue vertical tick lines** join the two cut strips = identical rhythm. Caption "**pacing**" (blue), "effect", "and transition" | **hard cut** |

### S9 — CTA · extreme close-up · 34.30–37.72 (C)

| t | Spoken | On screen | Move |
|---|---|---|---|
| 34.30–35.14 | Want / to / try / it / for / yourselves? | Hard cut: face fills frame (≈1.6× closer than any earlier head crop). **No card, no paper, no selection box, no chrome.** Captions "want" (34.4) → "yourselves?" (35.0), white heavy sans at y≈930 | 0.34 s silence |
| 35.48–36.44 | Just / comment / video / down / below | `comment` lands ~35.7 in a **marker-script** face (white, hard shadow); `"Video"` lands ~36.1 in white bold **inside a blue selection highlight** (339×97 px at 720, 3 px stroke, caret + handles) — the opening motif's payoff | hold |
| 36.88–37.50 | and / I'll / send / you / the / link | Nothing new is spoken on screen; frame **holds completely still** ~1.1 s | end |

---

## 2. Visual grammar

### 2.1 The two-row document
Every light beat is the same document: **card row on top, head row below, caption in the gutter.**
- Paper canvas, full bleed. Ruler strips both edges (tick numbers 10→50), 8-column grid, 2–3 large circular
  guides labelled `30° 45° 60° 90°` and `R10 R15 R18` — reads as a camera/lens guide sheet. Static: the canvas
  never scrolls; only the camera and the cards move.
- Card: x **62–658** (83% width), top **y 170** (13%), bottom **y 851–900** (67–70%). Radius ~10 px.
- Head: a flat light-grey studio panel, x **88–660**, top **y 855–880** (67–69%), **cropped by the bottom edge**
  — you never see the full head, only head + shoulders. Three zoom levels across the reel (close at 0.0, medium
  7.1, medium-wide 16.0).
- Caption sits in the gutter at **y 655–720** (51–56%), centred, one line.

### 2.2 Blue selection boxes — the spine of the whole reel
Colour sampled: **#008AFC** (0,138,252). Used for *both* the selection UI and the caption keyword. Geometry at 720 px:

| Part | Spec |
|---|---|
| Stroke | 3 px solid, no dash, radius ~10 px |
| Corner handles | 4 white squares ~11 px, 2.5 px blue border |
| Edge handles | 4 white pills ~30×8 px (top/bottom centre, left/right middle) |
| Extra | a thin vertical blue **caret line** on text selections (title, repo H1, CTA keyword) |
| Cursor | white macOS arrow, black outline, ~30 px, parked on a right edge or a button |

**What it frames, in order:** the title's 2nd line (0.4–4.4) → the viral-video card (0.0–4.4) → the head
(0.9–4.4) → the GitHub card (4.5–7.0) → the repo card (7.1–10.0) → the app (10.1–16.0) → the editor
(16.0–21.6) → the prompt card (21.7–25.1) → the remake-plan card (25.2–29.5) → the A/B card (29.6–34.2) →
**the comment keyword** (36.1–37.7). It is always *on* — except in the CTA close-up before the keyword lands.

Stroke weight never changes; the box **scales and travels with its content** (it is parented, not animated
separately). One box per card. It is the only "chrome" that survives from beat to beat — that is why the reel
feels like one file being worked on rather than a slideshow.

### 2.3 Dark screen-recording look vs light talking-head look
- **Light (A):** paper #DEDCD8 + ink type + white-ish cards. Saturated blue only in the boxes/captions. Flat,
  even light, no vignette. Reads as "a document".
- **Dark (B):** #08080C frame with a **blurred, desaturated screenshot** of the product behind (≈40 px blur,
  darkened 60%) so the card floats. Card interior #0B0B10 with 24 px padding. Mono/sans UI, tiny 11–13 px
  labels. Reads as "the app".
- Alternation is strict: A B A B A B A B C. Never two dark beats in a row. The dark beats are always the
  *product doing something*; the light beats are always *explanation + face*.

### 2.4 How the product UI is framed
Never a phone mockup. Always a **browser window** (macOS traffic lights + URL pill) for web things, or a
frameless dark app panel for the tool itself. The one phone-shaped object is the *source video* — shown as a
real 9:16 IG screen with its own like/comment chrome, which doubles as proof the input is real.

### 2.5 Captions
- **Word-chunk, not word-by-word.** A chunk of 1–4 words appears, holds, is replaced. Never one word popping
  alone with the previous removed every 150 ms.
- **Lowercase** except proper nouns (`AI generated`, `Video`). No punctuation except the quotes in the CTA.
- Weight 800–900, tracking ≈ −0.02 em, ink height (ascender→descender, e.g. "completely") **53 px at 720** =
  **~64 px font at 720 → ~96 px at 1080**; a 10-letter chunk spans ~43% of frame width.
  One line. Centred on x=360.
- Colour: **ink #0D0D0D on light / white #F2F6FB on dark**, with a soft 8 px dark shadow on dark beats.
  **One word per chunk is blue** — usually the payoff word (`filmed`, `code`, `pacing`); in the hook the whole
  key phrase is blue (`reverse engineer`, `any viral video`). Non-emphasised words are the base colour.
- The **incoming** chunk lands at ~40–50% opacity and resolves in ~120 ms, **in place** — no slide, no bounce,
  no scale. Previous chunk disappears instantly (hard replace).
- Font is a heavy geometric grotesk (Poppins-ish). Our kit's Plus Jakarta Sans 800 is a drop-in; **no new font needed**.
- In the CTA only, the font changes to a **marker script** — the typeface change *is* the signal "this is a
  human ask, not a feature".

### 2.6 Stickers / emoji / arrows
- Exactly **two** pixel-art sprites, both in the hook only: orange invader (44 px) at the card's top-left,
  purple alien (52 px) at top-right. They never animate after landing.
- No arrows, no emoji, no reaction stickers, no progress dots, no "swipe up".
- One cursor per beat at most; it glides and *presses* (scale dip) rather than pointing.

---

## 3. What the first 3 seconds do — frame by frame

| t | Event |
|---|---|
| 0.000 | **Fully composed frame on frame 1.** No logo, no blank, no "wait for it". Title half-typed, real viral video already playing inside the card, face already on screen, caption already running. |
| 0.00–0.35 | Caption "you" → "you can". Title's 2nd line types left→right over a blue highlight. |
| 0.35–0.90 | "reverse engineer" lands **in blue** — the phrase is the product. Box + caret + 8 handles snap onto the line (this is the first appearance of the motif that will carry the whole reel). Sprites drop. |
| 0.90–1.50 | Inside the card, the *result* appears before it's explained: "**11 shots · 20.7 s · all filmed**" + thumbnails 1→4 at ~0.15 s each. |
| 1.50–2.40 | Thumbs 5→6, one expands mid-grid; caption "down", "its". |
| 2.40–3.48 | Full 11-thumb grid + green 99% pills; card pushes in; caption "shot by shot". |

**The job, stated plainly:** in 3.5 s / 18 words it (a) names the outcome in the viewer's own words, (b) *shows
the outcome already working* — a real viral video already cut into 11 labelled shots — before any explanation,
(c) proves it costs nothing ("completely free" is 1 s away), and (d) installs the blue-box metaphor that
turns every later UI into "a thing being selected and worked on". The hook is not a promise, it is a
**proof-of-work with a result on screen at frame 1**. Starting mid-action is doing as much work as any line.

---

## 4. Rhythm

| Section | Window | Words | s | **w/s** | Beats | Notes |
|---|---|---|---|---|---|---|
| S1 hook | 0.00–4.47 | 19 | 4.47 | **4.25** | 7 | fastest caption churn (~0.6 s), grid builds 2.2→3.6 |
| S2 what it is | 4.47–7.07 | 12 | 2.60 | **4.62** | 3 | one long push-in, no cuts |
| S3 it works like X | 7.07–10.10 | 15 | 3.03 | **4.95** | 4 | card content swaps twice inside one frame |
| S4 input | 10.10–16.03 | 26 | 5.93 | **4.38** | 6 | URL → thumb → grid → classify |
| S5 the receipt | 16.03–21.67 | 20 | 5.38 | **3.72** ← slowest | 7 | layered reveal, 0.4–0.6 s gaps at each lane |
| S6 the prompt | 21.67–25.17 | 17 | 3.30 | **5.15** ← fastest | 3 | typing does the motion, so speech can sprint |
| S7 the plan | 25.17–29.60 | 20 | 4.22 | **4.74** | 4 | 1.1 s blank hold at 25.2 before the build |
| S8 A/B proof | 29.60–34.30 | 19 | 4.64 | **4.09** | 4 | one card for 4.7 s; only the ticks + border change |
| S9 CTA | 34.30–37.72 | 16 | 3.12 | **5.13** | 3 | 0.34 s silence before and after "yourselves?" |
| **Total** | | **159** | **37.72** | **4.23** | **~24** | |

- **Beat length:** 8 macro-cuts = 4.7 s avg, but *content* changes inside a section every **0.6–1.5 s**
  (a lane appears, a thumbnail pops, a bar grows). The cut is not the beat; the change is.
- **Pace curve:** accelerate into the hook (4.25), sprint on the concrete nouns (4.6–5.0), **brake on the
  receipt** (3.7) so the timeline can be read, sprint again on the prompt (5.15), hold on the A/B proof (2.4 s),
  then a *deliberate silence* and the ask.
- **Where it holds:** (1) 25.2–26.3 blank "Remake plan" card, (2) 29.6–32.0 A/B card, (3) 36.9–37.6 final CTA.
  Three holds in 37 s — each one is immediately before the most important claim.
- **Where it moves:** every dark beat pushes in ~1.6× across its whole life; every light beat's card grows
  from ~85% to full in the first second. The camera is *always* doing something, but only ever one thing.

---

## 5. Audio

- **Voice:** one male, close-mic'd (condenser, dry, no reverb), mid-Atlantic neutral English, high energy,
  forward placement, upward inflection on line ends ("…the music's beats↗"). Very compressed (RMS −17 dBFS, sample peaks
  riding 0 dBFS in the delivered file — i.e. limited hard). Consonants clipped hard; no filler words; no breaths left in.
  Delivery style: *explaining fast to a friend*, not *presenting*.
- **Music: none detectable in the delivered mix.** 0–80 Hz = **0.31%** of total energy; no 60–160 Hz periodicity (autocorrelation
  max 0.09 at any tempo); the quietest 0.3 s window (34.12–34.42) sits at **−24 dBFS** and 34.30 at **−38 dBFS**;
  200–1000 Hz = 65% of energy, i.e. voice band. librosa's 110 BPM estimate is speech-onset artefact, not a beat.
  *(Note the irony: the reel advertises music-beat detection and its own footage shows a "Music bed" layer,
  but the reel ships with no music at all.)*
- **SFX: none.** No whoosh on any of the 8 cuts, no click on any button, no riser, no sub-drop. Verified by
  band energy across ±150 ms of each cut — the transient is voice only.
- **Silence:** no true silence (only one 0.16 s dip at 22.66). Speech gaps: 0.44 s (9.98–10.42), 0.30 s
  (34.12–34.42), 0.34 s (35.20–35.54). **All three gaps sit immediately before a new section** — the pause is
  the transition marker that a music bed would normally provide.
- **Loudness:** wall-to-wall voice, −17 dBFS RMS, no ducking needed. The whole soundtrack is one human talking
  fast; the editing carries the rhythm.

---

## 6. CTA mechanics (last 3.4 s)

| t | Event |
|---|---|
| 34.30 | **Hard cut** to extreme close-up. Every piece of the document system is removed — no paper, no card, no box, no chrome. The removal is the signal. |
| 34.38–35.14 | "Wanna try it for yourselves?" — captions `want` (34.4) `yourselves?` (35.0), white heavy sans, y≈930 (mid-chin). |
| 35.14–35.48 | 0.34 s pause, no caption, frame essentially still. |
| 35.48–35.80 | "Just **comment**" — `comment` lands at ~35.7 in **marker script**, white with hard shadow, slightly rotated feel, sitting above the keyword slot. |
| 35.80–36.10 | `"Video"` lands at ~36.1 — white bold, **inside a blue selection highlight**: 339×97 px at 720 (47% of frame width), 3 px #008AFC stroke, blue caret line down the left, 4 small handles. Fill is a translucent dark blue so the white type reads. |
| 36.44–37.50 | "and I'll send you the link." — **nothing new appears.** Box and script hold, still. |
| 37.58 | End (no end card, no link card, no follow prompt). |

Mechanic summary: *promise → silence → one verb in a human typeface → the keyword inside the same box the
whole reel has been drawing → hold*. The box that framed the tool ends up framing the comment. There is no
button, no arrow, no "link in bio".

---

## 7. Adaptation brief for our format

**Constraints:** 1080×1920, silent motion-graphics + owner voiceover, paper `#E9E7E3` / salmon `#F4A884` /
ink `#1A1A1E`, **no talking head, no screen recordings**, 1–2 s per beat, camera never stops, one full-salmon
beat and one dark beat, `Chrome` header/footer, `KeywordCta` ending.

**Word budget first.** 159 words at 3.0 w/s = **53 s**. To land ~36 s we need **≈108 words**, i.e. cut ~50.
Recommended cuts: S3's "just like the Reverse Engineer Anything project" comparison (15 words → 6), S4's
"and it'll break it down shot by shot" (8 → 3), S6's "that you can use to recreate it" (7 → 3), S7's
"and in the end" (4 → 0). Keep every *number* and every *verb of output*.

### 7.1 Section-by-section

**S1 hook (ref 0.00–4.47) → 3 beats, 4.8 s**
- (a) Job: promise + proof-of-work visible at frame 1; installs the box motif.
- (b) `Headline` two-tone: "Reverse engineer" ink + `any viral video` as a **salmon chip** (`marks: "chip"`)
  landing on "viral". Under it a white `Card` titled mono `11 SHOTS · 10 CUTS · 20.7 S`; inside, a 4×3 grid of
  86 px salmon-gradient `Tile`s with play glyphs, **filling row by row on "shot by shot"** with green `Tag`s
  (99%) stamping on each. Camera keys `[0,1.0] → [1.2,1.05] → [4.5,1.02]`. Replace the head's role (credibility
  + gesturing) with a `Cursor` that glides to the grid and one **salmon sticker** (corner ticks) that slams on
  "free" with the word `FREE`.
- (c) Drop: the talking head entirely, the pixel sprites (they're a different brand's mascot language), the real
  IG screen recording, the blue box *as decoration* — our box must wrap a card we draw.

**S2 "This is X" (4.47–7.07) → 2 beats, 3.0 s**
- (a) Job: name it and prove it's a real, trending repo.
- (b) `Repo card` (kit): repo icon + `june / rea-video`, title "rea-video", **star count ticking to 6.9k**,
  sparkline drawing, `Tag`s `python ≥3.10`, `runs in Claude Code`. Enter on a **rise-in card** (y 1950 → slot,
  rotation 5°→1.2°), then a 1.15× push while the stars tick on "6.9". Keep salmon as the accent on the star count.
- (c) Drop: the browser chrome screenshot, the language list, the Discord/WeChat badges (illegible at feed size).

**S3 "works just like the X project" (7.07–10.10) → 2 beats, 3.0 s**
- (a) Job: situate it against the thing the audience already knows.
- (b) **Card-to-card pan**: two white cards 800 wide, 860 apart — left `REA · Reverse Engineer Anything
  (binaries)`, right `rea-video (videos)`. Pan −860 on "project" (0.4 s, `eInOut`), then the right card's title
  gets a **salmon highlighter band** wiping across it (the ref's text-selection, in our accent). This is the
  reference's actual move (two GitHub pages) translated one-for-one.
- (c) Drop: the second screenshot, the trend badges. Keep only the two names and the contrast.

**S4 input → classify (10.10–16.03) → 4 beats, 6.5 s**
- (a) Job: one input, automatic output; then the killer claim (filmed / AI / code).
- (b) Beat 1: white `Card` with a mono URL field; the URL **types with a blinking caret** and a salmon
  `Break down` button that **presses** (`scale(1 − sin(press·π)·0.16)`) on "link". Beat 2: the field collapses
  and an 11-slot grid builds (`Tile`s, row by row — reuse "frame collapses into a grid tile"). Beat 3: one tile
  **scales to hero** (`scale(1+2.5·eIn)`) and plays a 1 s motion-graphic loop, then collapses back. Beat 4: the
  three-column classification as three `Tag` stacks — `FILMED 99%` / `AI VIDEO 85%` / `CODE 99%` — building L→R
  with 0.08 stagger, each with its one-line `Original ad · shot 3` style label; **only the winning column gets
  salmon** (the other two stay grey). This is our **full-salmon beat**: when "built in code" lands, the whole
  frame goes `SALMON_BG`, the three columns invert to ink-on-salmon, and the word `CODE` sits huge.
- (c) Drop: the real IG thumbnail with its like counts (we can't show someone else's metrics as ours), the
  browser URL bar, the confidence percentages if we can't source them (facts.md rule) — keep the *structure*
  (three buckets), show `filmed / AI video / code` as words, not fake percentages.

**S5 the receipt (16.03–21.67) → 3 beats, 5.0 s** — **our one dark beat**
- (a) Job: prove the tool sees *time* — captions, cuts, music, SFX — not just shots.
- (b) `DarkBg` + `Card` (dark) as a timeline: mono lane labels `V3 CAPTIONS` / `V1 SHOTS` / `A1 VOICE` /
  `A3 MUSIC`; `Waveform` strip with grey bars; a salmon playhead that **scrubs left→right across the 5 s**.
  Layers land on their spoken word: caption chips (staggered 0.08), then **salmon cut markers** dropping onto
  the wave, then two music blocks, then one **pale-yellow SFX tick** popping on "effect". Cut markers
  are `Ticks` so alignment is unmistakable.
- (c) Drop: the third-party editor screenshot, the V2 lane, the source-language caption blocks, the timecode
  counting *up* (it draws the eye to a number nobody needs). Keep: scrub + per-lane reveal.

**S6 the prompt (21.67–25.17) → 2 beats, 3.5 s**
- (a) Job: "every shot gets a prompt you can paste".
- (b) White `Card`: mono header `SHOT 5 · 5.8–7.5 S · AI VIDEO 72%`, small 9:16 dark tile on the left, right
  side a `PROMPT` label and **text that types itself** at ~40 chars/s with a caret. Beat 2: a coral "Copy
  prompt" pill presses and flips to `✓ copied` (green allowed: it's a done-state).
- (c) Drop: the Chinese on-screen captions in the reference thumbnail, the "72%" if unsourced.

**S7 the plan (25.17–29.60) → 2 beats, 3.5 s**
- (a) Job: turn analysis into a to-do: film / generate / code.
- (b) Card `REMAKE PLAN` with a **stacked bar sweeping** (salmon `PGRAD` 59% / ink 41%), then three rows
  rising in 0.12 s apart — `FILM · 8.2 s · real footage you supply`, `GENERATE · 6 shots`, `CODE · 3 cards` —
  each with a `Tag`. **Keep the blank-card hold**: 0.6 s of empty card before the bar moves (the reference's
  best rhythm trick).
- (c) Drop: nothing. This beat is the one to copy most literally.

**S8 A/B proof (29.60–34.30) → 2 beats, 4.0 s**
- (a) Job: same pacing, your elements — the "it's yours now" moment.
- (b) Two 9:16 frames side by side, `ORIGINAL` (desaturated, grey grid) vs `REMAKE` (paper + salmon), both
  running the *same* 4-card loop in sync, with two `Ticks` rows underneath whose **salmon markers line up**;
  then the remake panel gets a salmon 3 px border and its content **swaps in place** on "swapped in".
- (c) Drop: the two real videos, the "your elements" sub-label (we say it in the voice), the thin blue
  inner-border as a *selection* signifier — in our theme use a salmon border + corner ticks instead.

**S9 CTA (34.30–37.72) → 2 beats, 3.5 s**
- (a) Job: ask, in a human voice, for one word.
- (b) `KeywordCta`: strip **everything** (no card, no grid) so the frame is paper + a huge `COMMENT` in ink,
  then `VIDEO` slams in (`scale(lerp(1.9,1,eOut))`, 0.22 s) inside a **salmon sticker with corner ticks** —
  the sticker is the descendant of the reference's blue highlight. Below it mono `comment VIDEO · link in DM`.
  Hold 1.0 s still after the slam; no new element.
- (c) Drop: the face, the script typeface (our type system is one family — a script would break it), the
  quoted `"Video"` capitalisation (keywords go lowercase to TTS and on screen).

### 7.2 Translation table (reference → our kit)

| Reference device | Our equivalent | Kit |
|---|---|---|
| Blue selection box + 8 handles | Salmon sticker with corner ticks, or 2 px ink frame + salmon handles | `Card`, pattern in 01_theme §6 |
| Blue caption keyword | Salmon chip behind the word (light beats) / salmon word (dark beats) | `Headline` `marks` |
| Card push-in 1.6× | Camera keys 1.0→1.05 per beat + scene-level push | `Stage` + `CAM` |
| Hard cut between sections | Named transitions: fly-up handoff, whip-pan, push-into-phone/lights-out | 04_motion §3 |
| Blurred dark background | `DarkBg` (radial #2C2724→#1F1B19) | `DarkBg` |
| Talking head | Nothing — the salmon sticker + cursor carry the "human hand" role | — |
| Screen recording | Cards we draw, with content changing on words | all of `ui.tsx` |
| Blank "Remake plan" hold | Same: empty card, 0.6 s, then build | — |
| Pixel sprites | One salmon sticker max, or drop | — |

### 7.3 Proposed beat sheet (20 beats, ~36 s, ~108 words)

| # | t | Beat | In |
|---|---|---|---|
| 1 | 0.0–1.8 | `Headline` "Reverse engineer / any viral **video**" + chip | already composed, caret blinking |
| 2 | 1.8–3.4 | Shot grid builds (11 tiles) + `11 SHOTS · 10 CUTS` | headline pushes up 0.2 |
| 3 | 3.4–4.8 | Row 2 lands; 99% tags stamp; `FREE` sticker slam | camera 1.06, lava-lamp drift |
| 4 | 4.8–6.6 | Repo card rises, stars tick to 6.9k | fly-up handoff |
| 5 | 6.6–8.2 | Card-to-card pan: REA (binaries) ⇄ rea-video (videos) | −860 pan on "project" |
| 6 | 8.2–9.8 | Title highlighter band wipes across "because it's videos" | whip-pan R |
| 7 | 9.8–11.4 | URL types + `Break down` presses | field collapses into grid |
| 8 | 11.4–12.9 | 11 slots fill row by row | one tile scales to hero |
| 9 | 12.9–14.2 | Hero tile plays a 1 s loop | tile collapses back |
| 10 | 14.2–15.6 | 3 columns: FILMED / AI VIDEO / CODE | push into code column |
| 11 | 15.6–17.2 | **Full-salmon beat** — `CODE` huge, ink-on-salmon | push into phone, lights out |
| 12 | 17.2–19.0 | **Dark**: timeline card, captions lane | playhead scrub |
| 13 | 19.0–20.8 | cuts drop on wave | scrub |
| 14 | 20.8–22.4 | music blocks + SFX tick on "effect" | fly-up to paper |
| 15 | 22.4–24.2 | Prompt card, text types | copy ✓ |
| 16 | 24.2–25.6 | Remake plan: blank hold → bar sweeps | rows rise |
| 17 | 25.6–27.2 | Film / Generate / Code rows | card-to-card pan |
| 18 | 27.2–29.4 | A/B: ORIGINAL ⇄ REMAKE, aligned cut ticks | border + swap |
| 19 | 29.4–31.6 | "same pacing" — ticks light up in pairs | diagonal wipe |
| 20 | 31.6–36.0 | `KeywordCta`: COMMENT → **VIDEO** slam, 1.0 s hold | end |

---

## 8. On-screen text to reuse verbatim

**Titles / identity**
- `Reverse Engineer` / `Any Viral Video`
- `rea-video.` · `Reverse-engineer any video.`
- `Shot by shot: was it filmed, AI-generated or coded, and how to remake it.`
- `REA: Reverse Engineer Anything`

**The shot language (reuse these exact words — they are the product's vocabulary)**
- `Filmed` · `AI video` · `Code`
- `99% sure` · `85% sure`
- `Original ad · shot 3` · `AI remake · shot 4` · `Mixed clip · shot 6`
- `11 shots · 10 cuts · 20.7 s` · `11 shots · 20.7 s · all filmed`
- `Shot 5` · `5.8–7.5 s` · `AI video 72%` · `Prompt` · `Copy prompt`
- `Remake plan` · `Code 59%` · `AI video 41%`
- `Film · 8.2 s screen recording · real material you supply`
- `Original` · `Remake · your elements`
- `Paste a video link` · `Break down`

**Timeline labels**
- `V3` · `V1` · `A1 Voice` · `A2` · `A3 Music bed` · `Shots` · `Music` · `Timeline 1`

**Social proof (only reuse if re-verified against facts.md)**
- `stars 6.9k` · `python ≥3.10` · `runs in Claude Code | Codex` · `#6 Repository Of The Day`

**CTA**
- `comment` + `Video` → in our format: `COMMENT` + `VIDEO`

**Do not reuse:** the on-screen caption `speeds` at 19.15 — the voice says "beats". It's a caption-generation
typo in the reference and it undercuts the exact claim the beat is making.

---

## 9. Three pitfalls for the rebuild

1. **Don't inherit the speed.** 4.23 w/s works because the visuals change every 0.6 s and a face is
   re-assuring the viewer. At 3.0 w/s the same script is 53 s; every section must lose words or the "1–2 s
   beat" rule collapses and the reel feels slow *and* long. Budget words first, then beats.
2. **Salmon is not blue.** `#008AFC` on the reference's paper is ~2.6:1 and reads as UI at 3 px. `#F4A884` on `#E9E7E3` is
   ~1.4:1 — it disappears. Either stroke with ink and put salmon only in the handles/fills, or go 6 px salmon
   with a paper offset — otherwise the motif that carries the whole reference reads as a printing error.
3. **The box must be earned.** In the reference the blue frame always wraps something real being manipulated
   (a repo, a grid, a prompt). Drawing empty salmon frames around vector cards "for style" produces a
   template look with no causality. Every frame must have content that changes **on a spoken word**, or delete
   the frame.
