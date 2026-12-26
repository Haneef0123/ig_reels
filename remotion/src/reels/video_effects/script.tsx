import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[], 1.7);

/**
 * video_effects — "Twelve video effects Claude can create" (take: voice/take_s42.wav, 22.40 s, 56 words).
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *  0 Twelve 1 video 2 effects 3 Claude 4 can 5 create.
 *  6 One. 7 Orbit.
 *  8 Two. 9 Digital 10 zoom.
 *  11 Three. 12 Phone 13 mock-up.
 *  14 Four. 15 Headline 16 wall.
 *  17 Five. 18 Zoom-through 19 cut.
 *  20 Six. 21 Chart 22 grow.
 *  23 Seven. 24 Pull-back 25 reveal.
 *  26 Eight. 27 Paper 28 cut.
 *  29 Nine. 30 Doodle 31 boil.
 *  32 Ten. 33 Vertigo.
 *  34 Eleven. 35 Cover 36 story.
 *  37 Twelve. 38 Glass 39 type.
 *  40 Every 41 one 42 of 43 them 44 is 45 just 46 code.
 *  47 Comment 48 effects 49 and 50 I'll 51 send 52 you 53 all 54 twelve 55 prompts.
 */

/** The 12 names, and the number word spoken before each. */
export const NAME_IX = [7, 9, 12, 15, 18, 21, 24, 27, 30, 33, 35, 38];
export const NUM_IX = [6, 8, 11, 14, 17, 20, 23, 26, 29, 32, 34, 37];
export const NAMES = ["Orbit", "Digital zoom", "Phone mock-up", "Headline wall", "Zoom-through cut", "Chart grow", "Pull-back reveal", "Paper cut", "Doodle boil", "Vertigo", "Cover story", "Glass type"];

/**
 * The 12 beats: exactly 1.80 s each. The take was re-cut (voice/take_paced.wav) with measured pauses inserted between
 * items, so every number now falls on a 1.80 s grid — the picture is both evenly paced AND locked to the voice: each
 * card lands on its spoken number, and its name follows 0.3–0.9 s later to confirm it. B[12] = the payoff line.
 */
export const B = [2.64, 4.44, 6.24, 8.04, 9.84, 11.64, 13.44, 15.24, 17.04, 18.84, 20.64, 22.44, 24.21];

/** Scene anchors (seconds). */
export const A = {
  hook: 0,
  hookEnd: B[0],
  payoff: B[12], // "Every"
  code: ws(46), // "code"
  cta: ws(47), // "Comment"
  slam: ws(48), // "effects"
  send: ws(51), // "send"
  last: we(55),
  end: DURATION,
};

/** Headline blocks: the hook, each of the 12 names, the payoff line, the CTA. Numbers get no block of their own. */
export const HB = [0, ...NAME_IX, 40, 47];

/** One salmon chip on the hook's "Claude"; the CTA's keyword in a selection box. */
export const MARKS: Mark[] = [
  { a: 3, b: 3, k: "chip" },
  { a: 48, b: 48, k: "box" },
];

/** Ink (emphasis) words outside the marks: "video effects", the 12 names, "code", "send", "twelve". */
export const KEY = new Set<number>([1, 2, ...NAME_IX, 46, 51, 54]);

/**
 * Words as shown. The number word before each name ("Two.", "Three." …) is spoken but never written: the filmstrip
 * carries the count, so a block renders as "Orbit" not "Orbit Two". Drops the trailing full stop too.
 */
/**
 * When each name lands in the headline and on the filmstrip: the beat's own start, so the card, its label and the strip
 * cell are always the same effect at the same moment. The spoken name follows a beat later and confirms it.
 */
export const NAME_AT: number[] = B.slice(0, 12);

const NUM_SET = new Set([6, 8, 11, 14, 17, 20, 23, 26, 29, 32, 34, 37]);
export const WORDS_D: Word[] = WORDS.map((w, i) => {
  const k = NAME_IX.indexOf(i);
  return { ...w, w: NUM_SET.has(i) ? "" : w.w.replace(/[.,]$/, ""), start: k >= 0 ? NAME_AT[k] : w.start };
});

/** The one salmon beat is 04 (headline wall); the one dark beat is the payoff ("just code"). */
export const salmonW = (t: number) => ramp01(t, B[3] - 0.3, B[3] + 0.02) * (1 - ramp01(t, B[4] - 0.32, B[4]));
export const darkW = (t: number) => ramp01(t, A.payoff - 0.3, A.payoff + 0.02) * (1 - ramp01(t, A.cta - 0.3, A.cta - 0.08));
function ramp01(t: number, a: number, b: number) {
  return Math.min(1, Math.max(0, (t - a) / (b - a)));
}

/** [time, mono tag, status pill, pill dot green?] — one per beat. */
export const CHROME: ChromeRow[] = [
  [0, "THE LIST · 12 EFFECTS", "demo reel", false],
  [B[0] - 0.02, "CAMERA · ELLIPSE", "rendered ✓", true],
  [B[1] - 0.02, "CAMERA · EXPONENTIAL", "rendered ✓", true],
  [B[2] - 0.02, "FRAME · DEVICE", "rendered ✓", true],
  [B[3] - 0.02, "TYPE · GRID", "rendered ✓", true],
  [B[4] - 0.02, "TRANSITION", "rendered ✓", true],
  [B[5] - 0.02, "DATA · GROW", "rendered ✓", true],
  [B[6] - 0.02, "CAMERA · DOLLY", "rendered ✓", true],
  [B[7] - 0.02, "LAYERS · 3D", "rendered ✓", true],
  [B[8] - 0.02, "2D · LOOP", "rendered ✓", true],
  [B[9] - 0.02, "CAMERA · DOLLY ZOOM", "rendered ✓", true],
  [B[10] - 0.02, "TYPE · EDITORIAL", "rendered ✓", true],
  [B[11] - 0.02, "TYPE · MATERIAL", "rendered ✓", true],
  [B[12] - 0.02, "THE SOURCE", "just code", true],
  [A.cta - 0.02, "COMMENT", "link ready", true],
];

/**
 * Sound design: one whoosh per beat (the same 0.30 s move every time, so the rhythm stays linear), a pop as each name
 * lands, and the demo's own events. Levels: whoosh .4-.55, UI .25-.35, click .5-.6, pops .2-.45.
 */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.24 },
  { t: 0.35, sfx: "pop_small", vol: 0.2 }, // hook card 1
  { t: 0.55, sfx: "pop_small", vol: 0.2 }, // 2
  { t: 0.75, sfx: "pop_small", vol: 0.2 }, // 3
  ...B.slice(0, 12).map((b, i) => ({ t: b - 0.3, sfx: i % 2 ? "whoosh_fast" : "whoosh_soft", vol: i % 2 ? 0.42 : 0.32 })),
  ...NAME_IX.map((ix) => ({ t: ws(ix) - 0.02, sfx: "pop_small", vol: 0.26 })),
  { t: B[5] + 0.06, sfx: "type_tick", vol: 0.16, len: 0.2 }, // chart counter
  { t: B[5] + 0.18, sfx: "type_tick", vol: 0.16, len: 0.2 },
  { t: B[5] + 0.3, sfx: "pop", vol: 0.3 }, // 1.2M
  { t: B[7] + 0.1, sfx: "whoosh_soft", vol: 0.24 }, // paper layers
  { t: B[7] + 0.24, sfx: "pop_small", vol: 0.2 },
  { t: B[8] + 0.12, sfx: "swipe", vol: 0.3 }, // doodle draw-on
  { t: B[9] - 0.02, sfx: "impact", vol: 0.34 }, // lights out, rings slam
  { t: A.payoff - 0.28, sfx: "whoosh_soft", vol: 0.34 }, // into the code beat
  { t: A.payoff + 0.1, sfx: "type_tick", vol: 0.15, len: 0.2 }, // code lines
  { t: A.code - 0.02, sfx: "pop", vol: 0.3 }, // "code"
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the slam, never on it
  { t: A.cta - 0.34, sfx: "whoosh_fast", vol: 0.46 }, // salmon wipe
  ...Array.from({ length: 7 }, (_, i) => ({ t: A.slam - 0.24 + i * 0.035, sfx: "type_tick", vol: 0.2, len: 0.2 })), // EFFECTS typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // kept low: the spoken keyword must stay audible
  { t: A.slam + 0.34, sfx: "pop", vol: 0.3 }, // the 12-item list lands
  ...Array.from({ length: 12 }, (_, i) => ({ t: A.slam + 0.44 + i * 0.03, sfx: "pop_small", vol: 0.14 })),
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // prompts sent
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

export const BED = { file: "video_effects/music/bed.wav", vol: 0.38 };
export const VOICE = "video_effects/voiceover.mp3";
export const LINK = "12 prompts · your DMs";
