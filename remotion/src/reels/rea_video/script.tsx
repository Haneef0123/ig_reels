import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

/**
 * rea-video × haneefbuilds — the reference reel's structure (hook → name → input → classification → receipts →
 * prompt → plan → remake → CTA), rewritten for ~3.9 words/s in the owner's voice. 92 words, 23.84 s.
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *  0 Reverse  1 engineer  2 any  3 video.  4 Shot  5 by  6 shot.  7 Completely  8 free.
 *  9 It's 10 called 11 REA 12 video.
 * 13 Give 14 it 15 a 16 link, 17 and 18 it 19 cuts 20 the 21 video 22 into 23 shots,
 * 24 then 25 tells 26 you 27 if 28 each 29 one 30 was 31 filmed, 32 AI-generated, 33 or 34 built 35 in 36 code.
 * 37 Every 38 caption 39 and 40 its 41 timing, 42 every 43 cut, 44 the 45 BPM, 46 every 47 sound 48 effect.
 * 49 And 50 for 51 every 52 shot, 53 a 54 prompt 55 to 56 recreate 57 it.
 * 58 At 59 the 60 end 61 you 62 get 63 a 64 remake 65 plan:
 * 66 what 67 to 68 film, 69 what 70 to 71 generate, 72 what 73 to 74 code.
 * 75 Then 76 it 77 remakes 78 it 79 with 80 your 81 elements 82 swapped 83 in.
 * 84 Comment 85 reverse 86 and 87 I'll 88 send 89 you 90 the 91 link.
 */

/** Headline blocks: first word index of each on-screen phrase (short phrases so the type can stay big). */
export const HB = [0, 4, 7, 9, 13, 17, 24, 32, 37, 42, 46, 49, 53, 58, 64, 66, 69, 72, 75, 79, 82, 84, 86];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 2, b: 3, k: "box" }, // any video.
  { a: 7, b: 8, k: "chip" }, // completely free
  { a: 11, b: 12, k: "box" }, // REA video
  { a: 16, b: 16, k: "chip" }, // clip
  { a: 23, b: 23, k: "chip" }, // shots
  { a: 31, b: 31, k: "chip" }, // filmed
  { a: 32, b: 32, k: "box" }, // AI-generated
  { a: 36, b: 36, k: "chip" }, // code
  { a: 41, b: 41, k: "box" }, // timing
  { a: 45, b: 45, k: "chip" }, // BPM
  { a: 48, b: 48, k: "box" }, // effect
  { a: 56, b: 56, k: "box" }, // recreate
  { a: 64, b: 65, k: "chip" }, // remake plan
  { a: 68, b: 68, k: "chip" }, // film
  { a: 71, b: 71, k: "chip" }, // generate
  { a: 74, b: 74, k: "box" }, // code
  { a: 80, b: 81, k: "box" }, // your elements
  { a: 85, b: 85, k: "chip" }, // REVERSE
  { a: 91, b: 91, k: "box" }, // link
];
/** Ink (emphasis) words outside the marks; everything else is the grey lead-in. */
export const KEY = new Set([1, 19, 34, 53, 60, 77, 82, 88]);

/** Scene anchors (seconds). */
export const A = {
  video0: ws(0),
  shotBy: ws(4),
  free: ws(7),
  called: ws(9),
  name: ws(11),
  nameVideo: ws(12),
  link: ws(13),
  openCard: ws(14), // the salmon frame becomes the browser bar as "it" lands
  openCard2: ws(15),
  linkWord: ws(16),
  linkAnd: ws(17),
  cuts: ws(19),
  shots: ws(23),
  then: ws(24),
  filmed: ws(31),
  ai: ws(32),
  code: ws(36),
  every: ws(37),
  caption: ws(38),
  timing: ws(41),
  cut2: ws(42),
  bpm: ws(45),
  sfx: ws(46),
  effect: ws(48),
  andFor: ws(49),
  prompt0: ws(53),
  promptW: ws(54),
  recreate: ws(56),
  end0: ws(58),
  plan: ws(64),
  film: ws(68),
  generate: ws(71),
  code3: ws(74),
  then2: ws(75),
  remakes: ws(77),
  your: ws(80),
  swapped: ws(82),
  cta: ws(84),
  slam: ws(85),
  send: ws(88),
  last: we(91),
  end: DURATION,
};

/** Background theme weights: 0 = paper; salmon for the name beat, dark for the remake beat. */
export const salmonW = (t: number) => ramp(t, A.called - 0.1, A.called + 0.16) * (1 - ramp(t, A.link - 0.26, A.link - 0.06));
export const darkW = (t: number) => ramp(t, A.then2 - 0.18, A.then2 + 0.04) * (1 - ramp(t, A.cta - 0.2, A.cta + 0.02));

/** Scene chrome: [mono tag, status pill, pill dot is green?] switching at these times. */
export const CHROME: ChromeRow[] = [
  [0, "THE PLUGIN", "free · local", false],
  [A.called - 0.05, "THE NAME", "now open", false],
  [A.link - 0.05, "THE INPUT", "file in", false],
  [A.then - 0.05, "SHOT 03 / 08", "classified", true],
  [A.every - 0.05, "THE RECEIPTS", "timeline", false],
  [A.prompt0 - 0.05, "SHOT 05", "prompt ready", false],
  [A.end0 - 0.05, "THE REMAKE PLAN", "batched", false],
  [A.then2 - 0.05, "THE REMAKE", "your elements", false],
  [A.cta - 0.05, "COMMENT", "link ready", true],
];

/**
 * Sound design: every cue sits on a picture event, and the picture sits on the same word times.
 * Levels follow the skill's mix (whoosh .4-.55, UI .25-.35, click .5-.6, pops .2-.45).
 */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.26 }, // the player lands
  ...[0, 1, 2, 3].map((k) => ({ t: A.shotBy + 0.02 + k * 0.07, sfx: "pop_small", vol: 0.2 })), // shot thumbs
  { t: A.free - 0.03, sfx: "pop", vol: 0.3 }, // repo row
  { t: A.called - 0.36, sfx: "whoosh_fast", vol: 0.46 }, // push into the title, salmon full-bleed
  { t: A.name - 0.02, sfx: "swipe", vol: 0.3 }, // REA smears in
  { t: A.nameVideo - 0.02, sfx: "swipe", vol: 0.3 }, // video
  { t: A.nameVideo + 0.14, sfx: "pop", vol: 0.3 }, // selection box ticks
  { t: A.name + 0.18, sfx: "pop_small", vol: 0.24 }, // install pill
  { t: A.link - 0.3, sfx: "swipe", vol: 0.4 }, // salmon frame morphs into the browser bar
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.linkWord + 0.06 + i * 0.055, sfx: "type_tick", vol: 0.15, len: 0.2 })), // URL
  { t: A.cuts - 0.06, sfx: "click", vol: 0.54 }, // Break down pressed
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.cuts + 0.08 + i * 0.075, sfx: "pop_small", vol: 0.2 })), // shots split
  { t: A.shots - 0.02, sfx: "pop", vol: 0.32 }, // outputs row
  { t: A.then - 0.34, sfx: "whoosh_fast", vol: 0.48 }, // whip to the classifier
  { t: A.filmed - 0.02, sfx: "impact", vol: 0.34 }, // FILMED verdict
  { t: A.ai - 0.02, sfx: "pop_small", vol: 0.22 }, // AI row
  { t: A.code - 0.02, sfx: "pop_small", vol: 0.22 }, // CODE row
  ...Array.from({ length: 3 }, (_, i) => ({ t: A.code + 0.12 + i * 0.07, sfx: "pop_small", vol: 0.18 })), // evidence tags
  { t: A.every + 0.18, sfx: "whoosh_soft", vol: 0.42 }, // timeline rises
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.caption + 0.04 + i * 0.09, sfx: "type_tick", vol: 0.12, len: 0.2 })), // caption blocks
  ...Array.from({ length: 10 }, (_, i) => ({ t: A.cut2 + 0.02 + i * 0.03, sfx: "pop_small", vol: 0.14 })), // cut ticks
  { t: A.bpm - 0.02, sfx: "pop", vol: 0.34 }, // BPM chip
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ t: A.sfx + 0.06 + i * 0.055, sfx: "pop_small", vol: 0.16 })), // SFX marks
  { t: A.andFor - 0.3, sfx: "whoosh_soft", vol: 0.38 }, // prompt card rises
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.prompt0 + 0.02 + i * 0.06, sfx: "pop_small", vol: 0.2 })), // prompt tags
  ...Array.from({ length: 12 }, (_, i) => ({ t: A.promptW + i * 0.075, sfx: "type_tick", vol: 0.14, len: 0.2 })), // prompt types
  { t: A.recreate + 0.18, sfx: "ding", vol: 0.3 }, // copy prompt
  { t: A.end0 - 0.32, sfx: "whoosh_fast", vol: 0.44 }, // cards slide on
  { t: A.film - 0.02, sfx: "pop", vol: 0.34 }, // FILM
  { t: A.generate - 0.02, sfx: "pop", vol: 0.34 }, // GENERATE
  { t: A.code3 - 0.02, sfx: "pop", vol: 0.34 }, // CODE
  { t: A.then2 - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // lights out
  { t: A.remakes - 0.03, sfx: "impact", vol: 0.5 }, // Remade. slams
  { t: A.remakes + 0.24, sfx: "pop_small", vol: 0.28 }, // salmon full stop
  { t: A.your - 0.02, sfx: "whoosh_soft", vol: 0.3 }, // the two phones
  { t: A.swapped - 0.02, sfx: "pop", vol: 0.32 }, // YOURS takes over
  { t: A.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe
  ...Array.from({ length: 7 }, (_, i) => ({ t: A.cta + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })), // REVERSE typed
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the slam
  { t: A.slam - 0.02, sfx: "impact", vol: 0.26 }, // slam kept low: the keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent
  { t: 23.3, sfx: "pop_small", vol: 0.18 }, // another REVERSE comment
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** Reused bed (content_skills/music/bed.wav, 29.4 s) under the voice; the kit ducks it 0.38× while speaking. */
export const BED = { file: "content_skills/music/bed.wav", vol: 0.34 };
export const VOICE = "rea_video/voiceover.mp3";
