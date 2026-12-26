import type { ChromeRow, CamKey, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[], 2.4);

/**
 * higgsfield_claude × haneefbuilds — the reference reel's script verbatim (owner, 2026-11-23); only the keyword changed
 * (Black Friday → HIGGSFIELD). Word indices (0-based, script order); every picture and sound event keys to one.
 *
 *   0 So 1 you 2 have 3 three 4 days.
 *   5 Three 6 days 7 to 8 generate 9 unlimited 10 images 11 and 12 videos 13 on 14 Claude 15 before 16 it 17 goes 18 paid
 *  19 and 20 uses 21 up 22 credits.
 *  23 Here 24 are 25 the 26 top 27 four 28 things 29 that 30 you 31 should 32 do 33 before 34 it 35 goes 36 paid.
 *  37 Number 38 one, 39 build 40 a 41 website.
 *  42 Because 43 all 44 you 45 have 46 to 47 do 48 is 49 pick 50 five 51 websites 52 that 53 you 54 love, 55 and 56 Claude
 *  57 builds 58 it 59 out 60 for 61 you 62 in 63 that 64 look.
 *  65 Because 66 honestly, 67 Claude 68 crushes 69 it 70 as 71 a 72 web 73 dev.
 *  74 Number 75 two, 76 so 77 you 78 get 79 Claude 80 to 81 edit 82 all 83 your 84 reels 85 with 86 Higgsfield 87 Short 88 Studio.
 *  89 This 90 is 91 exactly 92 how 93 I 94 edit 95 my 96 reels, 97 because 98 it 99 connects 100 and 101 cuts 102 every
 * 103 single 104 word, 105 adds 106 a 107 new 108 graphic 109 every 110 two 111 seconds.
 * 112 Just 113 type 114 /shortstudio 115 and 116 it'll 117 work.
 * 118 Number 119 three, 120 make 121 a 122 4K 123 film 124 scene 125 using 126 Higgsfield 127 Seedance 128 2.5.
 * 129 If 130 you 131 want 132 to 133 make 134 an 135 AI 136 film 137 in 138 2026, 139 this 140 is 141 how 142 you 143 start.
 * 144 And 145 number 146 four, 147 turn 148 a 149 product 150 photo 151 into 152 a 153 GTA 154 inspired 155 ad.
 * 156 GTA 157 is 158 all 159 over 160 the 161 place, 162 so 163 this 164 is 165 sure 166 shot 167 viral 168 material.
 * 169 Here 170 are 171 the 172 commands 173 behind 174 this 175 shot.
 * 176 To 177 try 178 this 179 yourself, 180 connect 181 Higgsfield 182 MCP 183 to 184 Claude.
 * 185 If 186 you're 187 new, 188 you 189 get 190 three 191 days 192 of 193 free 194 unlimited 195 generation.
 * 196 And 197 if 198 you 199 want 200 the 201 Higgsfield 202 Black 203 Friday 204 sale, 205 comment 206 HIGGSFIELD 207 and
 * 208 I'll 209 send 210 it 211 to 212 you.
 */

export const KEYWORD = "HIGGSFIELD";
export const K = 206; // "Higgsfield" also appears at 86, 126, 181, 201 — the keyword is fixed by index
const SEND = 209;

/** Scene anchors (seconds) — one per beat, all from word indices. Scene n lives in [A.x − 0.36, A.next]. */
export const A = {
  hook: ws(0), // 1 Clock: "So you have three days"
  gen: ws(5), // 2 Generate: Claude chat, images on 10, videos on 12
  images: ws(10),
  videos: ws(12),
  paid: ws(15), // 3 Credits — the SALMON beat
  credits: ws(20), // "uses up credits": the meter drains
  list: ws(23), // 4 List of four
  four: ws(26),
  one: ws(37), // 5 Website prompt: "Number one, build a website"
  pick: ws(49), // five thumbnails pop on 50/51
  builds: ws(55), // 6 Website result: "and Claude builds it out…"
  crushes: ws(65), // "Because honestly, Claude crushes it as a web dev"
  webdev: ws(72),
  two: ws(74), // 7 Reels: phone + Short Studio
  studio: ws(86),
  exactly: ws(89), // "This is exactly how I edit my reels"
  cuts: ws(101), // timeline cuts on every word (101–104)
  graphic: ws(105), // graphics every two seconds (105–111)
  type: ws(112), // 8 /shortstudio typed, "work" ✓ on 117
  work: ws(117),
  three: ws(118), // 9 Film — the DARK beat
  seedance: ws(126),
  aifilm: ws(129), // "If you want to make an AI film in 2026"
  y2026: ws(138),
  start: ws(139),
  four4: ws(144), // 10 GTA ad: product photo → GTA inspired poster on 153
  gta: ws(153),
  allover: ws(156), // "GTA is all over the place"
  viral: ws(165), // "sure shot viral material"
  commands: ws(169), // 11 Commands: three /…-hf rows
  connect: ws(176), // 12 Connect: toggle flips on 180
  connectWord: ws(180),
  newUser: ws(185), // 13 Trial: 3 days of free unlimited generation
  sale: ws(196), // 14 Black Friday sale card (202–204)
  bf: ws(202),
  cta: ws(205), // "comment" — wipe into the keyword card
  slam: ws(K),
  send: ws(SEND),
  last: we(212),
  end: DURATION,
};

/** Headline blocks: first word index of each on-screen phrase (≤ ~45 chars so the type stays big). */
export const HB = [
  0, 5, 10, 15, 23, 29, 37, 42, 49, 55, 60, 65, 67, 74, 80, 85, 89, 97, 102, 105, 112, 118, 125, 129, 139, 144, 151, 156,
  162, 169, 176, 180, 183, 185, 192, 196, 202, 205, 207,
];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 3, b: 4, k: "chip" }, // three days
  { a: 9, b: 9, k: "chip" }, // unlimited
  { a: 14, b: 14, k: "box" }, // Claude
  { a: 18, b: 18, k: "box" }, // paid (salmon beat: boxes, not chips)
  { a: 22, b: 22, k: "box" }, // credits
  { a: 26, b: 28, k: "chip" }, // top four things
  { a: 41, b: 41, k: "box" }, // website
  { a: 50, b: 51, k: "chip" }, // five websites
  { a: 62, b: 64, k: "chip" }, // in that look
  { a: 72, b: 73, k: "chip" }, // web dev
  { a: 81, b: 84, k: "box" }, // edit all your reels
  { a: 87, b: 88, k: "chip" }, // Short Studio (chip can't wrap: 86–88 ran off both edges)
  { a: 101, b: 104, k: "chip" }, // cuts every single word
  { a: 107, b: 108, k: "box" }, // new graphic
  { a: 114, b: 114, k: "chip" }, // /shortstudio
  { a: 122, b: 122, k: "chip" }, // 4K
  { a: 127, b: 128, k: "box" }, // Seedance 2.5
  { a: 135, b: 136, k: "chip" }, // AI film
  { a: 153, b: 154, k: "box" }, // GTA inspired
  { a: 167, b: 168, k: "chip" }, // viral material
  { a: 172, b: 172, k: "chip" }, // commands
  { a: 181, b: 182, k: "box" }, // Higgsfield MCP
  { a: 190, b: 191, k: "chip" }, // three days
  { a: 193, b: 194, k: "box" }, // free unlimited
  { a: 202, b: 204, k: "chip" }, // Black Friday sale
  { a: K, b: K, k: "chip" },
];

/** Ink (emphasis) words outside the marks; everything else is the grey lead-in. */
export const KEY = new Set<number>([0, 8, 10, 12, 86, 37, 38, 39, 49, 56, 57, 67, 68, 74, 75, 94, 96, 112, 113, 117, 118, 119, 120, 123, 124, 133, 138, 143, 144, 145, 146, 147, 149, 150, 156, 172, 180, 187, 205, 209]);

/** Background weights: ONE salmon beat ("before it goes paid and uses up credits") and ONE dark beat (the film). */
export const salmonW = (t: number) => ramp(t, A.paid - 0.3, A.paid + 0.02) * (1 - ramp(t, A.list - 0.5, A.list - 0.14));
export const darkW = (t: number) => ramp(t, A.three - 0.34, A.three - 0.04) * (1 - ramp(t, A.four4 - 0.4, A.four4 - 0.1)); // fades with the film flying up, no static grey wash

/** Scene chrome: [time, mono tag, status pill, pill dot is green?]. */
export const CHROME: ChromeRow[] = [
  [0, "THE CLOCK", "3 days left", false],
  [A.gen - 0.24, "THE NEWS", "on Claude", false],
  [A.images - 0.05, "THE NEWS", "generating", false],
  [A.paid - 0.3, "THE CATCH", "then paid", false],
  [A.list - 0.24, "THE LIST", "top 4", false],
  [A.one - 0.24, "NO. 1 · WEBSITE", "1 / 4", false],
  [A.builds - 0.24, "NO. 1 · RESULT", "building", false],
  [A.crushes - 0.1, "NO. 1 · RESULT", "built", true],
  [A.two - 0.24, "NO. 2 · REELS", "2 / 4", false],
  [A.cuts - 0.24, "NO. 2 · REELS", "cutting", false],
  [A.type - 0.24, "NO. 2 · THE COMMAND", "typing", false],
  [A.work - 0.05, "NO. 2 · THE COMMAND", "it works", true],
  [A.three - 0.3, "NO. 3 · FILM", "3 / 4", false],
  [A.aifilm - 0.24, "NO. 3 · FILM", "rendering", false],
  [A.four4 - 0.3, "NO. 4 · PRODUCT AD", "4 / 4", false],
  [A.viral - 0.24, "NO. 4 · PRODUCT AD", "viral", false],
  [A.commands - 0.24, "NO. 4 · COMMANDS", "3 shots", false],
  [A.connect - 0.24, "THE SETUP", "MCP", false],
  [A.connectWord + 0.2, "THE SETUP", "connected", true],
  [A.newUser - 0.24, "THE TRIAL", "new users", false],
  [A.sale - 0.24, "THE SALE", "Black Friday", false],
  [A.cta - 0.3, "COMMENT", "link ready", true],
  [A.send - 0.02, "COMMENT", "link sent", true],
];

/** Camera: [t, scale, dx, dy] — never settles; one key per beat, alternating ~1.0 / ~1.03. */
export const CAM: CamKey[] = [
  [0, 1.05, 0, 14],
  [A.gen, 1.0, -6, 6],
  [A.images, 1.035, 6, -4],
  [A.paid, 1.0, 0, 0],
  [A.credits, 1.04, -6, 6],
  [A.list, 1.0, 4, 4],
  [A.one, 1.03, -6, 8],
  [A.pick, 1.0, 6, -6],
  [A.builds, 1.035, -4, 4],
  [A.crushes, 1.0, 6, 6],
  [A.two, 1.03, -6, -4],
  [A.exactly, 1.0, 4, 8],
  [A.cuts, 1.04, -6, 0],
  [A.type, 1.0, 0, 6],
  [A.three, 1.05, 0, -6],
  [A.aifilm, 1.01, -6, 4],
  [A.four4, 1.03, 6, 6],
  [A.allover, 1.0, -4, -4],
  [A.commands, 1.035, 6, 6],
  [A.connect, 1.0, -6, 4],
  [A.newUser, 1.035, 4, -6],
  [A.sale, 1.0, -4, 6],
  [A.cta, 1.0, 0, 0],
  [A.end, 1.03, -4, -10],
];

/** Sound design: every cue sits on a picture event; the picture sits on the same word. Scene cues are merged in. */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.3 }, // the clock card rises
  { t: A.cta - 0.42, sfx: "whoosh_fast", vol: 0.38 }, // salmon wipe into the end card
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the keyword slam
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.slam - 0.26 + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })), // keyword typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // kept low: the spoken keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** Set after the voice step and the music step. */
export const VOICE: string | undefined = "higgsfield_claude/voiceover.mp3";
export const BED: { file: string; vol: number } | undefined = { file: "higgsfield_claude/music/bed.wav", vol: 0.55 };
export const LINK = "Higgsfield Black Friday sale";
