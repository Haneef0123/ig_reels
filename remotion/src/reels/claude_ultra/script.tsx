import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[], 2.4);

/**
 * claude_ultra × haneefbuilds — the reference reel's script verbatim (owner, 2026-11-22), house look, no character.
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *  0 Anthropic 1 is 2 giving 3 away 4 six 5 months 6 of 7 Claude 8 Ultra 9 completely 10 free
 * 11 and 12 somehow 13 nobody's 14 talking 15 about 16 it
 * 17 That's 18 their 19 top 20 plan 21 the 22 most 23 usage 24 you 25 can 26 get 27 on 28 Claude
 * 29 Way 30 more 31 messages 32 way 33 more 34 coding 35 and 36 you'll 37 hit 38 limits 39 way 40 less
 * 41 And 42 there's 43 a 44 simple 45 way 46 to 47 get 48 it
 * 49 Comment 50 free 51 and 52 I'll 53 send 54 you 55 the 56 link
 * 57 By 58 the 59 way 60 follow 61 this 62 account 63 for 64 useful 65 AI 66 stuff 67 every 68 day
 */

/** Headline blocks: first word index of each on-screen phrase (≤ ~45 chars so the type stays big). */
export const HB = [0, 4, 9, 11, 13, 15, 17, 21, 24, 29, 32, 35, 39, 41, 49, 57, 60, 63];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 4, b: 5, k: "chip" }, // six months
  { a: 8, b: 8, k: "box" }, // Ultra
  { a: 10, b: 10, k: "box" }, // free (on the salmon beat a chip disappears; a box reads)
  { a: 13, b: 13, k: "box" }, // nobody's
  { a: 19, b: 20, k: "chip" }, // top plan
  { a: 22, b: 23, k: "box" }, // most usage
  { a: 31, b: 31, k: "box" }, // messages
  { a: 34, b: 34, k: "box" }, // coding
  { a: 38, b: 38, k: "chip" }, // limits
  { a: 47, b: 48, k: "box" }, // get it
  { a: 50, b: 50, k: "chip" }, // free (the keyword)
  { a: 60, b: 60, k: "box" }, // follow
];
/** Ink (emphasis) words outside the marks; everything else is the grey lead-in. */
export const KEY = new Set<number>([0, 2, 7, 9, 12, 18, 21, 28, 30, 33, 36, 39, 41, 44, 46, 49, 53, 57, 62, 64, 65, 67, 68]);

/** Scene anchors (seconds). */
export const A = {
  offer: 0,
  six: ws(4),
  ultra: ws(8),
  free: ws(10),
  and: ws(11),
  nobody: ws(13),
  about: ws(15),
  top: ws(19),
  plan: ws(20),
  most: ws(22),
  claude: ws(28),
  way: ws(29),
  messages: ws(31),
  coding: ws(34),
  limits: ws(38),
  less: ws(40),
  simple: ws(44),
  get: ws(47),
  comment: ws(49),
  slam: ws(50),
  send: ws(53),
  follow: ws(60),
  account: ws(62),
  last: we(68),
  end: DURATION,
};

/** Background theme weights: 0 = paper; salmon for the $0 beat, dark for the apply beat. */
export const salmonW = (t: number) => ramp(t, A.free - 0.14, A.free + 0.14) * (1 - ramp(t, A.top - 0.32, A.top - 0.04));
export const darkW = (t: number) => ramp(t, A.simple - 0.3, A.simple + 0.02) * (1 - ramp(t, A.comment - 0.44, A.comment - 0.18));

/** Scene chrome: [time, mono tag, status pill, pill dot is green?] switching with each beat. */
export const CHROME: ChromeRow[] = [
  [0, "THE OFFER", "open now", false],
  [A.free - 0.2, "THE PRICE", "6 months · $0", false],
  [A.top - 0.05, "THE TOP PLAN", "ultra · $200", false],
  [A.way - 0.05, "THE USAGE", "10× pro", false],
  [A.limits - 0.02, "THE LIMITS", "checked", true],
  [A.simple - 0.05, "THE CATCH", "apply", false],
  [A.comment - 0.3, "COMMENT", "link ready", true],
];

/** Camera: [t, scale, dx, dy] — never settles; gentle drift on top of the scenes' own moves. */
export const CAM = [
  [0, 1.0, 0, 0],
  [A.free, 1.03, -10, 8],
  [A.top, 1.01, 8, -6],
  [A.way, 1.035, 12, -10],
  [A.simple, 1.03, 0, -10],
  [A.comment, 1.01, 0, 0],
  [A.end, 1.022, -6, -16],
] as [number, number, number, number][];

/** Sound design: every cue sits on a picture event; the picture sits on the same word. */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.3 }, // the pricing card rises in (covers the "top plan" tag at 0.36 too)
  { t: A.six - 0.02, sfx: "pop", vol: 0.34 }, // the 6-month strip lands
  ...Array.from({ length: 5 }, (_, i) => ({ t: A.six + 0.06 + i * 0.06, sfx: "type_tick", vol: 0.15, len: 0.2 })), // FEB→JUN snap in, one tick per tile
  { t: A.six + 0.46, sfx: "pop_small", vol: 0.26 }, // the "6" badge + the three reward tags land
  { t: A.ultra - 0.02, sfx: "pop_small", vol: 0.26 }, // Ultra box ticks
  { t: A.free - 0.8, sfx: "swipe", vol: 0.32 }, // the strike runs through $200
  { t: A.free - 0.55, sfx: "pop", vol: 0.3 }, // the salmon $0 chip lands
  { t: A.free - 0.34, sfx: "whoosh_fast", vol: 0.5 }, // push into the price
  { t: A.free - 0.02, sfx: "impact", vol: 0.44 }, // $0 slams into the salmon beat
  { t: A.nobody - 0.02, sfx: "pop", vol: 0.32 }, // nobody's talking sticker
  { t: A.nobody + 0.18, sfx: "click", vol: 0.34 }, // its selection corners snap
  { t: A.top - 0.38, sfx: "whoosh_fast", vol: 0.46 }, // salmon frame collapses into the Ultra row
  { t: A.top - 0.02, sfx: "pop", vol: 0.36 },
  { t: A.plan - 0.02, sfx: "pop_small", vol: 0.28 }, // top plan tag
  { t: A.most - 0.02, sfx: "swipe", vol: 0.3 }, // usage pill
  { t: A.way - 0.34, sfx: "whoosh_fast", vol: 0.44 }, // push into Ultra → usage card
  ...Array.from({ length: 3 }, (_, i) => ({ t: A.way + 0.04 + i * 0.07, sfx: "type_tick", vol: 0.16, len: 0.2 })), // bars
  { t: A.messages - 0.02, sfx: "pop", vol: 0.32 },
  { t: A.coding - 0.02, sfx: "pop", vol: 0.32 },
  { t: A.limits - 0.02, sfx: "impact", vol: 0.34 }, // the meter stops short
  { t: A.limits + 0.16, sfx: "ding", vol: 0.3 }, // limit not hit ✓
  { t: A.simple - 0.36, sfx: "whoosh_fast", vol: 0.46 }, // push into 20×, lights out
  { t: A.simple - 0.04, sfx: "impact", vol: 0.5 }, // APPLY. slams
  { t: A.simple + 0.2, sfx: "pop_small", vol: 0.24 }, // the salmon full stop lands (dot, not a checklist)
  { t: A.simple + 0.26, sfx: "type_tick", vol: 0.16, len: 0.2 }, // the two mono program facts type in
  { t: A.comment - 0.46, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe into the end card
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the slam, never on it, full file
  ...Array.from({ length: 3 }, (_, i) => ({ t: A.slam - 0.2 + i * 0.06, sfx: "type_tick", vol: 0.2, len: 0.2 })), // FREE typed, one tick per letter
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // kept low: the spoken keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent ✓ chip
  { t: A.follow - 0.08, sfx: "pop", vol: 0.3 }, // follow chip pops (same beat as the chip's own pop)
  { t: A.account + 0.08, sfx: "click", vol: 0.36 }, // the chip nudges
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** Filled after the voice and music steps. */
export const VOICE: string | undefined = "claude_ultra/voiceover.mp3";
export const BED: { file: string; vol: number } | undefined = { file: "claude_ultra/music/bed.wav", vol: 0.42 };
export const LINK = "claude.com/open-source-max";
