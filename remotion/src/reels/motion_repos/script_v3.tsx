import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words_v3.json";

/**
 * motion_repos v3 — the short cut (27.7 s voice). Drops "No timeline. No keyframes.",
 * the GSAP easing explanation and "you can still edit every shot"; the remaining lines are the
 * same takes, cut at the silence gaps, so every word keeps its own performance.
 *
 * 0 Twenty 1 free 2 GitHub 3 repos 4 just 5 turned 6 Claude 7 into 8 a 9 motion 10 studio!
 * 11 But 12 you 13 only 14 need 15 four 16 of 17 them.
 * 18 One: 19 HyperFrames. 20 85K+ 21 stars.
 * 22 Claude 23 writes 24 the 25 animation 26 as 27 plain 28 HTML, 29 and 30 it 31 renders 32 straight 33 to 34 video.
 * 35 Two: 36 GSAP 37 skills. 38 The 39 official 40 skills 41 from 42 GreenSock.
 * 43 Three: 44 Blender 45 MCP. 46 Claude 47 drives 48 Blender 49 for 50 you.
 * 51 Ask 52 for 53 a 54 3D 55 scene, 56 and 57 it 58 builds 59 it.
 * 60 Four: 61 Video 62 Shotcraft. 63 Cinematic 64 product 65 promos 66 straight 67 from 68 Claude 69 Code 70 or 71 Codex.
 * 72 Comment 73 STUDIO 74 and 75 I'll 76 send 77 you 78 all 79 20!
 */
export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

export const KEYWORD = "STUDIO";
export const LINK = "20 repos";
export const HB = [0, 4, 8, 11, 15, 18, 20, 22, 26, 29, 32, 35, 38, 41, 43, 46, 49, 51, 56, 60, 63, 66, 70, 72, 74, 77];

export const MARKS: Mark[] = [
  { a: 3, b: 3, k: "box" },
  { a: 9, b: 10, k: "chip" },
  { a: 15, b: 15, k: "chip" },
  { a: 19, b: 19, k: "chip" },
  { a: 20, b: 21, k: "box" },
  { a: 28, b: 28, k: "box" },
  { a: 34, b: 34, k: "chip" },
  { a: 36, b: 37, k: "chip" },
  { a: 39, b: 40, k: "box" },
  { a: 42, b: 42, k: "chip" },
  { a: 44, b: 45, k: "chip" },
  { a: 54, b: 55, k: "box" },
  { a: 61, b: 62, k: "chip" },
  { a: 65, b: 65, k: "box" },
  { a: 73, b: 73, k: "chip" },
  { a: 79, b: 79, k: "box" },
];
export const KEY = new Set([2, 7, 18, 22, 31, 35, 36, 43, 47, 50, 54, 60, 63, 71, 78]);

export const A = {
  but: ws(11),
  four: ws(15),
  one: ws(18),
  hf: ws(19),
  stars: ws(20),
  claude: ws(22),
  plain: ws(27),
  video: ws(34),
  no: ws(35), // unused beat ends as the GSAP card starts
  keyframes: 0,
  two: ws(35),
  gsap: ws(36),
  official: ws(39),
  green: ws(42),
  they: ws(43), // the GSAP card leaves as Blender arrives
  proper: 0,
  robotic: 0,
  three: ws(43),
  blender: ws(44),
  drives: ws(47),
  ask: ws(51),
  scene: ws(55),
  fourShot: ws(60),
  shot: ws(61),
  promos: ws(65),
  codex: ws(71),
  edit: ws(72), // Shotcraft exits into the CTA wipe
  shotEnd: 0,
  cta: ws(72),
  slam: ws(73),
  send: ws(76),
  last: we(79),
  end: DURATION,
};

export const salmonW = (t: number) => ramp(t, A.hf - 0.1, A.hf + 0.16) * (1 - ramp(t, A.claude - 0.22, A.claude - 0.02));
export const darkW = (t: number) => ramp(t, A.ask - 0.16, A.ask + 0.06) * (1 - ramp(t, A.fourShot - 0.48, A.fourShot - 0.28));

export const CHROME: ChromeRow[] = [
  [0, "MOTION · REPOS", "20 free", false],
  [A.but - 0.05, "THE SHORTLIST", "4 of 20", false],
  [A.one - 0.05, "REPO 01 / 20", "counting", false],
  [A.stars - 0.02, "REPO 01 / 20", "85K+ stars", false],
  [A.claude - 0.05, "HOW IT WORKS", "HTML → video", false],
  [A.two - 0.05, "REPO 02 / 20", "official", true],
  [A.three - 0.05, "REPO 03 / 20", "3D", false],
  [A.ask - 0.05, "3D VIEWPORT", "building", false],
  [A.scene + 0.3, "3D VIEWPORT", "built ✓", true],
  [A.fourShot - 0.05, "REPO 04 / 20", "promos", false],
  [A.cta - 0.05, "COMMENT", "all 20", false],
];

export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.28 },
  { t: ws(10) - 0.02, sfx: "impact", vol: 0.36 },
  { t: A.but - 0.32, sfx: "whoosh_fast", vol: 0.44 },
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.four + i * 0.08, sfx: "pop", vol: 0.3 })),
  { t: A.one - 0.3, sfx: "whoosh_fast", vol: 0.48 },
  { t: A.stars - 0.02, sfx: "ding", vol: 0.3 },
  { t: A.claude - 0.3, sfx: "swipe", vol: 0.36 },
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.claude + 0.1 + i * 0.09, sfx: "type_tick", vol: 0.14, len: 0.2 })),
  { t: A.video - 0.02, sfx: "whoosh_soft", vol: 0.36 },
  { t: A.video + 0.1, sfx: "ding", vol: 0.3 },
  { t: A.two - 0.3, sfx: "whoosh_fast", vol: 0.46 },
  { t: A.official - 0.02, sfx: "pop", vol: 0.32 },
  { t: A.three - 0.3, sfx: "whoosh_fast", vol: 0.46 },
  { t: A.drives - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.ask - 0.34, sfx: "whoosh_fast", vol: 0.5 },
  ...Array.from({ length: 3 }, (_, i) => ({ t: A.scene + i * 0.1, sfx: "pop", vol: 0.3 })),
  { t: A.scene + 0.34, sfx: "ding", vol: 0.3 },
  { t: A.fourShot - 0.34, sfx: "whoosh_fast", vol: 0.48 },
  { t: A.shot - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.promos - 0.02, sfx: "swipe", vol: 0.32 },
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 },
  { t: A.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 },
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.cta + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })),
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 },
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 },
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

export const BED = { file: "free_llm_api/music/bed.wav", vol: 0.38 };
export const VOICE = "motion_repos/voiceover_v3.mp3";
