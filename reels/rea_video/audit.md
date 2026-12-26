# Audit — reels/rea_video (read-only, no render)

Files audited: `script.txt` (92 words), `remotion/src/reels/rea_video/Reel.tsx` (531 lines), `script.tsx` (168),
`words.json` (92 tokens, last end 23.8 s), against `facts.md`, `research.md`, `reference_breakdown.md`,
`01_theme.md`, `04_motion.md`. Also `03_script_and_voice.md` §1–2 for the paid-tag and words/s rules.

Length 23.8 s ✓ (target 20–30 s). Rate **3.87 words/s vs "about 3 words/second"** (03 §2) — 29 % fast; the reference
breakdown warned about exactly this ("don't inherit the speed").

---

## 1. Claim audit

Legend: **T** true · **TC** true-with-condition · **F** false/contradicted · **ILL** illustrative (invented example,
allowed only with an `example data` tag per 01_theme §6).

### Voice (`script.txt`)

| # | Line | claim | Verdict | Basis |
|---|---|---|---|---|
| V1 | 1 | "Reverse engineer any video." | T | facts 7 (repo description) |
| V2 | 2 | "Shot by shot." | T | facts 7 |
| V3 | 3 | "Completely free." | **TC** | facts 18: free/no key tools-only, "**only video generation costs money**"; reel then shows a GENERATE column. No condition on screen. |
| V4 | 4 | "It's called REA video." | TC | repo is `rea-video` (facts 8); screen writes **REA video** with no hyphen and no lineage line, so it reads as the older REA project (facts 19) |
| V5 | 5 | "Give it a **link**," | **F** | **no facts/research row supports URL ingest.** Documented input is a local path `/path/to/video.mp4` (facts 9, research 43–47); `decompose ref.mp4` (research 79). The reel draws an `instagram.com/reel/…` field + "Break down" button, and research 73 says it is "an agent workflow, **not a GUI app**". Only claim in the script with zero support. |
| V6 | 6 | "cuts the video into shots" | T | facts 12–13 |
| V7 | 7 | "filmed, AI-generated, or built in code" | TC | 3 of **11** labels (facts 12); the "11 labels" line covers it |
| V8 | 8 | "Every caption and its timing" | T | facts 13 (~0.1 s) |
| V9 | 8 | "every cut" | T | facts 13 |
| V10 | 8 | "the BPM" | T | facts 13 |
| V11 | 8 | "every **sound effect**" | **TC → weak** | facts 13 gives ±0.2 s placement, but research 125: tools-only SFX ≈ random ("精度约 0.2"), the full list needs a VLM |
| V12 | 9 | "for every shot, a prompt" | **TC** | research 128: prompts arrive "**with a vision model configured**" — i.e. not in the free/offline mode V3 claims |
| V13 | 10–11 | "remake plan: what to film, generate, code" | T | facts 14 |
| V14 | 12 | "Then **it remakes it** with your elements swapped in." | **F as written** | facts 21 (rea-video "doesn't render a video"; capsule-cinema is a separate repo) + research 208 ("**Partly**": AI shots only). Line 23 of facts.md lists "it remakes the video for you" as **do not put on screen**. |
| V15 | 13 | "Comment reverse and I'll send you the link" | ✓ | matches `keyword="REVERSE"` (Reel 517) |

### On screen

| Beat / line | On screen | Verdict | Basis / note |
|---|---|---|---|
| Hook 76, 88 | `instagram.com/reel · 37.7 s`, `00:00 – 00:37` | ILL | borrows the **reference reel's** own length (37.716 s); unlabelled |
| Hook 101 | `8 SHOTS` | ILL | repo cases: 118 / 29 / 12 / 21 / 10 shots (research 230–234); unlabelled |
| Hook 102 | `4 CUTS / s` | **F** | contradicts its own card: 8 shots in 37.7 s = **0.21 cuts/s**. The repo reports **cuts per minute** (research 123). No source. |
| Hook 103 | `122 BPM` | ILL | repo's one real case is 178 BPM (facts 17); unlabelled |
| Hook 115 | `JuneYaooo/rea-video` | T | facts 7 |
| Hook 116, 119 | `12.1k` + `snapshot · 22 nov 2026` | TC | facts 7 = 12,115; correctly a dated snapshot (dialogue: re-pull before render) |
| Hook 117, Name 160 | `apache-2.0` | T | facts 8 |
| Name 156 | `REVERSE-ENGINEER ANY VIDEO` | T | facts 7 |
| Name 158 | `claude plugin install rea-video@rea-video` | **TC** | facts 10: needs `claude plugin marketplace add JuneYaooo/rea-video` **first**; shown alone it fails. Codex variant dropped. |
| Name 160 | `free · runs on your machine` | TC | facts 8, 18 |
| Input 167, 186 | typed Instagram URL, `Break down` button | **ILL + F premise** | see V5; no GUI exists (research 73) |
| Input 189, 204 | `split → 8 shots`, 1.9–34.2 s timecodes | ILL | card carries `example data` ✓ |
| Input 209 | `✓ ffmpeg` | T | facts 9 |
| Input 210 | `python 3.10+` | T | facts 9 |
| Input 211 | `offline` | **TC → misleading** | facts 18 + facts 23 bans "fully offline": first run pulls ~67 MB + ~149 MB; bare `offline` next to `free` reads as the banned claim |
| Input 217–218, Classify 268 | `report.html`, `VIDEO.md` | T | facts 11 |
| Classify 247 | `shot 03 / 08 · 2.4 s` | ILL | unlabelled |
| Classify 248 | `repo eval · 99.6%` | **TC (acceptable)** | facts 15 = holdout **9 clips**, duration-weighted, tools-only; correct source and attribution, but sits beside a single-shot verdict so it reads as per-shot accuracy. research 156: small samples. |
| Classify 255–257 | `.97 / .02 / .01` | ILL | unlabelled confidence values |
| Classify 260 | `✓ sensor noise`, `✓ cadence 30 fps`, `✓ hand motion` | **ILL / invented** | the report separates "what is visible" from "how the tools infer it" (research 88); **"cadence 30 fps" as a detection input appears nowhere** in facts/research |
| Classify 267 | `11 labels` | T | facts 12 |
| Receipts 322 | `human voice · library music` | TC | voice: reported ✓ (research 124). Music **source** call is 2/5 and the repo says it cannot judge AI BGM (research 125, 155) — "library" asserts an unreliable call |
| Receipts 323, Hook 103 | `122 BPM` | ILL | unlabelled in both places |
| Receipts 326–327 | `✓ SRT`, `✓ ASS` | T | facts 13 / research 122 |
| Receipts 328 | `cut ✓ beat ✓ sfx 14` | ILL | "sfx 14" invented |
| Receipts 331 | `8 shots`, `±0.1 s caption timing`, `±0.2 s sfx placement`, `11 shot labels` | ILL / **T / T / T** | facts 13, 12 — the two tolerances and the label count are the only sourced ones |
| Prompt 357–360 | `VIDEO.MD` `for your agent`, `## shot 05 · how: filmed · 2.4 s` | T / ILL | facts 11 (VIDEO.md for your AI); the markdown body is written copy |
| Prompt 378 | `for veo / sora / seedance` | **unsupported** | facts/research name **no** video model; the only models named are Gemini/Doubao as *VLM* (research 167). Also contradicts the later "goes through capsule-cinema" |
| Prompt 382, 386 | `8 shots`, `prompt 05 / 08` | ILL | |
| Plan 396–398 | `2 setups`, `1 set · 2 camera positions`, `handheld, 50mm`, `5 clips`, `3.4 s average`, `1 project`, `remotion · 8 cards`, `kinetic type` | ILL | "remotion" is a real output path (facts 14); every number invented |
| Plan 397 | `minimax h3` | **unsupported** | no facts/research row names it; on screen it reads as the model the tool uses |
| Plan 417 | `↓ batch by model limits` | ILL | |
| Remade 474 | `remake runs through its companion · capsule-cinema` | **T** | facts 21 — but 22 px, `#8A8078` on dark, and silent on "separate repo / paid / AI-shots-only" |
| CTA 517, 503 | `github.com/JuneYaooo/rea-video`, `● recreated demo · spec ad · not affiliated with rea-video` | T | facts 7; footer correctly carries the disclaimer |
| Chrome (script 105, 113) | green dot on `free · offline` and `link ready` | TC | 01_theme §5: green **only** for done states (the sanctioned end state is `link sent ✓`) |

**Illustrative labelling — the specific problem.** 01_theme §6: illustrative content "carries an `example data` tag".
Only two tags exist: `example data` (Reel 212, **21 px, far right of an unrelated tag row**) and `example · counts vary`
(Reel 428, **20 px**, on the summary strip, 340 px below the three big numbers it qualifies). **Unlabelled illustrative
numbers that a viewer will read as facts:** `8 SHOTS · 4 CUTS/s · 122 BPM` (Hook), `shot 03 / 08 · 2.4 s` + `.97/.02/.01`
(Classify), `5 clips · 2 setups · 1 project` (Plan, only the distant strip tag), all of Receipts' lane counts, and
`8 shots / prompt 05 / 08` in Prompt. `4 CUTS / s` is not merely illustrative — it is contradicted by its own card.

---

## 2. Overclaim check — "with your elements swapped in"

The build: voice V14 ("Then it **remakes it** with your elements swapped in"), a 230 px `Remade` headline over
`SAME PACING · YOUR PRODUCT` (Reel 456–467), two phones `ORIGINAL → YOURS`, and one 22 px dark-grey mono line
`remake runs through its companion · capsule-cinema` (Reel 474). The line is 80 px above the footer, at the minimum
type size, in `#8A8078` on `#191512` — the least legible text in the reel, placed on the one claim that needs reading.

**Judgement: the on-screen combination overclaims.** Reasons, all from facts.md:
- facts 23 bans "it remakes the video for you"; V14 + `Remade` is that claim in the owner's voice and 230 px of type.
- facts 21: rea-video only *plans*. capsule-cinema is a **separate Apache-2.0 repo** with its own venv — not something
  the plugin install on the name beat gets you.
- research 208: "Partly" — only **AI shots** are generated and re-placed; live shots are yours to film, code shots are
  written as a Remotion project. The beat shows a whole video becoming "YOURS".
- research 169: generation is **billed**. The reel says "completely free" 18 s earlier, and "capsule-cinema" reads as a
  feature of the tool, not a paid second install.
The mono note rescues *attribution* but not the claim: a viewer who can read it still learns "another repo", not
"only some shots, and it costs money".

**Change this:** keep the A/B visual and the headline, but
1. voice 12 → "Then its companion remakes the **AI shots** — you film and code the rest."
2. replace the mono note with two lines at **26 px**, `#A89C91`:
   `AI shots → capsule-cinema · separate repo · paid` / `live shots you film · code shots your agent writes`
3. put the required **`paid add-on`** tag (03 §1: "even when the voice says free") on the `GENERATE` column (Reel 397)
   and next to `minimax h3`.
If the owner insists on the reference's exact line, it must at minimum not be the last word on the beat — the two
conditions above have to be on screen for the same duration.

---

## 3. Coverage vs the reference

(The brief says "seven jobs" but lists nine; auditing the nine.)

| # | Reference job (its lines) | Status | Note |
|---|---|---|---|
| 1 | Hook + proof-of-work at frame 1 | **covered, weakened** | at t=0 the right half of the player card is an empty 2×2 grid (thumbs pop at 0.14 s, Reel 92) while `8 SHOTS · 4 CUTS/s · 122 BPM` is already on screen (Reel 100–104): the numbers arrive before the thing they count. The reference showed the finished result first, then explained. |
| 2 | Name it / prove it's real | **covered** | salmon beat, `REA video`, install pill, `apache-2.0 · free`. Stars moved to the hook — fine. Install line incomplete (§1). |
| 3 | Input → automatic output | **covered structurally, wrong premise** | the URL field is the unsupported claim (V5) and the app chrome does not exist (research 73). The *job* (one input, output appears) is legible. |
| 4 | Classification (filmed / AI / code) | **covered** | 3 horizontal rows instead of 3 columns; keeps 3 of 11 labels plus an explicit `11 labels` count. Full-salmon moved from classification to the name beat — sanctioned by 01_theme §7. |
| 5 | Receipts (captions / cuts / beats / SFX) | **partial** | lanes, ±tolerances, SRT/ASS all present, but **no music or voice lane and no scrubbing playhead** — a static dark card for **4.4 s**, the longest dwell in the reel. The reference held this beat longest *because the playhead moved*; here only 8+10+9 ticks pop in the first 1.8 s. Comprehension survives (lane names carry it); the "it sees time" feeling does not. |
| 6 | Per-shot prompt | **covered** | typing + caret + `✓ copy prompt` + VIDEO.MD echo, keyed to words 53–56. |
| 7 | Remake plan | **covered; signature move dropped** | three cards FILM / GENERATE / CODE + summary strip. The reference's **0.6–1.1 s blank-card hold before the build** (it called this its best rhythm trick, reference 88) is gone — the cards pop in at `end0 − 0.3`. Costs pacing, not comprehension. |
| 8 | A/B remake proof | **partial — and this is where it matters** | phones, border accent on "swapped" ✓, but the aligned cut-strip ticks that *prove* identical rhythm are dropped and replaced by the words `SAME PACING` (Reel 456). The one claim that needed demonstration is asserted, in 28 px mono, on the beat that also carries the biggest caveat in the smallest type. **This drop matters**: it is the only job in the reference that produced evidence rather than description, and its removal is what lets V14 stand unchallenged. |
| 9 | CTA | **covered** | `Wipe` → `KeywordCta`, keyword `REVERSE` (so the comment word and the spoken word match), `link sent ✓ · github.com/JuneYaooo/rea-video`, one more commenter. |

**Also dropped, not one of the nine:** the REA-lineage beat (reference S3, `morluto/rea`). Not a comprehension blocker,
but the name `REA video` without it is ambiguous with the older REA project; the footer says "not affiliated" and
never says "inspired by morluto/rea" (facts 19, safe phrasing available). One mono line in the name beat closes it.

---

## 4. House-rule violations (01_theme, 04_motion)

**Type below the 22 px floor (01 §2, "never smaller than 22 px") — 9 instances.**
`Reel.tsx:45` 18 px (thumb `S01`) · `:205` 19 px (shot timecodes) · `:334` 19 px (the four stat captions
`shots / caption timing / sfx placement / shot labels`) · `:212` 21 px (`example data`) · `:358` 20 px (`for your agent`)
· `:416` 21 px (Plan tag line) · `:417` 21 px (`↓ batch by model limits`) · `:428` 20 px (`example · counts vary`)
· `:445` 20 px (phone timecode). The two **`example` tags are the ones that must be legible** — they are the reel's
licence to print invented numbers.

**Accent hue (01 §1, "no second accent hue").** Salmon + green-for-✓ is respected everywhere except the drawn
thumbnails: `Reel.tsx:22` uses a **purple** gradient `#3A2A34→#201722` (AI-ish) and a **cool slate** `#2B2F33→#171B1E`
(code-ish). Small and dark, but they are a second hue family on the one element that repeats in every beat.
Fix: warm-grey both to stay in palette.

**Green overuse (01 §5 "green dot only for done states").** `script.tsx:105` `free · offline` and `:113` `link ready`
both carry a green dot; the sanctioned end state is `link sent ✓`. `:108` `classified` green is fine.

**Headroom (01 §3, text inside y 190–1680).** No violation found. Lowest text is the Remade caveat at y 1560 (+22 px
≈ 1582), 58 px above the footer at 1640; headline 246–486 via the kit; nothing above 190.

**Footer (01 §3).** Compliant — `Reel.tsx:503` uses `Chrome endFooter` from `A.cta`, 22 px, merging the credit into
the footer instead of stacking it (04 §5 collision rule respected).

**Marks (01 §4).** Compliant — 23 blocks / 92 words, avg 4.0 words, longest 38 chars (`then tells you if each one was
filmed,`), ≤2 marks per block (block 32–36 carries box + chip, allowed), marks land on their last word via the kit.

**Beats (01 §7).** Exactly one full-salmon beat (`script.tsx:100`, 3.68→4.84 s) and one full-dark beat (`:101`,
19.8→22.14 s). No second of either. ✓

**Moves (04 §1–3: every scene ends in a move; no crossfades).** All handoffs are moves — whip (`Reel 177`),
fly-up (`287`), rise (`354`), slide (`406`), salmon wipe (`516`) — **except one**:
`Plan` exits by `opacity 1 − out·0.9` + `scale 1.12` (`Reel 403, 406`) while `Remade` fades a full-frame `DarkBg` in
over it (`Reel 453, 463`). Paper→dark is a **0.26 s opacity dissolve** — the ruled-out "calm crossfade" (04 §4–5),
missing the approved **"push into the phone, lights out"** recipe. Also: 04 §5's "a scene element visible before its
word" is clean, but the Hook's stat row (`Reel 100`) is readable at frame 0 while the grid it describes is empty — the
"half the frame empty" symptom, 0.14 s long.

---

## 5. Top 5 fixes (impact order)

1. **"Give it a link" + the typed `instagram.com/reel/…` field are unsupported** — documented input is a local file
   path (facts 9); change the line to the file and the field to `/path/to/video.mp4`, or verify URL ingest before render.
2. **"completely free" + `offline` tag against a `GENERATE minimax h3` column with no `paid add-on` tag** — 03 §1
   requires the tag even when the voice says free; drop `offline` (facts 23) and tag the paid column.
3. **The remake beat overclaims** — voice "it remakes it" + `Remade` is facts 23's banned line while the only caveat is
   22 px at the bottom; rewrite the line and put "AI shots only · separate repo · paid" on screen at ≥26 px.
4. **`4 CUTS / s` is contradicted by its own card** (8 shots / 37.7 s = 0.21 cuts/s; the repo reports cuts/min) — fix
   the unit, and tag the hook's `8 SHOTS · 122 BPM`, the classify confidences and the plan counts as illustrative.
5. **Nine sub-22 px texts, including both `example` tags** — raise `:334` 19→24, `:205` 19→22, `:45` 18→22,
   `:212` 21→24, `:428` 20→24, `:358/:416/:417/:445` 20–21→22.

*Also wrong, just outside the top five:* words/s 3.87 vs ~3.0 (03 §2); the install pill shows only the second of the
two required commands (facts 10); `minimax h3` and `for veo / sora / seedance` name models no source names; Plan→Remade
is a dissolve (04 §5).
