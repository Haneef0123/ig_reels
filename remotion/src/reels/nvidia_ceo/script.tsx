import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

/**
 * nvidia_ceo — "key-person risk". Script locked by the owner 2026-11-23 (reels/nvidia_ceo/script.txt).
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *   0 Nvidia's 1 stock 2 fell 3 28% 4 while 5 its 6 CEO 7 was 8 out.
 *   9 Then 10 the 11 board 12 brought 13 him 14 back, 15 and 16 it 17 jumped 18 as 19 much 20 as 21 37% 22 in 23 a 24 day.
 *  25 One 26 person. 27 A 28 multi-trillion-dollar 29 company.
 *  30 That's 31 key-person 32 risk.
 *  33 Nvidia 34 named 35 a 36 backup 37 the 38 same 39 day 40 he 41 left. 42 Do 43 you 44 have 45 one?
 *  46 If 47 you're 48 out 49 for 50 a 51 week, 52 does 53 your 54 project 55 still 56 run?
 *  57 Your 58 app 59 has 60 a 61 second 62 key 63 person: 64 the 65 model 66 it 67 runs 68 on.
 *  69 If 70 it 71 changes 72 price 73 or 74 goes 75 down, 76 your 77 app 78 goes 79 down.
 *  80 So 81 call 82 every 83 model 84 through 85 one 86 function.
 *  87 Add 88 a 89 backup 90 model 91 that 92 takes 93 over 94 when 95 the 96 first 97 fails.
 *  98 And 99 keep 100 ten 101 test 102 prompts 103 to 104 prove 105 the 106 backup 107 works.
 * 108 Comment 109 BACKUP 110 and 111 I'll 112 send 113 you 114 the 115 starter 116 code.
 */
export const KEYWORD = "BACKUP";
export const LINK = "starter code";

/** Headline blocks: first word index of each on-screen phrase. */
export const HB = [0, 9, 15, 25, 27, 30, 33, 42, 46, 52, 57, 64, 69, 76, 80, 87, 98, 103, 108];

export const MARKS: Mark[] = [
  { a: 3, b: 3, k: "chip" }, // 28%
  { a: 14, b: 14, k: "chip" }, // back,
  { a: 18, b: 21, k: "box" }, // as much as 37%
  { a: 28, b: 28, k: "box" }, // multi-trillion-dollar
  { a: 31, b: 32, k: "chip" }, // key-person risk
  { a: 36, b: 36, k: "chip" }, // backup
  { a: 55, b: 56, k: "box" }, // still run?
  { a: 62, b: 63, k: "chip" }, // key person
  { a: 64, b: 65, k: "box" }, // the model
  { a: 74, b: 75, k: "chip" }, // goes down,
  { a: 85, b: 86, k: "chip" }, // one function
  { a: 89, b: 90, k: "chip" }, // backup model
  { a: 100, b: 102, k: "chip" }, // ten test prompts
  { a: 106, b: 107, k: "box" }, // backup works
  { a: 109, b: 109, k: "chip" }, // BACKUP
  { a: 115, b: 116, k: "box" }, // starter code
];
export const KEY = new Set<number>([2, 17, 26, 41, 48, 51, 72, 79]);

/** Scene anchors (seconds). */
export const A = {
  drop: ws(2),
  n28: ws(3),
  out: ws(8),
  then: ws(9),
  board: ws(11),
  back: ws(14),
  jumped: ws(17),
  n37: ws(21),
  day: ws(24),
  one: ws(25),
  person: ws(26),
  multi: ws(28),
  company: ws(29),
  keyRisk: ws(31),
  nvidia2: ws(33),
  backup: ws(36),
  same: ws(38),
  left: ws(41),
  doYou: ws(42),
  ifOut: ws(46),
  week: ws(51),
  does: ws(52),
  run: ws(56),
  your: ws(57),
  second: ws(61),
  keyPerson: ws(62),
  model: ws(65),
  price: ws(72),
  goesDown: ws(74),
  appDown: ws(78),
  so: ws(80),
  call: ws(81),
  fn: ws(85),
  add: ws(87),
  bkModel: ws(89),
  and: ws(98),
  ten: ws(100),
  works: ws(107),
  cta: ws(108),
  slam: ws(109),
  send: ws(112),
  last: we(116),
  end: DURATION,
};

/** Theme weights: the ONE salmon beat is the return (+37%), the ONE dark beat is the fix (three steps). */
export const salmonW = (t: number) => ramp(t, A.then - 0.1, A.then + 0.14) * (1 - ramp(t, A.one - 0.2, A.one + 0.04));
export const darkW = (t: number) => ramp(t, A.so - 0.2, A.so + 0.04) * (1 - ramp(t, A.cta - 0.16, A.cta + 0.04));

export const CHROME: ChromeRow[] = [
  [0, "THE DROP", "−28%", false],
  [A.then - 0.05, "THE RETURN", "nov 23", false],
  [A.one - 0.05, "THE RISK", "one person", false],
  [A.nvidia2 - 0.05, "THE BACKUP", "same day", true],
  [A.ifOut - 0.05, "THE TEST", "7 days", false],
  [A.your - 0.05, "YOUR STACK", "one model", false],
  [A.so - 0.05, "THE FIX", "3 steps", false],
  [A.cta - 0.05, "COMMENT", "link ready", true],
];

/** Sound design: every cue sits on a picture event, and the picture sits on the same word times. */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.28 },
  ...Array.from({ length: 6 }, (_, i) => ({ t: 0.5 + i * 0.16, sfx: "type_tick", vol: 0.14, len: 0.2 })), // −% counter
  { t: A.n28 - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.then - 0.4, sfx: "whoosh_fast", vol: 0.48 }, // hook card pushes out, salmon in
  { t: A.board - 0.02, sfx: "pop_small", vol: 0.26 }, // unanimous pill
  { t: A.back - 0.03, sfx: "impact", vol: 0.46 }, // BACK slams
  ...Array.from({ length: 5 }, (_, i) => ({ t: A.jumped + i * 0.1, sfx: "type_tick", vol: 0.16, len: 0.2 })), // +37 counts
  { t: A.n37 - 0.02, sfx: "pop", vol: 0.36 },
  { t: A.one - 0.36, sfx: "whoosh_fast", vol: 0.46 }, // box collapses into the node
  { t: A.one - 0.02, sfx: "pop", vol: 0.36 }, // 1 person
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.multi + i * ((A.company - A.multi) / 8), sfx: "pop_small", vol: 0.16 })), // tiles
  { t: A.keyRisk - 0.03, sfx: "impact", vol: 0.42 }, // key-person risk sticker
  { t: A.nvidia2 - 0.34, sfx: "whoosh_fast", vol: 0.46 }, // whip to the filing
  { t: A.nvidia2 + 0.2, sfx: "pop_small", vol: 0.24 },
  { t: A.backup - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.same - 0.02, sfx: "pop_small", vol: 0.26 },
  { t: A.left + 0.04, sfx: "ding", vol: 0.32 }, // backup named ✓
  { t: A.doYou - 0.02, sfx: "pop", vol: 0.3 }, // your backup: ?
  { t: A.ifOut - 0.34, sfx: "whoosh_soft", vol: 0.4 }, // rise to the test
  ...Array.from({ length: 7 }, (_, i) => ({ t: A.ifOut + 0.04 + i * 0.1, sfx: "type_tick", vol: 0.14, len: 0.2 })), // days
  { t: A.does - 0.02, sfx: "pop_small", vol: 0.26 },
  { t: A.run - 0.02, sfx: "pop", vol: 0.34 }, // ? pulse
  { t: A.your - 0.36, sfx: "whoosh_fast", vol: 0.44 }, // whip to the stack
  { t: A.your - 0.02, sfx: "pop_small", vol: 0.26 },
  { t: A.model - 0.04, sfx: "impact", vol: 0.4 }, // the model slams
  { t: A.price - 0.02, sfx: "pop_small", vol: 0.26 },
  { t: A.goesDown - 0.02, sfx: "pop_small", vol: 0.26 },
  { t: A.appDown - 0.02, sfx: "click", vol: 0.5 }, // your app goes down
  { t: A.so - 0.4, sfx: "whoosh_fast", vol: 0.48 }, // push into the model, lights out
  { t: A.call - 0.04, sfx: "pop", vol: 0.34 }, // step 1
  { t: A.add - 0.04, sfx: "pop", vol: 0.34 }, // step 2
  { t: A.and - 0.04, sfx: "pop", vol: 0.34 }, // step 3
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the slam, never on it
  { t: A.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe into the end card
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.slam - 0.26 + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })), // BACKUP typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // kept low: the spoken keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** Voice (seed 7) and the Kraft Twerk bed (same family as claude_wifi/off_grid), cut with a break under "Comment" and the return on BACKUP. */
export const VOICE: string | undefined = "nvidia_ceo/voiceover.mp3";
export const BEDS = {
  kraft: { file: "nvidia_ceo/music/bed.wav", vol: 0.42 }, // v2
  cat: { file: "nvidia_ceo/music/bed_cat.wav", vol: 0.38 }, // Mixkit Cat Walk, bar line on the slam
  ttb: { file: "nvidia_ceo/music/bed_ttb.wav", vol: 0.38 }, // Tick Tick Boom instrumental, bar line on the slam
};
export const BED: { file: string; vol: number } | undefined = BEDS.cat; // owner picked Cat Walk 2026-11-23
