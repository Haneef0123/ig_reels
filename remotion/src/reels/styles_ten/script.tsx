import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

/**
 * STYLES × haneefbuilds — one rocket, ten art styles. Same words behind all three versions; only the picture differs.
 * Word indices (0-based, script order):
 *
 *   0 Claude 1 can 2 animate 3 anything.
 *   4 One 5 rocket, 6 ten 7 art 8 styles.
 *   9 Blueprint. 10 Paper 11 cutout. 12 Neon. 13 Isometric. 14 Watercolor. 15 ASCII 16 code.
 *  17 Stained 18 glass. 19 Glass. 20 Notebook 21 doodle. 22 Sticker.
 *  23 Same 24 prompt, 25 ten 26 times. 27 Only 28 the 29 style 30 changes.
 *  31 Every 32 frame 33 you 34 just 35 saw 36 is 37 code.
 *  38 Comment 39 styles 40 and 41 I'll 42 send 43 you 44 all 45 ten 46 prompts.
 */

/** Name words as [first, last] so a two-word name spans both. */
export const STYLE_RANGES: [number, number][] = [
  [9, 9],
  [10, 11],
  [12, 12],
  [13, 13],
  [14, 14],
  [15, 16],
  [17, 18],
  [19, 19],
  [20, 21],
  [22, 22],
];

/** Headline blocks: first word index of each on-screen phrase. */
export const HB = [0, 4, 9, 10, 12, 13, 14, 15, 17, 19, 20, 22, 23, 27, 31, 36, 38, 44];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 2, b: 3, k: "box" },
  { a: 6, b: 6, k: "chip" },
  { a: 9, b: 9, k: "chip" },
  { a: 10, b: 11, k: "chip" },
  { a: 12, b: 12, k: "chip" },
  { a: 13, b: 13, k: "chip" },
  { a: 14, b: 14, k: "chip" },
  { a: 15, b: 16, k: "chip" },
  { a: 17, b: 18, k: "chip" },
  { a: 19, b: 19, k: "chip" },
  { a: 20, b: 21, k: "chip" },
  { a: 22, b: 22, k: "chip" },
  { a: 25, b: 25, k: "chip" },
  { a: 30, b: 30, k: "box" },
  { a: 37, b: 37, k: "box" },
  { a: 39, b: 39, k: "chip" },
];
/** Ink (emphasis) words outside the marks. */
export const KEY = new Set([1, 5, 7, 8, 24, 27, 29, 31, 35, 36, 41, 46]);

/** Scene anchors (seconds). */
export const A = {
  hook: ws(0),
  one: ws(4),
  ten: ws(6),
  first: ws(9), // Blueprint — the first style beat
  style: (i: number) => ws(STYLE_RANGES[i][0]),
  styleEnd: (i: number) => (i + 1 < 10 ? ws(STYLE_RANGES[i + 1][0]) : ws(23)),
  same: ws(23),
  times: ws(25),
  only: ws(27),
  changes: ws(30),
  every: ws(31),
  code: ws(37),
  cta: ws(38),
  slam: ws(39),
  send: ws(42),
  last: we(46),
  end: DURATION,
};

/** Background theme weights: salmon for the ten-up grid, dark for the code line. */
export const salmonW = (t: number) => ramp(t, A.same - 0.16, A.same + 0.1) * (1 - ramp(t, A.every - 0.24, A.every - 0.02));
export const darkW = (t: number) => ramp(t, A.every - 0.22, A.every + 0.04) * (1 - ramp(t, A.cta - 0.18, A.cta + 0.02));

/** Scene chrome: [mono tag, status pill, pill dot is green?] switching at these times. */
export const CHROME: ChromeRow[] = [
  [0, "THE DEMO", "rendering", false],
  [A.one - 0.05, "THE ROCKET", "1 subject", false],
  ...([0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const).map((i) => [A.style(i) - 0.05, "THE STYLES", `style ${i + 1}/10`, false] as ChromeRow),
  [A.same - 0.05, "TEN OF THEM", "10/10", true],
  [A.every - 0.05, "THE CODE", "written by AI", false],
  [A.cta - 0.05, "COMMENT", "prompts ready", true],
];

/**
 * Sound design: one cue per picture event, placed from the same anchors as the picture.
 * The ten style flips are the rhythm section: every one gets a whoosh + a click, and the art lands on its word.
 */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.3 },
  ...Array.from({ length: 7 }, (_, i) => ({ t: 0.22 + i * 0.09, sfx: "type_tick", vol: 0.13, len: 0.2 })), // sketch drawing itself
  { t: A.ten - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.first - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // sketch flips into the first style
  { t: A.first - 0.02, sfx: "click", vol: 0.42 },
  ...([1, 2, 3, 4, 5, 6, 7, 8, 9] as const).map((i) => ({ t: A.style(i) - 0.26, sfx: "whoosh_fast", vol: 0.4 })), // each flip
  ...([1, 2, 3, 4, 5, 6, 7, 8, 9] as const).map((i) => ({ t: A.style(i) + 0.02, sfx: "click", vol: 0.38 })),
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ({ t: A.same + 0.1 + k * 0.05, sfx: "pop_small", vol: 0.2 })), // ten thumbs
  { t: A.same - 0.28, sfx: "whoosh_fast", vol: 0.44 },
  { t: A.times - 0.02, sfx: "impact", vol: 0.3 },
  { t: A.every - 0.3, sfx: "whoosh_fast", vol: 0.5 }, // push into the grid, lights out
  { t: A.code - 0.02, sfx: "impact", vol: 0.4 },
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.code + 0.14 + i * 0.07, sfx: "type_tick", vol: 0.16, len: 0.2 })), // code typing
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the keyword, never on it
  { t: A.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.cta + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })), // STYLES typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // slam kept low: the keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 },
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** Music: owned bed reused from an earlier reel, ducked under the voice. */
export const BED = { file: "styles_ten/music/bed.wav", vol: 0.34 };
export const VOICE = "styles_ten/voiceover.mp3";
