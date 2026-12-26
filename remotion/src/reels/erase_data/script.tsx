import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

/**
 * erase_data × haneefbuilds — the reference reel's script verbatim (owner, 2026-11-22), house look.
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *  0 You 1 can 2 now 3 use 4 Claude 5 Code 6 to 7 delete 8 all 9 your
 * 10 personal 11 information 12 from 13 the 14 internet, 15 and 16 this 17 is 18 completely 19 free.
 * 20 Right 21 now, 22 your 23 name, 24 home 25 address, 26 phone 27 number, 28 and 29 even
 * 30 your 31 family 32 details 33 are 34 listed 35 on 36 dozens 37 of 38 websites 39 all
 * 40 over 41 the 42 internet, 43 and 44 anyone 45 can 46 look 47 them 48 up 49 within
 * 50 a 51 few 52 seconds.
 * 53 But 54 to 55 erase 56 it 57 all, 58 just 59 install 60 this 61 free 62 skill 63 into
 * 64 your 65 Claude 66 Code, 67 give 68 it 69 your 70 name, 71 and 72 have 73 it 74 answer
 * 75 a 76 couple 77 quick 78 questions 79 so 80 it 81 knows 82 exactly 83 what 84 to
 * 85 look 86 for.
 * 87 Then, 88 it'll 89 find 90 every 91 data 92 broker 93 and 94 people-search 95 site
 * 96 that 97 lists 98 you.
 * 99 It'll 100 open 101 their 102 removal 103 forms, 104 and 105 it'll 106 file 107 the 108 request
 * 109 for 110 you 111 one 112 by 113 one.
 * 114 Plus, 115 it 116 even 117 writes 118 legal 119 deletion 120 requests 121 under 122 your
 * 123 country's 124 privacy 125 laws 126 and 127 tracks 128 the 129 deadline 130 every
 * 131 company 132 has 133 to 134 reply.
 * 135 Once 136 the 137 deadline 138 passes, 139 it 140 goes 141 back 142 to 143 check 144 that
 * 145 your 146 listing 147 has 148 really 149 gone 150 for 151 good, 152 and 153 if 154 a
 * 155 company 156 ignores 157 you, 158 it 159 can 160 draft 161 a 162 complaint 163 to
 * 164 the 165 regulator, 166 and 167 it 168 checks 169 back 170 every 171 week 172 in
 * 173 case 174 these 175 sites 176 keep 177 re-adding 178 you 179 back, 180 and 181 it
 * 182 also 183 tracks 184 all 185 the 186 progress 187 on 188 a 189 dashboard.
 * 190 So 191 if 192 you 193 want 194 to 195 try 196 this 197 for 198 yourselves, 199 just
 * 200 comment 201 Erase 202 down 203 below, 204 and 205 I'll 206 send 207 you 208 the 209 link
 * 210 directly.
 */

/** Headline blocks: first word index of each on-screen phrase (short, so the type stays big). */
export const HB = [
  0, 7, 12, 16, 20, 26, 33, 39, 43, 49, 53, 58, 63, 67, 71, 75, 79, 87, 90, 93, 96, 99, 104, 109,
  114, 117, 121, 126, 130, 135, 139, 143, 152, 158, 162, 166, 172, 176, 180, 183, 187, 190, 195, 199, 205,
];

/** Marks: salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 4, b: 5, k: "chip" },
  { a: 10, b: 11, k: "chip" },
  { a: 14, b: 14, k: "box" },
  { a: 18, b: 19, k: "chip" },
  { a: 31, b: 32, k: "chip" },
  { a: 36, b: 36, k: "chip" },
  { a: 38, b: 38, k: "box" },
  { a: 44, b: 44, k: "chip" },
  { a: 55, b: 55, k: "chip" },
  { a: 61, b: 62, k: "chip" },
  { a: 78, b: 78, k: "box" },
  { a: 89, b: 89, k: "box" },
  { a: 91, b: 92, k: "chip" },
  { a: 94, b: 94, k: "box" },
  { a: 102, b: 102, k: "chip" },
  { a: 107, b: 108, k: "box" },
  { a: 117, b: 117, k: "chip" },
  { a: 124, b: 125, k: "box" },
  { a: 129, b: 129, k: "chip" },
  { a: 134, b: 134, k: "box" },
  { a: 148, b: 149, k: "chip" },
  { a: 156, b: 156, k: "chip" },
  { a: 162, b: 162, k: "box" },
  { a: 170, b: 171, k: "chip" },
  { a: 177, b: 177, k: "box" },
  { a: 189, b: 189, k: "chip" },
  { a: 201, b: 201, k: "chip" },
  { a: 209, b: 209, k: "chip" },
];
/** Ink (emphasis) words outside the marks; everything else is the grey lead-in. */
export const KEY = new Set([7, 59, 118, 127, 137, 165, 183, 186, 200, 206]);

/** Scene anchors (seconds). */
export const A = {
  list: ws(20) - 0.28, // the listing wall rises
  dark: ws(43) - 0.1, // lights out on "and anyone"
  name: ws(53) - 0.1, // salmon name beat
  ask: ws(67) - 0.3, // intake card
  scan: ws(89) - 0.45, // broker grid
  forms: ws(99) - 0.3, // filing forms
  law: ws(114) - 0.3, // letter + clock
  verify: ws(139) - 0.42, // report card
  prog: ws(166) - 0.42, // weekly progress
  cta: ws(199) - 0.5,
  slam: ws(201),
  send: ws(206),
  end: DURATION,
};

/** Background theme weights: 0 = paper; salmon for the skill name, dark for the exposure beat. */
export const salmonW = (t: number) =>
  ramp(t, A.name - 0.2, A.name + 0.14) * (1 - ramp(t, A.ask - 0.32, A.ask + 0.02));
export const darkW = (t: number) =>
  ramp(t, A.dark - 0.04, A.dark + 0.16) * (1 - ramp(t, A.name + 0.26, A.name + 0.5));

/** Scene chrome: [mono tag, status pill, pill dot is green?] switching at these times. */
export const CHROME: ChromeRow[] = [
  [0, "THE SKILL", "free · $0", true],
  [A.list, "WHAT IS PUBLIC", "listed", false],
  [A.dark, "THE PROBLEM", "exposed", false],
  [A.name, "THE SKILL", "install free", false],
  [A.ask, "INTAKE", "3 / 3 answers", true],
  [A.scan, "THE SCAN", "searching", false],
  [A.forms, "FILING", "filing", false],
  [ws(113) - 0.04, "FILING", "request filed", true],
  [A.law, "THE LAW", "clock 45 days", false],
  [A.verify, "VERIFY", "12 gone", true],
  [A.prog, "RECHECK", "every 7 days", true],
  [A.cta, "COMMENT", "link ready", true],
];

/**
 * Sound design: every cue sits on a picture event, and the picture sits on the same word times.
 * Levels: whoosh .4-.55, UI .25-.35, click .5-.6, pops .2-.45.
 */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.26 },
  ...Array.from({ length: 11 }, (_, i) => ({ t: 0.7 + i * 0.2, sfx: "type_tick", vol: 0.14, len: 0.18 })), // terminal
  { t: ws(16) - 0.03, sfx: "impact", vol: 0.4 }, // "completely free" stamp
  { t: ws(18) - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.list - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // card pushes through, listing rises
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.list + 0.04 + i * 0.09, sfx: "pop_small", vol: 0.2 })), // wall tiles
  { t: ws(24) - 0.02, sfx: "pop_small", vol: 0.26 }, // address row
  { t: ws(26) - 0.02, sfx: "pop_small", vol: 0.26 }, // phone row
  { t: ws(31) - 0.02, sfx: "pop_small", vol: 0.26 }, // relatives row
  { t: ws(33) - 0.02, sfx: "pop", vol: 0.32 }, // PUBLIC sticker
  { t: A.dark - 0.32, sfx: "whoosh_fast", vol: 0.5 }, // push into the listing, lights out
  { t: ws(44) - 0.02, sfx: "impact", vol: 0.5 }, // Anyone. slams
  { t: ws(44) + 0.24, sfx: "pop_small", vol: 0.3 }, // salmon full stop
  { t: ws(49) - 0.02, sfx: "pop_small", vol: 0.24 }, // "a few seconds" pill
  { t: A.name - 0.24, sfx: "riser", vol: 0.22, len: 0.5 }, // salmon frame grows
  { t: ws(58) + 0.02, sfx: "swipe", vol: 0.34 }, // name smears in
  { t: ws(61) - 0.02, sfx: "pop", vol: 0.3 }, // selection box
  { t: ws(63) - 0.02, sfx: "pop_small", vol: 0.24 }, // pill
  { t: A.ask - 0.32, sfx: "whoosh_fast", vol: 0.46 }, // whip to intake
  ...Array.from({ length: 8 }, (_, i) => ({ t: ws(67) + i * 0.06, sfx: "type_tick", vol: 0.15, len: 0.18 })), // prompt
  ...[67, 71, 75].map((i) => ({ t: ws(i) - 0.02, sfx: "pop_small", vol: 0.24 })), // Q rows
  { t: A.scan - 0.32, sfx: "whoosh_fast", vol: 0.46 }, // whip to the scan
  ...Array.from({ length: 7 }, (_, i) => ({ t: ws(89) + i * 0.05, sfx: "type_tick", vol: 0.15, len: 0.18 })), // counter
  ...Array.from({ length: 9 }, (_, i) => ({ t: ws(90) + i * 0.07, sfx: "pop_small", vol: 0.16 })), // tiles
  { t: ws(94) - 0.02, sfx: "swipe", vol: 0.26 }, // scan line
  { t: A.forms - 0.32, sfx: "whoosh_fast", vol: 0.48 }, // whip to the forms
  ...Array.from({ length: 10 }, (_, i) => ({ t: ws(100) + i * 0.09, sfx: "type_tick", vol: 0.15, len: 0.18 })), // fields
  { t: ws(108) - 0.02, sfx: "click", vol: 0.54 }, // submit
  ...[109, 111, 113].map((i) => ({ t: ws(i) - 0.02, sfx: "pop_small", vol: 0.26 })), // filed one by one
  { t: ws(113) + 0.06, sfx: "ding", vol: 0.28 },
  { t: A.law - 0.34, sfx: "whoosh_soft", vol: 0.42 }, // forms fly up, letter rises
  { t: ws(114) - 0.02, sfx: "pop", vol: 0.32 }, // letter
  ...Array.from({ length: 7 }, (_, i) => ({ t: ws(117) + i * 0.1, sfx: "type_tick", vol: 0.14, len: 0.18 })), // legal lines
  { t: ws(127) - 0.03, sfx: "pop", vol: 0.32 }, // clock card
  { t: ws(129) - 0.02, sfx: "swipe", vol: 0.24 }, // clock sweep
  { t: ws(134) - 0.02, sfx: "pop_small", vol: 0.24 }, // GDPR pill
  { t: A.verify - 0.34, sfx: "whoosh_soft", vol: 0.42 }, // letter tilts down, report rises
  ...Array.from({ length: 6 }, (_, i) => ({ t: ws(143) + i * 0.06, sfx: "type_tick", vol: 0.14, len: 0.18 })), // 12
  ...[145, 146, 147, 149].map((i) => ({ t: ws(i) - 0.01, sfx: "pop_small", vol: 0.18 })), // rows
  { t: ws(156) - 0.04, sfx: "whoosh_soft", vol: 0.34 }, // complaint card slides in
  { t: ws(162) - 0.02, sfx: "impact", vol: 0.3 }, // complaint lands (kept low: the voice matters)
  { t: A.prog - 0.32, sfx: "whoosh_soft", vol: 0.4 }, // card-to-card pan
  ...[166, 168, 170, 172].map((i) => ({ t: ws(i) - 0.02, sfx: "pop_small", vol: 0.2 })), // stat tiles
  ...Array.from({ length: 5 }, (_, i) => ({ t: ws(170) + i * 0.1, sfx: "click", vol: 0.22 })), // weekly dots
  { t: ws(177) - 0.02, sfx: "swipe", vol: 0.24 }, // re-adding cycle
  { t: ws(189) - 0.02, sfx: "pop_small", vol: 0.22 }, // optional dashboard row
  { t: A.slam - 1.3, sfx: "riser", vol: 0.22, len: 1.3 }, // builds TO the slam, never on it
  { t: A.cta - 0.42, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe
  ...Array.from({ length: 5 }, (_, i) => ({ t: A.slam - 0.26 + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.18 })), // ERASE typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.26 },
  { t: A.send - 0.02, sfx: "ding", vol: 0.32 }, // link sent
  { t: we(210) + 0.1, sfx: "sting", vol: 0.38 },
];

/** Reused house bed: Mixkit "Cat Walk" (free_llm_api), crossfade-looped to 58 s. */
export const BED = { file: "erase_data/music/bed.wav", vol: 0.38 };
export const VOICE = "erase_data/voiceover.mp3";
export const LINK = "github.com/k7cfo/remove-your-data";
export const CREDIT = "● recreated demo · not affiliated with k7cfo";
