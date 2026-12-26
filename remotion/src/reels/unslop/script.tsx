import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[], 1.0);

export const KEYWORD = "UNSLOP";

/**
 * unslop × haneefbuilds — the reference reel's story (a free anti-AI-slop design skill that rebuilds a vibecoded
 * screen in nine passes) rebuilt in the house look, ~29.7 s, no talking head. Facts checked 2026-11-23
 * (reels/unslop/facts.md): heydamir/unslop, 20,373 stars, 1,246 forks, CC BY 4.0, nine passes in the repo's order.
 *
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *  0 Your 1 app 2 looks 3 like 4 AI 5 built 6 it. 7 And 8 everyone 9 can 10 tell.
 *  11 It's 12 the 13 purple 14 gradient, 15 the 16 glow, 17 the 18 emoji 19 labels.
 *  20 This 21 dashboard 22 has 23 all 24 three.
 *  25 So 26 I 27 pointed 28 unslop 29 at 30 it.
 *  31 It's 32 a 33 free 34 skill 35 for 36 Claude 37 Code 38 and 39 Codex.
 *  40 Twenty 41 thousand 42 stars 43 on 44 GitHub.
 *  45 It 46 audits 47 every 48 tell 49 first.
 *  50 Then 51 it 52 picks 53 one 54 design 55 direction 56 that 57 fits 58 the 59 product.
 *  60 Then 61 it 62 rebuilds 63 the 64 screen 65 in 66 nine 67 passes.
 *  68 Spacing. 69 Color. 70 Icons. 71 Copy. 72 Type. 73 Layout. 74 Details. 75 Visuals. 76 Motion.
 *  77 Same 78 app. 79 Designed.
 *  80 Comment 81 unslop 82 and 83 I'll 84 send 85 you 86 the 87 link.
 */

/** Headline blocks: first word index of each on-screen phrase (≤ ~45 chars so the type stays big). */
export const HB = [0, 7, 11, 15, 20, 25, 31, 35, 40, 45, 50, 56, 60, 68, 71, 74, 77, 80];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 4, b: 4, k: "chip" }, // AI
  { a: 8, b: 8, k: "chip" }, // everyone
  { a: 13, b: 14, k: "chip" }, // purple gradient
  { a: 23, b: 24, k: "box" }, // all three.
  { a: 33, b: 33, k: "chip" }, // free
  { a: 36, b: 37, k: "box" }, // Claude Code
  { a: 44, b: 44, k: "chip" }, // GitHub.
  { a: 46, b: 46, k: "chip" }, // audits
  { a: 54, b: 55, k: "chip" }, // design direction
  { a: 66, b: 67, k: "chip" }, // nine passes
  { a: 79, b: 79, k: "box" }, // Designed.
  { a: 81, b: 81, k: "chip" }, // unslop (the keyword)
  { a: 87, b: 87, k: "box" }, // link.
];
/** Ink (emphasis) words outside the marks. */
export const KEY = new Set<number>([2, 5, 19, 30, 34, 47, 48, 57, 62, 64, 72, 75, 78]);

/** Word anchors (seconds). */
export const A = {
  hook: 0,
  everyone: ws(8),
  tells: ws(11),
  purple: ws(13),
  glow: ws(16),
  emoji: ws(18),
  three: ws(20),
  so: ws(25),
  name: ws(28),
  install: ws(31),
  freed: ws(33),
  claude: ws(36),
  code: ws(37),
  codex: ws(39),
  twenty: ws(40),
  stars: ws(42),
  github: ws(44),
  audit: ws(45),
  audits: ws(46),
  first: ws(49),
  then: ws(50),
  picks: ws(52),
  one: ws(53),
  design: ws(54),
  direction: ws(55),
  fits: ws(57),
  product: ws(59),
  rebuilds: ws(62),
  nine: ws(66),
  passes: ws(67),
  list: ws(68),
  spacing: ws(68),
  color: ws(69),
  icons: ws(70),
  copyw: ws(71),
  typew: ws(72),
  layout: ws(73),
  details: ws(74),
  visuals: ws(75),
  motion: ws(76),
  same: ws(77),
  designed: ws(79),
  cta: ws(80),
  slam: ws(81),
  send: ws(84),
  last: we(87),
  end: DURATION,
};

/** Scene boundaries (seconds) — each scene exits in the move that becomes the next one. */
export const S = {
  hook: 0,
  tells: A.everyone - 0.16, // 1.86 — push into the screen, then the redlines
  three: A.three - 0.22, // 6.08 — the tell cards fly up, the 3/3 card rises
  name: A.so + 0.22, // 8.30 — push into the title → full salmon
  install: A.install - 0.06, // 9.62 — the salmon panel becomes the terminal
  repo: A.twenty - 0.08, // 11.84 — fly-up to the repo card
  audit: A.audit - 0.22, // 13.42 — the repo card collapses into the audit sheet
  direction: A.then - 0.22, // 15.10 — audit rows fly up, the direction card rises
  passes: 17.72, // fixed: the grid grows as the direction card folds, before "Then it rebuilds" (17.92)
  list: A.list - 0.2, // 20.12 — camera pushes into the grid while the tiles tick
  same: A.same - 0.22, // 25.42 — the grid collapses into the before/after card
  dark: A.designed - 0.26, // 26.06 — push into the after panel, lights out
  cta: A.cta - 0.3, // 26.62 — salmon diagonal wipe into the CTA
};

/** Background theme weights: 0 = paper; salmon for the name beat, dark for the payoff. */
export const salmonW = (t: number) => ramp(t, S.name + 0.24, S.name + 0.54) * (1 - ramp(t, S.install - 0.3, S.install - 0.04));
export const darkW = (t: number) => ramp(t, S.dark + 0.1, S.dark + 0.3) * (1 - ramp(t, S.cta + 0.28, S.cta + 0.42));

/** Scene chrome: [time, mono tag, status pill, pill dot is green?] switching with each beat. */
export const CHROME: ChromeRow[] = [
  [0, "THE SCREEN", "before", false],
  [S.tells, "THE AUDIT", "4 signs", false],
  [S.three, "THE AUDIT", "3 of 3", false],
  [S.name, "THE NAME", "free · open source", false],
  [S.install, "INSTALL", "auditing", false],
  [S.repo, "GITHUB", "20,373 stars", true],
  [S.audit, "THE AUDIT", "6 signs", false],
  [S.direction, "THE DIRECTION", "one direction", false],
  [S.passes, "NINE PASSES", "0 / 9", false],
  [A.list, "NINE PASSES", "ticking", false],
  [A.motion + 0.2, "NINE PASSES", "9 / 9", true],
  [S.same, "THE PAYOFF", "after", true],
  [S.cta, "COMMENT", "link ready", true],
];

/** Camera: [t, scale, dx, dy] — never settles; gentle drift on top of the scenes' own moves. */
export const CAM = [
  [0, 1.0, 0, 0],
  [S.tells, 1.035, -12, 4],
  [S.three, 1.02, 8, -2],
  [S.name, 1.045, -6, 2],
  [S.install, 1.02, 10, -4],
  [S.repo, 1.035, -8, -6],
  [S.audit, 1.02, 6, -4],
  [S.direction, 1.03, -6, -8],
  [S.passes, 1.04, 4, -6],
  [S.same, 1.015, 0, -2],
  [S.dark, 1.0, 0, 0],
  [S.cta, 1.01, 0, 0],
  [A.end, 1.035, -6, -10],
] as [number, number, number, number][];

/** Sound design: every cue sits on a picture event; the picture sits on the same word. */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.3 }, // the ugly screen rises in
  { t: A.name - 0.02, sfx: "pop_small", vol: 0.22 }, // the "AI built it" chip lands
  { t: S.tells - 0.02, sfx: "whoosh_fast", vol: 0.46 }, // push into the screen
  { t: A.everyone + 0.02, sfx: "pop", vol: 0.3 }, // redline 1
  { t: A.everyone + 0.36, sfx: "pop_small", vol: 0.24 }, // redline 2
  { t: A.everyone + 0.66, sfx: "pop_small", vol: 0.24 }, // redline 3
  { t: A.everyone + 0.96, sfx: "pop_small", vol: 0.22 }, // redline 4
  { t: S.three - 0.34, sfx: "whoosh_fast", vol: 0.44 }, // the tell cards fly up
  { t: A.purple - 0.02, sfx: "swipe", vol: 0.28 }, // card-to-card pan 1
  { t: A.glow - 0.02, sfx: "swipe", vol: 0.26 }, // pan 2
  { t: A.emoji - 0.02, sfx: "swipe", vol: 0.26 }, // pan 3
  { t: A.three - 0.02, sfx: "impact", vol: 0.3 }, // 3/3 lands
  { t: A.three + 0.16, sfx: "pop_small", vol: 0.22 },
  { t: A.three + 0.34, sfx: "pop_small", vol: 0.22 },
  { t: A.three + 0.52, sfx: "pop_small", vol: 0.22 },
  { t: S.name - 0.16, sfx: "whoosh_fast", vol: 0.5 }, // push into the title → full salmon
  { t: A.name - 0.02, sfx: "impact", vol: 0.4 }, // the name slams
  { t: A.name + 0.2, sfx: "pop_small", vol: 0.26 }, // the selection corners
  { t: A.name + 0.42, sfx: "pop", vol: 0.28 }, // free · CC BY 4.0 pill
  { t: S.install - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // salmon → terminal
  { t: A.install + 0.08, sfx: "click", vol: 0.4 }, // the cursor
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.install + 0.18 + i * 0.058, sfx: "type_tick", vol: 0.14, len: 0.2 })), // /unslop this dashboard
  { t: A.claude - 0.02, sfx: "ding", vol: 0.26 }, // ✓ Claude Code
  { t: A.codex - 0.02, sfx: "pop_small", vol: 0.22 }, // Codex chip
  { t: S.repo - 0.36, sfx: "whoosh_fast", vol: 0.46 }, // fly-up to the repo
  { t: A.stars - 0.02, sfx: "impact", vol: 0.34 }, // the star row lands
  ...Array.from({ length: 7 }, (_, i) => ({ t: A.stars + 0.1 + i * 0.062, sfx: "type_tick", vol: 0.12, len: 0.2 })), // 20,373 counts up
  { t: A.github - 0.02, sfx: "ding", vol: 0.3 }, // CC BY 4.0 · free
  { t: S.audit - 0.34, sfx: "whoosh_soft", vol: 0.4 }, // repo collapses into the audit
  { t: A.audits - 0.02, sfx: "click", vol: 0.42 }, // the scan starts
  { t: A.audits + 0.1, sfx: "pop_small", vol: 0.2 },
  { t: A.audits + 0.24, sfx: "pop_small", vol: 0.2 },
  { t: A.audits + 0.38, sfx: "pop_small", vol: 0.2 },
  { t: A.audits + 0.52, sfx: "pop_small", vol: 0.2 },
  { t: A.audits + 0.66, sfx: "pop_small", vol: 0.2 },
  { t: A.first - 0.02, sfx: "ding", vol: 0.28 }, // 6 signs found
  { t: S.direction - 0.3, sfx: "whoosh_fast", vol: 0.44 }, // rows fly up, direction card rises
  { t: A.picks - 0.02, sfx: "pop", vol: 0.26 }, // direction card lands
  { t: A.design - 0.02, sfx: "pop_small", vol: 0.22 }, // character line
  { t: A.direction - 0.02, sfx: "pop_small", vol: 0.22 }, // world line
  { t: A.fits - 0.02, sfx: "pop_small", vol: 0.2 }, // signature line
  { t: S.passes - 0.34, sfx: "whoosh_fast", vol: 0.48 }, // push into the 3×3 grid
  { t: A.rebuilds + 0.04, sfx: "impact", vol: 0.32 }, // the grid lands
  { t: A.spacing - 0.02, sfx: "click", vol: 0.34 },
  { t: A.color - 0.02, sfx: "click", vol: 0.3 },
  { t: A.icons - 0.02, sfx: "click", vol: 0.3 },
  { t: A.copyw - 0.02, sfx: "click", vol: 0.3 },
  { t: A.typew - 0.02, sfx: "click", vol: 0.3 },
  { t: A.layout - 0.02, sfx: "click", vol: 0.3 },
  { t: A.details - 0.02, sfx: "click", vol: 0.3 },
  { t: A.visuals - 0.02, sfx: "click", vol: 0.3 },
  { t: A.motion - 0.02, sfx: "click", vol: 0.34 },
  { t: A.motion + 0.12, sfx: "ding", vol: 0.3 }, // 9/9 fixed
  { t: S.same - 0.34, sfx: "whoosh_fast", vol: 0.44 }, // the grid collapses into the split card
  { t: A.same - 0.02, sfx: "pop", vol: 0.28 }, // same app.
  { t: S.dark - 0.02, sfx: "whoosh_fast", vol: 0.44 }, // push into the after panel
  { t: A.designed - 0.02, sfx: "impact", vol: 0.44 }, // Designed. lands
  { t: S.cta - 0.46, sfx: "whoosh_fast", vol: 0.5 }, // salmon diagonal wipe into the CTA
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the slam, never on it
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.slam - 0.26 + i * 0.045, sfx: "type_tick", vol: 0.2, len: 0.2 })), // UNSLOP typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // kept low: the spoken keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent ✓
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

export const VOICE: string | undefined = "unslop/voiceover.mp3";
export const BED: { file: string; vol: number } | undefined = { file: "unslop/music/bed.wav", vol: 0.42 };
export const LINK = "github.com/heydamir/unslop";
