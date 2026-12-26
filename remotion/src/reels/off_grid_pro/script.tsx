import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[], 1.9);

/**
 * off_grid_pro × haneefbuilds — the Pro offer reel, ~27 s. Owner picked script v3 (feature-led, price last) and
 * dropped the spoken "full disclosure" line (2026-12-07); the paid-partnership label lives in the footer and caption.
 *
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *  0 Your 1 AI 2 can 3 remember 4 your 5 work 6 and 7 never 8 leave 9 your 10 phone.
 * 11 That's 12 Off 13 Grid 14 AI 15 Pro.
 * 16 Every 17 screen, 18 meeting 19 and 20 email 21 becomes 22 one 23 memory 24 on 25 the 26 device.
 * 27 It 28 drafts 29 the 30 reply, 31 or 32 the 33 issue, 34 and 35 waits 36 for 37 your 38 yes.
 * 39 Phone 40 and 41 Mac, 42 in 43 sync, 44 five 45 devices.
 * 46 One 47 payment, 48 for 49 life.
 * 50 119 51 is 52 the 53 real 54 price. 55 39.99 56 is 57 their 58 sale. 59 My 60 code 61 is 62 30, 63 once.
 * 64 Best 65 plan 66 they 67 sell, 68 and 69 it 70 beats 71 both 72 numbers.
 * 73 Comment 74 pro, 75 and 76 I'll 77 send 78 the 79 link 80 with 81 the 82 code 83 already 84 in 85 it.
 */

/** Headline blocks: first word index of each on-screen phrase (≤ ~45 chars so the type stays big). */
export const HB = [0, 6, 11, 16, 22, 27, 34, 39, 46, 50, 55, 59, 64, 73, 80];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 3, b: 3, k: "chip" }, // remember
  { a: 10, b: 10, k: "box" }, // phone.
  { a: 12, b: 15, k: "box" }, // Off Grid AI Pro.
  { a: 22, b: 23, k: "chip" }, // one memory
  { a: 38, b: 38, k: "box" }, // yes.
  { a: 43, b: 43, k: "box" }, // sync,
  { a: 44, b: 45, k: "chip" }, // five devices
  { a: 49, b: 49, k: "box" }, // life.
  { a: 50, b: 50, k: "chip" }, // 119
  { a: 55, b: 55, k: "box" }, // 39.99
  { a: 62, b: 62, k: "chip" }, // 30,
  { a: 71, b: 72, k: "box" }, // both numbers.
  { a: 74, b: 74, k: "chip" }, // pro (the keyword)
  { a: 79, b: 79, k: "box" }, // link
];
/** Ink (emphasis) words outside the marks; everything else is the grey lead-in. */
export const KEY = new Set<number>([1, 4, 5, 13, 16, 21, 26, 28, 35, 39, 41, 42, 46, 53, 59, 60, 64, 65, 70]);

/** Scene anchors (seconds). */
export const A = {
  hook: 0,
  remember: ws(3),
  never: ws(7),
  phone: ws(10),
  called: ws(11),
  off: ws(12),
  pro: ws(15),
  every: ws(16),
  screen: ws(17),
  meeting: ws(18),
  email: ws(20),
  becomes: ws(21),
  memory: ws(23),
  device: ws(26),
  it: ws(27),
  drafts: ws(28),
  waits: ws(35),
  yes: ws(38),
  phoneMac: ws(39),
  sync: ws(43),
  five: ws(44),
  devices: ws(45),
  onePayment: ws(46),
  life: ws(49),
  price: ws(50),
  real: ws(53),
  sale: ws(55),
  myCode: ws(59),
  thirty: ws(62),
  once: ws(63),
  best: ws(64),
  beats: ws(70),
  cta: ws(73),
  slam: ws(74),
  send: ws(77),
  last: we(85),
  end: DURATION,
};

/** Scene boundaries (seconds) — each scene exits in the move that becomes the next one. */
export const S = {
  hook: A.hook,
  name: A.called - 0.05,
  memory: A.every - 0.05,
  actions: A.it - 0.05,
  sync: A.phoneMac - 0.05,
  price: A.price - 0.2,
  code: A.myCode - 0.2,
  cta: A.cta - 0.05,
};

/** Background theme weights: 0 = paper; salmon for the name and the 30, dark for the CTA. */
export const salmonW = (t: number) =>
  ramp(t, A.called - 0.16, A.called + 0.08) * (1 - ramp(t, A.every - 0.34, A.every - 0.06)) +
  ramp(t, S.code - 0.18, S.code + 0.06) * (1 - ramp(t, S.cta - 0.4, S.cta - 0.14));
export const darkW = (t: number) => ramp(t, S.cta - 0.34, S.cta - 0.1);

/** Scene chrome: [time, mono tag, status pill, pill dot is green?] switching with each beat. */
export const CHROME: ChromeRow[] = [
  [0, "MEMORY · ON DEVICE", "0 uploads", false],
  [S.name, "THE NAME", "pro", false],
  [S.memory, "THE MEMORY", "fill it", false],
  [S.actions, "THE ACTIONS", "1 waiting", false],
  [S.sync, "PRO SYNC", "5 devices", false],
  [S.price, "THE PRICE", "lifetime", false],
  [S.code, "THE CODE", "applied", true],
  [S.cta, "COMMENT", "link ready", true],
];

/** Camera: [t, scale, dx, dy] — never settles; gentle drift on top of the scenes' own moves. */
export const CAM = [
  [0, 1.0, 0, 0],
  [S.name, 1.03, -12, 6],
  [S.memory, 1.02, 10, -4],
  [S.actions, 1.03, -8, -8],
  [S.sync, 1.02, 12, -6],
  [S.price, 1.04, -10, -10],
  [S.code, 1.015, 8, -6],
  [S.cta, 1.0, 0, 0],
  [A.end, 1.025, -6, -12],
] as [number, number, number, number][];

/** Sound design: every cue sits on a picture event; the picture sits on the same word. */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.3 }, // the phone climbs in
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.remember + i * 0.22, sfx: "pop_small", vol: 0.22 })), // memory rows
  { t: A.never - 0.02, sfx: "pop", vol: 0.26 }, // the spec card
  { t: A.phone - 0.02, sfx: "pop", vol: 0.3 }, // NEVER LEAVES THE PHONE
  { t: S.name - 0.42, sfx: "whoosh_fast", vol: 0.5 }, // push into the title → full salmon
  { t: A.called - 0.02, sfx: "impact", vol: 0.42 }, // the name slams
  { t: A.off + 0.1, sfx: "pop_small", vol: 0.28 }, // selection corners
  { t: A.pro - 0.02, sfx: "pop", vol: 0.3 }, // the repo pill
  { t: S.memory - 0.34, sfx: "whoosh_fast", vol: 0.46 }, // salmon frame collapses into the memory card
  { t: A.every + 0.04, sfx: "click", vol: 0.4 }, // the search field
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.screen + i * 0.12, sfx: "pop_small", vol: 0.2 })), // memory rows
  { t: A.becomes - 0.02, sfx: "ding", vol: 0.3 }, // one local memory
  { t: S.actions - 0.34, sfx: "whoosh_fast", vol: 0.46 }, // whip into the actions card
  { t: A.drafts - 0.02, sfx: "pop", vol: 0.3 }, // the draft card lands
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.drafts + 0.16 + i * 0.08, sfx: "type_tick", vol: 0.14, len: 0.2 })), // reply types
  { t: A.waits - 0.02, sfx: "click", vol: 0.4 }, // the approval ring
  { t: A.yes - 0.02, sfx: "ding", vol: 0.36 }, // the yes lands
  { t: S.sync - 0.3, sfx: "whoosh_soft", vol: 0.4 }, // fly up into the sync card
  { t: A.sync - 0.02, sfx: "swipe", vol: 0.3 }, // the link draws phone → Mac
  ...Array.from({ length: 5 }, (_, i) => ({ t: A.five + i * 0.06, sfx: "pop_small", vol: 0.18 })), // 5 devices
  { t: S.price - 0.34, sfx: "whoosh_fast", vol: 0.46 }, // push into the price card
  { t: A.price - 0.02, sfx: "pop", vol: 0.3 }, // the card lands
  { t: A.real - 0.02, sfx: "impact", vol: 0.32 }, // 119 struck
  { t: A.sale - 0.02, sfx: "impact", vol: 0.46 }, // 39.99 slams in
  { t: S.code - 0.3, sfx: "whoosh_fast", vol: 0.5 }, // into the salmon 30
  { t: A.thirty - 0.02, sfx: "impact", vol: 0.44 }, // $30
  { t: A.once + 0.02, sfx: "ding", vol: 0.3 }, // code pill + once
  { t: S.cta - 0.5, sfx: "whoosh_fast", vol: 0.46 }, // dark dip under the CTA rise
  { t: A.slam - 1.2, sfx: "riser", vol: 0.18, len: 1.2 }, // builds TO the slam, never on it
  ...Array.from({ length: 3 }, (_, i) => ({ t: A.slam - 0.24 + i * 0.05, sfx: "type_tick", vol: 0.2, len: 0.2 })), // PRO typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.26 }, // kept low: the spoken keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent ✓
  { t: A.last + 0.06, sfx: "sting", vol: 0.38 },
];

/** Kraft Twerk (Arulo) bed, the same cut as off_grid: break under the CTA, beat returns 3 frames after the slam. */
export const VOICE: string | undefined = "off_grid_pro/voiceover.mp3";
export const BED: { file: string; vol: number } | undefined = { file: "off_grid_pro/music/bed.wav", vol: 0.4 };
export const LINK = "getoffgridai.co/pro · code applied";
