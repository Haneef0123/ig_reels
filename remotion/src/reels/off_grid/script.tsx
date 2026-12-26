import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[], 1.9);

/**
 * off_grid × haneefbuilds — the reference reel's story (uncensored AI on your phone, no internet, free, open source),
 * rebuilt in the house look, ~25.5 s. The reference's product name is wrong ("Private LLM", a fabricated repo): the app
 * in its own screenshots is Off Grid AI, repo off-grid-ai/OGAM — the owner chose the real name (2026-11-22).
 *
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *  0 You 1 can 2 now 3 run 4 uncensored 5 AI 6 on 7 your 8 phone.
 *  9 No 10 internet, 11 no 12 account, 13 and 14 it's 15 free.
 * 16 It's 17 called 18 Off 19 Grid 20 AI,
 * 21 and 22 the 23 whole 24 thing 25 is 26 open 27 source 28 on 29 GitHub.
 * 30 You 31 install 32 it, 33 and 34 it 35 checks 36 what 37 your 38 phone 39 can 40 actually 41 run,
 * 42 then 43 sets 44 the 45 whole 46 thing 47 up 48 for 49 you.
 * 50 Then 51 download 52 any 53 model 54 you 55 want.
 * 56 Open 57 source, 58 unrestricted, 59 whatever 60 you 61 like.
 * 62 Then 63 chat 64 with 65 it 66 with 67 the 68 internet 69 completely 70 off.
 * 71 It 72 even 73 generates 74 AI 75 images 76 right 77 on 78 your 79 phone.
 * 80 So 81 comment 82 phone, 83 and 84 I'll 85 send 86 you 87 the 88 repo.
 */

/** Headline blocks: first word index of each on-screen phrase (≤ ~45 chars so the type stays big). */
export const HB = [0, 6, 9, 13, 16, 21, 30, 33, 42, 50, 56, 62, 66, 71, 76, 80, 83];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 4, b: 4, k: "chip" }, // uncensored
  { a: 8, b: 8, k: "box" }, // phone.
  { a: 10, b: 10, k: "chip" }, // internet
  { a: 15, b: 15, k: "box" }, // free.
  { a: 18, b: 20, k: "box" }, // Off Grid AI (a box reads on salmon; a chip disappears)
  { a: 29, b: 29, k: "chip" }, // GitHub.
  { a: 35, b: 35, k: "box" }, // checks
  { a: 53, b: 53, k: "chip" }, // model
  { a: 58, b: 58, k: "chip" }, // unrestricted
  { a: 70, b: 70, k: "box" }, // off.
  { a: 74, b: 75, k: "chip" }, // AI images
  { a: 79, b: 79, k: "box" }, // phone.
  { a: 82, b: 82, k: "chip" }, // phone (the keyword)
  { a: 88, b: 88, k: "box" }, // repo.
];
/** Ink (emphasis) words outside the marks; everything else is the grey lead-in. */
export const KEY = new Set<number>([3, 5, 31, 41, 49, 51, 57, 63, 73, 76, 81, 85]);

/** Scene anchors (seconds). */
export const A = {
  hook: 0,
  uncensored: ws(4),
  phone: ws(8),
  noInternet: ws(9),
  account: ws(12),
  free: ws(15),
  called: ws(16),
  off: ws(18),
  grid: ws(19),
  ai: ws(20),
  and: ws(21),
  open: ws(26),
  github: ws(29),
  install: ws(30),
  checks: ws(35),
  run: ws(41),
  thenUp: ws(42),
  sets: ws(43),
  you: ws(49),
  thenDownload: ws(50),
  download: ws(51),
  any: ws(52),
  model: ws(53),
  want: ws(55),
  openSrc: ws(56),
  unrestricted: ws(58),
  whatever: ws(59),
  chat: ws(63),
  internet: ws(68),
  completely: ws(69),
  off2: ws(70),
  it: ws(71),
  generates: ws(73),
  images: ws(75),
  right: ws(76),
  phoneEnd: ws(79),
  cta: ws(80),
  slam: ws(82),
  send: ws(85),
  last: we(88),
  end: DURATION,
};

/** Scene boundaries (seconds) — each scene exits in the move that becomes the next one. */
export const S = {
  hook: A.hook,
  privacy: A.noInternet - 0.1,
  name: A.called - 0.05,
  repo: A.and - 0.05,
  setup: A.install - 0.05,
  models: A.thenDownload - 0.24, // "Then download…" at 13.06; enter on the tail of "you."
  offline: A.chat - 0.18,
  images: A.it - 0.1,
  cta: A.cta - 0.05,
};

/** Background theme weights: 0 = paper; salmon for the name beat, dark for the offline beat. */
export const salmonW = (t: number) => ramp(t, A.called - 0.16, A.called + 0.08) * (1 - ramp(t, A.and - 0.36, A.and - 0.06));
export const darkW = (t: number) => ramp(t, S.offline - 0.3, S.offline - 0.1) * (1 - ramp(t, A.it - 0.42, A.it - 0.16));

/** Scene chrome: [time, mono tag, status pill, pill dot is green?] switching with each beat. */
export const CHROME: ChromeRow[] = [
  [0, "ON-DEVICE · CHAT", "airplane mode", false],
  [S.privacy, "THE PRIVACY", "nothing leaves", false],
  [S.name, "THE NAME", "now open", false],
  [S.repo, "GITHUB · REPO", "free", true],
  [S.setup, "THE SETUP", "finding models", false],
  [S.models, "THE MODELS", "hugging face", false],
  [S.offline, "THE OFFLINE", "0 requests", false],
  [S.images, "IMAGE STUDIO", "rendering", false],
  [S.cta, "COMMENT", "link ready", true],
];

/** Camera: [t, scale, dx, dy] — never settles; gentle drift on top of the scenes' own moves. */
export const CAM = [
  [0, 1.0, 0, 0],
  [S.privacy, 1.03, -12, 6],
  [S.name, 1.015, 10, -4],
  [S.repo, 1.035, -6, -8],
  [S.setup, 1.02, 12, -6],
  [S.models, 1.03, -10, -10],
  [S.offline, 1.04, 6, -6],
  [S.images, 1.02, -8, -4],
  [S.cta, 1.01, 0, 0],
  [A.end, 1.025, -6, -12],
] as [number, number, number, number][];

/** Sound design: every cue sits on a picture event; the picture sits on the same word. */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.3 }, // the phone rises in
  { t: A.uncensored - 0.02, sfx: "pop", vol: 0.32 }, // UNCENSORED sticker slaps on
  { t: A.phone + 0.04, sfx: "pop_small", vol: 0.24 }, // the spec card lands
  { t: S.privacy - 0.34, sfx: "whoosh_fast", vol: 0.48 }, // whip into the privacy card
  { t: A.noInternet - 0.02, sfx: "pop", vol: 0.3 }, // row 1
  { t: ws(11) - 0.02, sfx: "pop_small", vol: 0.26 }, // row 2
  { t: A.account + 0.06, sfx: "pop_small", vol: 0.26 }, // row 3
  { t: A.free - 0.02, sfx: "pop", vol: 0.32 }, // row 4
  { t: A.free + 0.18, sfx: "ding", vol: 0.26 }, // "nothing ever leaves the phone"
  { t: S.name - 0.42, sfx: "whoosh_fast", vol: 0.5 }, // push into the title → full salmon
  { t: A.called - 0.02, sfx: "impact", vol: 0.42 }, // the name slams
  { t: A.off + 0.04, sfx: "pop_small", vol: 0.28 }, // selection corners
  { t: A.ai + 0.16, sfx: "pop", vol: 0.3 }, // the URL pill
  { t: S.repo - 0.36, sfx: "whoosh_fast", vol: 0.46 }, // salmon frame collapses into the repo card
  { t: A.github - 0.02, sfx: "impact", vol: 0.38 }, // the GitHub chip
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.and + 0.2 + i * 0.055, sfx: "type_tick", vol: 0.14, len: 0.2 })), // star counter
  { t: A.open - 0.02, sfx: "swipe", vol: 0.3 }, // language bar draws
  { t: S.setup - 0.36, sfx: "whoosh_fast", vol: 0.48 }, // repo card collapses into the phone
  { t: A.install - 0.02, sfx: "pop", vol: 0.32 }, // the phone lands
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.install + 0.16 + i * 0.2, sfx: "pop_small", vol: 0.22 })), // device rows ✓
  { t: A.checks - 0.02, sfx: "click", vol: 0.5 }, // "checks" — the scan starts
  { t: A.run - 0.02, sfx: "ding", vol: 0.32 }, // best fit found
  { t: A.sets + 0.06, sfx: "type_tick", vol: 0.16, len: 0.2 }, // the progress bar runs
  { t: S.models - 0.34, sfx: "whoosh_soft", vol: 0.42 }, // fly-up into the models card
  { t: A.download - 0.02, sfx: "pop", vol: 0.3 }, // row 1
  { t: A.any + 0.04, sfx: "pop_small", vol: 0.24 }, // row 2
  { t: A.model + 0.06, sfx: "pop_small", vol: 0.24 }, // row 3
  { t: A.unrestricted - 0.02, sfx: "impact", vol: 0.34 }, // the uncensored row snaps to the top
  { t: A.unrestricted + 0.16, sfx: "pop", vol: 0.3 }, // "uncensored" tag
  { t: A.whatever + 0.02, sfx: "swipe", vol: 0.28 }, // the row pans
  { t: S.offline - 0.34, sfx: "whoosh_fast", vol: 0.5 }, // push into the phone, lights out
  { t: A.chat - 0.02, sfx: "impact", vol: 0.44 }, // the dark beat lands
  { t: A.internet + 0.04, sfx: "pop", vol: 0.3 }, // the airplane pill
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.internet + 0.1 + i * 0.085, sfx: "type_tick", vol: 0.16, len: 0.2 })), // the reply types
  { t: A.completely, sfx: "impact", vol: 0.5 }, // OFFLINE stamp, on "completely" — 0.56 s of air before the wipe
  { t: A.completely + 0.24, sfx: "ding", vol: 0.28 }, // 0 requests ✓
  { t: S.images - 0.5, sfx: "whoosh_fast", vol: 0.46 }, // salmon wipe back to paper
  { t: A.it - 0.02, sfx: "pop", vol: 0.3 }, // the image card lands
  { t: A.images - 0.02, sfx: "pop", vol: 0.32 }, // the prompt is typed
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.generates + 0.04 + i * 0.14, sfx: "type_tick", vol: 0.14, len: 0.2 })), // render ticks
  { t: A.right - 0.02, sfx: "ding", vol: 0.3 }, // the image lands
  { t: S.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 }, // salmon diagonal wipe into the CTA
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the slam, never on it
  ...Array.from({ length: 5 }, (_, i) => ({ t: A.slam - 0.24 + i * 0.045, sfx: "type_tick", vol: 0.2, len: 0.2 })), // PHONE typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // kept low: the spoken keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent ✓
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** Kraft Twerk (Arulo) bed cut for claude_ultra: its break sits under "So comment PHONE", the return lands at 22.30. */
export const VOICE: string | undefined = "off_grid/voiceover.mp3";
export const BED: { file: string; vol: number } | undefined = { file: "off_grid/music/bed.wav", vol: 0.42 };
export const LINK = "github.com/off-grid-ai/OGAM";
