import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

/**
 * CV / ATS — owner's script verbatim, close changed to "Comment CV" (owner, 2026-12-10).
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *   0 Nobody 1 rejects 2 your 3 CV 4 because 5 it's 6 bad. 7 They 8 reject 9 it 10 because 11 it 12 sounds 13 like
 *  14 everyone 15 else's.
 *  16 I've 17 read 18 a 19 lot 20 of 21 these. 22 They 23 all 24 open 25 the 26 same 27 way. 28 Results-driven
 *  29 professional. 30 Passionate 31 about 32 innovation. 33 Detail-oriented 34 team 35 player. 36 By 37 line 38 three,
 *  39 the 40 recruiter 41 has 42 already 43 stopped 44 reading.
 *  45 And 46 this 47 is 48 the 49 part 50 people 51 get 52 wrong. 53 It's 54 not 55 the 56 AI. 57 It's 58 that 59 you
 *  60 asked 61 it 62 to 63 write 64 a 65 CV 66 without 67 telling 68 it 69 what 70 job 71 you're 72 going 73 for.
 *  74 So 75 it 76 wrote 77 the 78 average 79 of 80 every 81 CV 82 it 83 has 84 ever 85 seen. 86 Average 87 is 88 the
 *  89 one 90 thing 91 no 92 recruiter 93 is 94 looking 95 for.
 *  96 Fix 97 it 98 in 99 one 100 step. 101 Take 102 the 103 job 104 description, 105 put 106 it 107 into 108 an 109 ATS
 * 110 checker 111 along 112 with 113 your 114 CV. 115 It 116 scores 117 you 118 out 119 of 120 a 121 hundred, 122 shows
 * 123 the 124 words 125 the 126 job 127 ad 128 uses 129 that 130 your 131 CV 132 doesn't, 133 and 134 the 135 parts
 * 136 the 137 software 138 can't 139 even 140 read. 141 Then 142 you 143 fix 144 five 145 things, 146 not 147 fifty.
 * 148 Ten 149 minutes. 150 Same 151 experience, 152 same 153 you, 154 just 155 aimed 156 at 157 the 158 job 159 you
 * 160 actually 161 want. 162 I 163 built 164 one. 165 Comment 166 CV 167 and 168 I'll 169 send 170 it 171 to 172 you.
 */

export const KEYWORD = "CV";
export const LINK = "ATS checker";

/** Headline blocks: first word index of each on-screen phrase (≤ ~45 characters). */
export const HB = [0, 7, 11, 16, 22, 28, 30, 33, 36, 41, 45, 53, 57, 66, 74, 79, 86, 91, 96, 101, 105, 111, 115, 122, 129, 133, 141, 148, 150, 154, 162, 165];

export const MARKS: Mark[] = [
  { a: 6, b: 6, k: "chip" },
  { a: 14, b: 15, k: "box" },
  { a: 26, b: 27, k: "box" },
  { a: 28, b: 28, k: "chip" },
  { a: 30, b: 30, k: "chip" },
  { a: 33, b: 33, k: "chip" },
  { a: 37, b: 38, k: "box" },
  { a: 43, b: 44, k: "chip" },
  { a: 52, b: 52, k: "chip" },
  { a: 56, b: 56, k: "chip" },
  { a: 63, b: 65, k: "box" },
  { a: 69, b: 70, k: "chip" },
  { a: 78, b: 78, k: "box" },
  { a: 86, b: 86, k: "chip" },
  { a: 91, b: 92, k: "box" },
  { a: 99, b: 100, k: "chip" },
  { a: 103, b: 104, k: "chip" },
  { a: 109, b: 110, k: "box" },
  { a: 116, b: 116, k: "chip" },
  { a: 126, b: 127, k: "box" },
  { a: 138, b: 140, k: "chip" },
  { a: 144, b: 145, k: "chip" },
  { a: 147, b: 147, k: "box" },
  { a: 148, b: 149, k: "chip" },
  { a: 160, b: 161, k: "box" },
  { a: 166, b: 166, k: "chip" },
];
export const KEY = new Set([1, 3, 12, 17, 19, 40, 59, 60, 76, 80, 81, 85, 89, 120, 121, 114, 124, 132, 137, 143, 151, 153, 155, 158, 163, 164, 169]);

/** Scene anchors (seconds). */
export const A = {
  everyone: ws(14),
  elses: ws(15),
  read: ws(16),
  they: ws(22),
  rd: ws(28),
  pass: ws(30),
  det: ws(33),
  by: ws(36),
  recruiter: ws(40),
  stopped: ws(43),
  reading: ws(44),
  and: ws(45),
  people: ws(50),
  wrong: ws(52),
  notAi: ws(53),
  ai: ws(56),
  asked: ws(60),
  write: ws(63),
  cv: ws(65),
  without: ws(66),
  job: ws(70),
  so: ws(74),
  avg: ws(78),
  every: ws(80),
  seen: ws(85),
  avg2: ws(86),
  no: ws(91),
  looking: ws(94),
  fix: ws(96),
  step: ws(100),
  take: ws(101),
  jobDesc: ws(103),
  put: ws(105),
  ats: ws(109),
  yourCv: ws(113),
  scores: ws(116),
  hundred: ws(121),
  shows: ws(122),
  words: ws(124),
  jobAd: ws(126),
  doesnt: ws(132),
  parts: ws(135),
  cant: ws(138),
  readW: ws(140),
  then: ws(141),
  fix5: ws(143),
  five: ws(144),
  fifty: ws(147),
  ten: ws(148),
  same: ws(150),
  aimed: ws(155),
  actually: ws(160),
  built: ws(163),
  cta: ws(165),
  slam: ws(166),
  send: ws(169),
  last: we(172),
  end: DURATION,
};

/** One salmon beat (the clichés), one dark beat (it's not the AI). */
export const salmonW = (t: number) => ramp(t, A.they - 0.14, A.they + 0.16) * (1 - ramp(t, A.by - 0.26, A.by + 0.02));
export const darkW = (t: number) => ramp(t, A.notAi - 0.16, A.notAi + 0.06) * (1 - ramp(t, A.so - 0.3, A.so - 0.1));

export const CHROME: ChromeRow[] = [
  [0, "YOUR CV", "1 of many", false],
  [A.everyone - 0.05, "THE PILE", "6 CVs", false],
  [A.read, "THE PILE", "same line", false],
  [A.they - 0.05, "THE TELL", "line 1", false],
  [A.rd - 0.03, "THE TELL", "cliché 1/3", false],
  [A.pass - 0.03, "THE TELL", "cliché 2/3", false],
  [A.det - 0.03, "THE TELL", "cliché 3/3", false],
  [A.by - 0.05, "LINE THREE", "reading…", false],
  [A.stopped, "LINE THREE", "stopped", false],
  [A.and - 0.05, "THE MISTAKE", "prompting", false],
  [A.notAi - 0.05, "THE TURN", "model ok", true],
  [A.without, "THE TURN", "no target", false],
  [A.so - 0.05, "THE AVERAGE", "blending", false],
  [A.avg2, "THE AVERAGE", "skipped", false],
  [A.fix - 0.05, "THE FIX", "1 step", false],
  [A.scores - 0.05, "THE FIX", "scoring", false],
  [A.hundred + 0.1, "THE FIX", "first scan", false],
  [A.shows - 0.05, "THE GAPS", "5 missing", false],
  [A.parts, "THE GAPS", "2 unreadable", false],
  [A.then - 0.05, "5 FIXES", "fixing", false],
  [A.fifty, "5 FIXES", "62 → 87", true],
  [A.ten - 0.05, "10 MINUTES", "aiming", false],
  [ws(162), "10 MINUTES", "built it", true],
  [A.cta - 0.05, "COMMENT", "link ready", true],
];

const ticks = (t0: number, n: number, gap: number, vol = 0.15): Cue[] => Array.from({ length: n }, (_, i) => ({ t: t0 + i * gap, sfx: "type_tick", vol, len: 0.2 }));

export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.28 },
  { t: ws(6) - 0.02, sfx: "pop", vol: 0.3 }, // "fine" tag on bad
  { t: A.everyone - 0.12, sfx: "whoosh_soft", vol: 0.38 }, // pull back to the pile
  ...[0, 1, 2, 3, 4].map((k) => ({ t: A.everyone + 0.08 + k * 0.06, sfx: "pop_small", vol: 0.2 })), // 5 CVs land
  { t: A.elses - 0.02, sfx: "swipe", vol: 0.3 }, // first lines highlight
  { t: A.elses + 0.2, sfx: "pop", vol: 0.32 }, // same line ×6
  { t: A.read + 0.1, sfx: "whoosh_soft", vol: 0.28 }, // pile scrolls
  { t: A.they - 0.36, sfx: "whoosh_fast", vol: 0.48 }, // push into the line → salmon
  ...ticks(A.they + 0.3, 10, (A.rd - A.they - 0.4) / 10, 0.14), // line 1 typed
  { t: A.rd - 0.03, sfx: "impact", vol: 0.4 },
  { t: A.pass - 0.03, sfx: "impact", vol: 0.36 },
  { t: A.det - 0.03, sfx: "impact", vol: 0.36 },
  { t: A.by - 0.32, sfx: "whoosh_fast", vol: 0.44 }, // salmon collapses into the CV
  { t: A.recruiter, sfx: "swipe", vol: 0.24 }, // lines grey out
  { t: A.stopped - 0.02, sfx: "swipe", vol: 0.3 }, // dashed line draws
  { t: A.reading - 0.02, sfx: "pop", vol: 0.34 }, // recruiter stops here
  { t: A.and - 0.36, sfx: "whoosh_fast", vol: 0.48 }, // whip to the chat
  { t: A.people, sfx: "whoosh_soft", vol: 0.24 }, // cursor glides
  { t: A.wrong - 0.02, sfx: "click", vol: 0.5 },
  { t: A.notAi - 0.3, sfx: "whoosh_soft", vol: 0.36 }, // lights out
  { t: A.ai - 0.02, sfx: "ding", vol: 0.26 }, // model ok ✓
  ...ticks(A.asked, 12, (A.cv + 0.2 - A.asked) / 12, 0.16), // "write me a CV" typed
  { t: A.without - 0.02, sfx: "whoosh_soft", vol: 0.34 }, // job ad slides in
  { t: A.job - 0.02, sfx: "pop", vol: 0.32 }, // unused
  { t: A.so - 0.46, sfx: "whoosh_fast", vol: 0.46 }, // salmon wipe back to paper
  ...[0, 1, 2, 3, 4, 5].map((k) => ({ t: A.so + 0.1 + k * 0.08, sfx: "whoosh_soft", vol: 0.14 })), // CVs fly in
  { t: A.avg - 0.02, sfx: "swipe", vol: 0.3 }, // blend
  { t: A.every - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.avg2 - 0.03, sfx: "impact", vol: 0.42 }, // AVERAGE stamp
  { t: A.no - 0.1, sfx: "whoosh_soft", vol: 0.32 }, // shortlist rises
  ...[0, 1, 2].map((k) => ({ t: A.no + 0.1 + k * 0.12, sfx: "pop_small", vol: 0.2 })),
  { t: A.looking - 0.02, sfx: "click", vol: 0.4 }, // skipped
  { t: A.fix - 0.52, sfx: "whoosh_soft", vol: 0.3 }, // fly-up to the checker
  { t: A.step - 0.02, sfx: "pop", vol: 0.28 },
  { t: A.jobDesc - 0.02, sfx: "click", vol: 0.44 }, // job ad in
  { t: A.jobDesc + 0.12, sfx: "pop_small", vol: 0.24 },
  { t: A.yourCv - 0.02, sfx: "click", vol: 0.44 }, // CV in
  { t: A.yourCv + 0.12, sfx: "pop_small", vol: 0.24 },
  ...ticks(A.scores, 12, (A.hundred - A.scores + 0.2) / 12, 0.16), // score counts
  { t: A.hundred + 0.2, sfx: "ding", vol: 0.28 },
  { t: A.shows - 0.36, sfx: "whoosh_fast", vol: 0.46 }, // whip to the gaps
  ...[0, 1, 2, 3, 4].map((k) => ({ t: A.words + k * ((A.doesnt - A.words) / 5), sfx: "pop_small", vol: 0.24 })),
  { t: A.parts - 0.3, sfx: "whoosh_soft", vol: 0.2 },
  { t: A.cant - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.readW - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.then - 0.36, sfx: "whoosh_soft", vol: 0.42 }, // fly-up to the fix
  { t: A.fix5 - 0.02, sfx: "swipe", vol: 0.3 }, // bullet rewritten
  ...[0, 1, 2, 3, 4].map((k) => ({ t: A.five + 0.3 + k * 0.1, sfx: "pop_small", vol: 0.2 })), // 5 fix tiles, after the spoken "five"
  ...ticks(A.five + 0.34, 8, 0.07, 0.13), // 62 → 87
  { t: A.fifty - 0.02, sfx: "ding", vol: 0.34 },
  { t: A.ten - 0.36, sfx: "whoosh_fast", vol: 0.46 },
  { t: A.ten - 0.03, sfx: "impact", vol: 0.42 }, // 10 min slam
  { t: A.same - 0.1, sfx: "whoosh_soft", vol: 0.32 }, // two cards in
  { t: A.aimed - 0.02, sfx: "swipe", vol: 0.32 }, // cards snap together
  { t: A.actually - 0.02, sfx: "pop", vol: 0.32 }, // match 87
  { t: ws(162) - 0.02, sfx: "pop", vol: 0.32 }, // built it badge
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 },
  { t: A.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe
  ...ticks(A.slam - 0.26, 3, 0.08, 0.2), // CV typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // kept low: the keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 },
  { t: A.send + 0.16, sfx: "pop_small", vol: 0.18 }, // another CV comment
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

export const VOICE: string | undefined = "cv_ats/voiceover.mp3";
export const BED: { file: string; vol: number } | undefined = { file: "cv_ats/music/bed.wav", vol: 0.3 }; // Kraft Twerk bed family, break under "I built one", return on "CV"
