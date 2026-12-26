import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

/**
 * motion_repos — the reference's "20 free repos / motion studio" reel, house look.
 * Script is the reference script, with two owner-approved truth fixes (see facts.md):
 *   line 5 "This whole reel was made with it." -> "No timeline. No keyframes."
 *   85,000 -> 85K+ (still true at 87.6K today, and stays true)
 *
 * Word indices (0-based, script order); every picture and sound event is keyed to these.
 *
 *   0 Twenty 1 free 2 GitHub 3 repos 4 just 5 turned 6 Claude 7 into 8 a 9 motion 10 studio!
 *  11 But 12 you 13 only 14 need 15 four 16 of 17 them.
 *  18 One: 19 HyperFrames. 20 85K+ 21 stars.
 *  22 Claude 23 writes 24 the 25 animation 26 as 27 plain 28 HTML, 29 and 30 it 31 renders 32 straight 33 to 34 video.
 *  35 No 36 timeline. 37 No 38 keyframes.
 *  39 Two: 40 GSAP 41 skills. 42 The 43 official 44 skills 45 from 46 GreenSock.
 *  47 They 48 teach 49 your 50 agent 51 proper 52 easing 53 and 54 timelines, 55 so 56 the 57 motion 58 stops 59 looking 60 robotic.
 *  61 Three: 62 Blender 63 MCP. 64 Claude 65 drives 66 Blender 67 for 68 you.
 *  69 Ask 70 for 71 a 72 3D 73 scene, 74 and 75 it 76 builds 77 it.
 *  78 Four: 79 Video 80 Shotcraft. 81 Cinematic 82 product 83 promos 84 straight 85 from 86 Claude 87 Code 88 or 89 Codex.
 *  90 And 91 you 92 can 93 still 94 edit 95 every 96 shot.
 *  97 Comment 98 STUDIO 99 and 100 I'll 101 send 102 you 103 all 104 20!
 */
export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

export const KEYWORD = "STUDIO";
export const LINK = "20 repos";

/** Headline blocks: the spoken phrase, short enough to stay 2 lines at 64–98 px. */
export const HB = [0, 4, 8, 11, 15, 18, 20, 22, 26, 29, 32, 35, 37, 39, 42, 45, 47, 51, 53, 55, 58, 61, 64, 67, 69, 74, 78, 81, 84, 88, 90, 94, 97, 99, 102];

export const MARKS: Mark[] = [
  { a: 3, b: 3, k: "box" },
  { a: 9, b: 10, k: "chip" },
  { a: 15, b: 15, k: "chip" },
  { a: 19, b: 19, k: "chip" },
  { a: 20, b: 21, k: "box" },
  { a: 28, b: 28, k: "box" },
  { a: 34, b: 34, k: "chip" },
  { a: 36, b: 36, k: "box" },
  { a: 38, b: 38, k: "box" },
  { a: 40, b: 41, k: "chip" },
  { a: 43, b: 44, k: "box" },
  { a: 46, b: 46, k: "chip" },
  { a: 51, b: 52, k: "box" },
  { a: 60, b: 60, k: "chip" },
  { a: 62, b: 63, k: "chip" },
  { a: 72, b: 73, k: "box" },
  { a: 79, b: 80, k: "chip" },
  { a: 83, b: 83, k: "box" },
  { a: 94, b: 96, k: "box" },
  { a: 98, b: 98, k: "chip" },
  { a: 104, b: 104, k: "box" },
];

export const KEY = new Set([2, 7, 18, 22, 31, 39, 40, 47, 50, 57, 58, 61, 62, 65, 72, 78, 81, 89, 90, 103]);

export const A = {
  but: ws(11),
  four: ws(15),
  one: ws(18),
  hf: ws(19),
  stars: ws(20),
  claude: ws(22),
  plain: ws(27),
  video: ws(34),
  no: ws(35),
  keyframes: ws(37),
  two: ws(39),
  gsap: ws(40),
  official: ws(43),
  green: ws(46),
  they: ws(47),
  proper: ws(51),
  robotic: ws(60),
  three: ws(61),
  blender: ws(62),
  drives: ws(65),
  ask: ws(69),
  scene: ws(73),
  fourShot: ws(78),
  shot: ws(79),
  promos: ws(83),
  codex: ws(89),
  edit: ws(90),
  shotEnd: ws(96),
  cta: ws(97),
  slam: ws(98),
  send: ws(101),
  last: we(104),
  end: DURATION,
};

/** One full-salmon beat (HyperFrames) and one dark beat (the 3D viewport). */
export const salmonW = (t: number) => ramp(t, A.hf - 0.1, A.hf + 0.16) * (1 - ramp(t, A.claude - 0.22, A.claude - 0.02));
export const darkW = (t: number) => ramp(t, A.ask - 0.16, A.ask + 0.06) * (1 - ramp(t, A.fourShot - 0.48, A.fourShot - 0.28));

export const CHROME: ChromeRow[] = [
  [0, "MOTION · REPOS", "20 free", false],
  [A.but - 0.05, "THE SHORTLIST", "4 of 20", false],
  [A.one - 0.05, "REPO 01 / 20", "counting", false],
  [A.stars - 0.02, "REPO 01 / 20", "85K+ stars", false],
  [A.claude - 0.05, "HOW IT WORKS", "HTML → video", false],
  [A.no - 0.05, "NO TIMELINE", "code only", false],
  [A.two - 0.05, "REPO 02 / 20", "official", true],
  [A.they - 0.05, "EASING", "easeOutBack", false],
  [A.three - 0.05, "REPO 03 / 20", "3D", false],
  [A.ask - 0.05, "3D VIEWPORT", "building", false],
  [A.scene + 0.3, "3D VIEWPORT", "built ✓", true],
  [A.fourShot - 0.05, "REPO 04 / 20", "promos", false],
  [A.edit - 0.05, "EDITABLE", "every shot", true],
  [A.cta - 0.05, "COMMENT", "all 20", false],
];

export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.28 },
  ...Array.from({ length: 10 }, (_, i) => ({ t: 0.35 + i * 0.07, sfx: "type_tick", vol: 0.13, len: 0.2 })), // repo wall
  { t: ws(10) - 0.02, sfx: "impact", vol: 0.36 }, // motion studio stamp
  { t: A.but - 0.32, sfx: "whoosh_fast", vol: 0.44 }, // grid dims to four
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.four + i * 0.08, sfx: "pop", vol: 0.3 })), // four tiles
  { t: A.one - 0.3, sfx: "whoosh_fast", vol: 0.48 }, // push into HyperFrames
  ...[ws(20), ws(20) + 0.16, ws(20) + 0.32].map((t) => ({ t, sfx: "type_tick", vol: 0.16, len: 0.2 })), // stars
  { t: A.stars - 0.02, sfx: "ding", vol: 0.3 },
  { t: A.claude - 0.3, sfx: "swipe", vol: 0.36 }, // salmon collapses into the code
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.claude + 0.1 + i * 0.09, sfx: "type_tick", vol: 0.14, len: 0.2 })), // HTML
  { t: A.video - 0.02, sfx: "whoosh_soft", vol: 0.36 }, // renders
  { t: A.video + 0.1, sfx: "ding", vol: 0.3 },
  { t: A.no - 0.3, sfx: "whoosh_fast", vol: 0.44 }, // no-timeline card
  { t: A.keyframes - 0.02, sfx: "swipe", vol: 0.34 }, // keyframes crossed
  { t: A.two - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // GSAP card
  { t: A.official - 0.02, sfx: "pop", vol: 0.32 }, // official badge
  { t: A.they - 0.3, sfx: "whoosh_soft", vol: 0.4 }, // easing card rises
  { t: A.proper - 0.02, sfx: "swipe", vol: 0.3 }, // curve draws
  { t: A.robotic - 0.02, sfx: "click", vol: 0.4 }, // the dot settles
  { t: A.three - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // Blender card
  { t: A.drives - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.ask - 0.34, sfx: "whoosh_fast", vol: 0.5 }, // push into the 3D viewport
  { t: A.ask + 0.1, sfx: "type_tick", vol: 0.12 }, // prompt
  ...Array.from({ length: 3 }, (_, i) => ({ t: A.scene + i * 0.1, sfx: "pop", vol: 0.3 })), // cube, torus, sphere
  { t: A.scene + 0.34, sfx: "ding", vol: 0.3 }, // built
  { t: A.fourShot - 0.34, sfx: "whoosh_fast", vol: 0.48 }, // Shotcraft wipe
  { t: A.shot - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.promos - 0.02, sfx: "swipe", vol: 0.32 }, // shots fill
  { t: A.edit - 0.3, sfx: "whoosh_soft", vol: 0.38 }, // timeline expands
  ...[0, 1, 2].map((k) => ({ t: A.edit + 0.12 + k * 0.1, sfx: "click", vol: 0.32 })), // clip handles
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 },
  { t: A.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.cta + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })), // STUDIO typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 },
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 },
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** v1 bed: the Mixkit Cat Walk cut from the FreeLLMAPI reel (37.6 s). */
export const BED = { file: "free_llm_api/music/bed.wav", vol: 0.38 };
export const VOICE = "motion_repos/voiceover.mp3";
