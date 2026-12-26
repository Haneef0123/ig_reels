import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

/**
 * remotion_test — the one file tied to the script. Every picture and sound event is keyed to a word index.
 *
 *  0 This  1 entire  2 reel  3 was  4 made  5 with  6 React  7 code.
 *  8 It's  9 called  10 Remotion,  11 and  12 it  13 has  14 70K+  15 stars  16 on  17 GitHub.
 * 18 It's  19 free  20 for  21 creators  22 and  23 tiny  24 teams,  25 but  26 bigger  27 companies  28 need  29 a  30 licence.
 * 31 Comment  32 VIDEO  33 and  34 I'll  35 send  36 you  37 the  38 link.
 */
export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

export const KEYWORD = "VIDEO";

export const A = {
  react: ws(6),
  called: ws(9),
  name: ws(10),
  stars: ws(14),
  github: ws(17),
  free: ws(18), // licence card whips in
  freeW: ws(19),
  creators: ws(21),
  tiny: ws(23),
  but: ws(25),
  companies: ws(27),
  licence: ws(30),
  cta: ws(31), // "Comment"
  slam: ws(32), // the keyword
  send: ws(35),
  end: DURATION,
};

export const HB: number[] = [0, 8, 11, 14, 18, 25, 31]; // 11–17 as one block ran to 3 lines (chip padding)
export const MARKS: Mark[] = [
  { a: 6, b: 7, k: "chip" },
  { a: 10, b: 10, k: "box" },
  { a: 14, b: 15, k: "chip" },
  { a: 19, b: 19, k: "chip" },
  { a: 30, b: 30, k: "box" },
  { a: 32, b: 32, k: "chip" },
  { a: 38, b: 38, k: "box" },
];
export const KEY = new Set<number>([17, 27]);

/** One salmon beat (the name), no dark beat in this short test reel. */
export const salmonW = (t: number) => ramp(t, A.called - 0.08, A.called + 0.18) * (1 - ramp(t, A.free - 0.3, A.free - 0.04));
export const darkW = (t: number) => 0 * t;

export const CHROME: ChromeRow[] = [
  [0, "GITHUB · REPO", "v4.0.545", false],
  [A.called - 0.05, "THE NAME", "70K+ stars", false],
  [A.free - 0.2, "THE LICENCE", "read the terms", false],
  [A.cta - 0.05, "COMMENT", "link ready", true],
];

export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.28 }, // repo card drifts in
  ...Array.from({ length: 8 }, (_, i) => ({ t: 0.3 + i * 0.18, sfx: "type_tick", vol: 0.15, len: 0.2 })), // code typing
  { t: A.react - 0.05, sfx: "pop_small", vol: 0.28 }, // React tag
  { t: A.called - 0.5, sfx: "swipe", vol: 0.3 }, // title highlight draws
  { t: A.called - 0.44, sfx: "whoosh_fast", vol: 0.48 }, // push into the title → salmon
  { t: A.name + 0.1, sfx: "pop", vol: 0.3 }, // selection box lands
  { t: A.stars - 0.05, sfx: "pop", vol: 0.34 }, // stars pill
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.stars + i * 0.1, sfx: "type_tick", vol: 0.14, len: 0.2 })), // counter
  { t: A.github - 0.05, sfx: "pop_small", vol: 0.26 }, // npx pill
  { t: A.free - 0.4, sfx: "whoosh_fast", vol: 0.46 }, // whip-pan to the licence card
  { t: A.freeW - 0.05, sfx: "pop", vol: 0.3 }, // free row
  { t: A.creators - 0.02, sfx: "click", vol: 0.34 }, // who line
  { t: A.but - 0.05, sfx: "swipe", vol: 0.3 }, // company row slides in
  { t: A.companies - 0.02, sfx: "impact", vol: 0.32 }, // paid stamp
  { t: A.slam - 0.5, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe into the end card
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 },
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.slam - 0.26 + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })),
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 },
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 },
  { t: we(WORDS.length - 1) + 0.06, sfx: "sting", vol: 0.4 },
];

export const VOICE: string | undefined = "remotion_test/voiceover.mp3";
export const BED: { file: string; vol: number } | undefined = undefined;
export const LINK = "remotion-dev/remotion";
