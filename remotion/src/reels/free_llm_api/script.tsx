import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

/**
 * free_llm_api — "run Claude Code for free" (FreeLLMAPI), rebuilt on the haneefbuilds kit.
 * Script and voice verbatim from the approved v1 reel (Haneef Shaik take, final.wav, 36.2 s).
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *   0 I 1 don't 2 recommend 3 this, 4 but 5 you 6 can 7 run 8 Claude 9 Code 10 for 11 free.
 *  12 Claude 13 Code 14 is 15 the 16 agent.
 *  17 Claude 18 is 19 the 20 brain 21 you 22 pay 23 for.
 *  24 This 25 free 26 GitHub 27 repo 28 swaps 29 the 30 brain.
 *  31 It's 32 called 33 Free 34 LLM 35 API.
 *  36 It 37 stacks 38 the 39 free 40 tiers 41 of 42 87 43 AI 44 providers.
 *  45 Add 46 your 47 free 48 keys, 49 and 50 that's 51 up 52 to 53 10 54 billion 55 tokens 56 a 57 month.
 *  58 Gemini, 59 Qwen, 60 DeepSeek, 61 all 62 behind 63 one 64 key.
 *  65 Here's 66 the 67 trick.
 *  68 It 69 runs 70 a 71 tiny 72 server 73 on 74 your 75 computer 76 that 77 speaks 78 Claude's 79 language.
 *  80 So 81 Claude 82 Code 83 thinks 84 it's 85 talking 86 to 87 Claude, 88 but 89 every 90 request 91 goes 92 to 93 a 94 free 95 model.
 *  96 When 97 one 98 runs 99 out, 100 it 101 jumps 102 to 103 the 104 next.
 * 105 The 106 catch?
 * 107 It's 108 not 109 real 110 Claude.
 * 111 Great 112 for 113 side 114 projects, 115 not 116 client 117 work.
 * 118 Comment 119 free, 120 and 121 I'll 122 send 123 you 124 the 125 repo.
 */
export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

export const KEYWORD = "FREE";
export const LINK = "freellmapi";

/** Headline blocks: first word index of each on-screen phrase (short phrases keep the type big). */
export const HB = [0, 4, 12, 17, 24, 31, 36, 41, 45, 49, 53, 58, 61, 65, 68, 72, 76, 80, 84, 88, 91, 96, 100, 105, 107, 111, 115, 118, 120];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 8, b: 9, k: "box" },
  { a: 11, b: 11, k: "chip" },
  { a: 14, b: 16, k: "chip" },
  { a: 20, b: 20, k: "box" },
  { a: 22, b: 22, k: "chip" },
  { a: 25, b: 25, k: "chip" },
  { a: 30, b: 30, k: "box" },
  { a: 33, b: 35, k: "box" },
  { a: 42, b: 42, k: "chip" },
  { a: 44, b: 44, k: "box" },
  { a: 47, b: 47, k: "chip" },
  { a: 53, b: 54, k: "chip" },
  { a: 58, b: 58, k: "chip" },
  { a: 59, b: 59, k: "chip" },
  { a: 60, b: 60, k: "chip" },
  { a: 63, b: 64, k: "box" },
  { a: 67, b: 67, k: "chip" },
  { a: 71, b: 72, k: "chip" },
  { a: 78, b: 79, k: "box" },
  { a: 81, b: 82, k: "box" },
  { a: 87, b: 87, k: "chip" },
  { a: 94, b: 95, k: "chip" },
  { a: 98, b: 99, k: "box" },
  { a: 104, b: 104, k: "chip" },
  { a: 106, b: 106, k: "box" },
  { a: 109, b: 110, k: "chip" },
  { a: 113, b: 114, k: "chip" },
  { a: 116, b: 117, k: "box" },
  { a: 119, b: 119, k: "chip" },
  { a: 125, b: 125, k: "box" },
];

/** Ink (emphasis) words outside the marks; everything else is the grey lead-in. */
export const KEY = new Set([2, 7, 28, 37, 50, 62, 69, 77, 90, 101, 112, 120, 124]);

/** Scene anchors (seconds). */
export const A = {
  free: ws(11),
  agent: ws(12),
  brain: ws(17),
  swap: ws(24),
  called: ws(31),
  api: ws(33),
  stacks: ws(36),
  prov: ws(42),
  add: ws(45),
  keys: ws(48),
  tokens: ws(53),
  billion: ws(54),
  month: ws(57),
  brands: ws(58),
  qwen: ws(59),
  deep: ws(60),
  onekey: ws(63),
  trick: ws(65),
  server: ws(68),
  comp: ws(75),
  speaks: ws(77),
  so: ws(80),
  thinks: ws(83),
  every: ws(89),
  freeModel: ws(94),
  when: ws(96),
  runsOut: ws(98),
  jumps: ws(101),
  next: ws(104),
  catch: ws(105),
  notReal: ws(107),
  real: ws(109),
  great: ws(111),
  side: ws(113),
  client: ws(115),
  cta: ws(118),
  slam: ws(119),
  send: ws(122),
  last: we(125),
  end: DURATION,
};

/** Background theme weights: 0 = paper; salmon for the name beat, dark for the catch/truth beat. */
export const salmonW = (t: number) => ramp(t, A.called - 0.08, A.called + 0.18) * (1 - ramp(t, A.stacks - 0.24, A.stacks - 0.02));
export const darkW = (t: number) => ramp(t, A.catch - 0.18, A.catch + 0.06) * (1 - ramp(t, A.great - 0.12, A.great + 0.06));

/** Scene chrome: [switch time, mono tag, status pill, pill dot is green?]. */
export const CHROME: ChromeRow[] = [
  [0, "CLAUDE CODE · BILLING", "paid", false],
  [A.agent - 0.05, "THE AGENT", "terminal", false],
  [A.brain - 0.05, "THE BRAIN", "$20 / month", false],
  [A.swap - 0.05, "THE SWAP", "repo →", false],
  [A.called - 0.05, "THE NAME", "public", false],
  [A.stacks - 0.05, "THE STACK", "87 providers", false],
  [A.add - 0.05, "FREE TIERS", "keys needed", false],
  [A.brands - 0.05, "ONE KEY", "3 brands", false],
  [A.trick - 0.05, "THE TRICK", "local proxy", false],
  [A.server - 0.05, "LOCALHOST", "listening", false],
  [A.so - 0.05, "THE ROUTE", "spoofed", false],
  [A.when - 0.05, "FAILOVER", "next up", false],
  [A.catch - 0.05, "THE CATCH", "there's one", false],
  [A.notReal - 0.05, "TRUTH", "not Claude", false],
  [A.great - 0.05, "THE FIT", "side projects ✓", true],
  [A.cta - 0.05, "COMMENT", "link ready", true],
];

/**
 * Sound design: every cue sits on a picture event, and the picture sits on the same word times.
 * Levels follow the skill's mix (whoosh .4–.55, UI .25–.35, click .5–.6, pops .2–.45).
 */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.28 },
  { t: ws(3) - 0.02, sfx: "pop_small", vol: 0.24 }, // "I don't recommend this" sticker
  { t: A.free - 0.03, sfx: "impact", vol: 0.4 }, // price flips to $0
  { t: A.agent - 0.4, sfx: "whoosh_fast", vol: 0.46 }, // push into the agent
  { t: A.brain - 0.36, sfx: "whoosh_soft", vol: 0.38 }, // fly-up to the brain
  { t: A.swap - 0.34, sfx: "whoosh_fast", vol: 0.44 }, // slide to the swap
  { t: ws(28) - 0.02, sfx: "swipe", vol: 0.3 }, // the brain is swapped
  { t: A.called - 0.42, sfx: "whoosh_fast", vol: 0.5 }, // push into the repo, salmon grows
  { t: A.api - 0.02, sfx: "swipe", vol: 0.3 }, // "Free" smears in
  { t: ws(34) - 0.02, sfx: "swipe", vol: 0.3 }, // "LLM"
  { t: ws(35) - 0.02, sfx: "swipe", vol: 0.3 }, // "API."
  { t: A.stacks - 0.5, sfx: "pop", vol: 0.28 }, // repo pill
  { t: A.stacks - 0.34, sfx: "whoosh_fast", vol: 0.46 }, // salmon frame collapses into a tile
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.stacks + 0.06 + i * 0.06, sfx: "type_tick", vol: 0.16, len: 0.2 })), // 87
  ...Array.from({ length: 5 }, (_, i) => ({ t: A.stacks + i * ((A.prov - A.stacks) / 5), sfx: "pop_small", vol: 0.14 })), // tile rows
  { t: A.prov - 0.02, sfx: "ding", vol: 0.3 }, // 87 providers
  { t: A.add - 0.36, sfx: "whoosh_soft", vol: 0.4 }, // tokens card rises
  ...Array.from({ length: 10 }, (_, i) => ({ t: A.tokens + i * ((A.billion + 0.3 - A.tokens) / 10), sfx: "type_tick", vol: 0.14, len: 0.2 })), // counter
  { t: A.billion + 0.05, sfx: "ding", vol: 0.32 }, // 10 billion
  { t: ws(46) - 0.02, sfx: "pop_small", vol: 0.2 }, // key chips
  { t: ws(47) - 0.02, sfx: "pop_small", vol: 0.2 },
  { t: A.keys - 0.02, sfx: "pop_small", vol: 0.2 },
  { t: A.brands - 0.34, sfx: "whoosh_fast", vol: 0.44 }, // whip to one key
  { t: A.brands - 0.02, sfx: "pop", vol: 0.3 }, // Gemini
  { t: A.qwen - 0.02, sfx: "pop", vol: 0.3 }, // Qwen
  { t: A.deep - 0.02, sfx: "pop", vol: 0.3 }, // DeepSeek
  { t: A.onekey - 0.02, sfx: "pop", vol: 0.32 }, // one key
  { t: ws(64) - 0.02, sfx: "ding", vol: 0.28 },
  { t: A.trick - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // push into the key
  { t: ws(67) - 0.02, sfx: "click", vol: 0.5 }, // the switch flips
  { t: A.server - 0.3, sfx: "whoosh_soft", vol: 0.4 }, // terminal rises
  ...Array.from({ length: 10 }, (_, i) => ({ t: A.server + i * 0.06, sfx: "type_tick", vol: 0.15, len: 0.2 })), // npx typed
  { t: A.comp + 0.1, sfx: "ding", vol: 0.28 }, // listening
  { t: A.speaks - 0.02, sfx: "pop_small", vol: 0.24 }, // speaks Claude's API
  { t: A.so - 0.3, sfx: "swipe", vol: 0.38 }, // window morphs into the route
  { t: A.thinks - 0.02, sfx: "whoosh_soft", vol: 0.3 }, // request sets off
  { t: A.freeModel - 0.02, sfx: "pop", vol: 0.34 }, // lands on a free model
  { t: A.when - 0.34, sfx: "whoosh_fast", vol: 0.46 }, // fly-up to failover
  { t: A.runsOut - 0.02, sfx: "pop_small", vol: 0.26 }, // limit reached
  { t: A.jumps - 0.02, sfx: "click", vol: 0.5 }, // jumps to the next
  { t: A.next - 0.02, sfx: "pop", vol: 0.3 }, // next lights
  { t: A.catch - 0.4, sfx: "whoosh_fast", vol: 0.5 }, // push into the dark
  { t: A.catch - 0.02, sfx: "impact", vol: 0.42 }, // the question mark
  { t: A.notReal - 0.02, sfx: "pop_small", vol: 0.26 }, // "Claude"
  { t: A.real - 0.02, sfx: "swipe", vol: 0.4 }, // the strike
  { t: ws(110) - 0.02, sfx: "impact", vol: 0.34 }, // not real Claude stamp
  { t: A.great - 0.02, sfx: "pop", vol: 0.3 }, // two cards
  { t: A.side - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.client - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the keyword
  { t: A.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.cta + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })), // FREE typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // slam kept low: the keyword stays audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** Reuse of the approved v1 bed (Mixkit Cat Walk, cut to 37.6 s for this voice timing). */
export const BED = { file: "free_llm_api/music/bed.wav", vol: 0.38 };
export const VOICE = "free_llm_api/voiceover.mp3";
