import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

/**
 * TimesFM × haneefbuilds — the @princiguptai reference's story, near-verbatim, with two factual fixes the owner
 * approved (2026-11-23): "seasonal spikes" (Google's paper shows trend + seasonality, not holidays) and "in Sheets
 * through BigQuery" (Sheets forecasting is Connected Sheets → BigQuery). Facts: reels/timesfm/facts.md.
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *   0 This 1 new 2 model 3 from 4 Google 5 can 6 predict 7 the 8 future.
 *   9 It's 10 called 11 TimesFM, 12 which 13 stands 14 for 15 Time 16 Series 17 Foundation 18 Model.
 *   19 And 20 here's 21 how 22 it 23 works.
 *   24 You 25 know 26 how 27 ChatGPT 28 reads 29 a 30 sentence 31 and 32 guesses 33 the 34 next 35 word?
 *   36 TimesFM 37 does 38 the 39 same 40 thing, 41 but 42 with 43 numbers.
 *   44 So 45 it 46 reads 47 your 48 past 49 data 50 as 51 small 52 chunks, 53 and 54 predicts 55 the 56 chunks
 *   57 that 58 come 59 next.
 *   60 Google 61 trained 62 it 63 on 64 billions 65 of 66 real-world 67 data 68 points.
 *   69 So 70 it 71 already 72 understands 73 trends, 74 weekly 75 cycles, 76 and 77 seasonal 78 spikes.
 *   79 That's 80 why 81 you 82 can 83 forecast 84 sales, 85 plan 86 inventory, 87 predict 88 traffic,
 *   89 or 90 even 91 electricity 92 demand.
 *   93 And 94 it 95 works 96 right 97 inside 98 BigQuery, 99 and 100 in 101 Sheets 102 through 103 BigQuery.
 *   104 Comment 105 future, 106 and 107 I'll 108 send 109 you 110 the 111 repo. 112 Follow 113 for 114 more
 *   115 AI 116 tools 117 like 118 this.
 */

/** Headline blocks: first word index of each on-screen phrase. */
export const HB = [
  0, 5,            // This new model from Google / can predict the future.
  9, 12, 15, 17,   // It's called TimesFM, / which stands for / Time Series / Foundation Model.
  19,              // And here's how it works.
  24, 28, 31,      // You know how ChatGPT / reads a sentence / and guesses the next word?
  36, 41,          // TimesFM does the same thing, / but with numbers.
  44, 50, 53, 57,  // So it reads your past data / as small chunks, / and predicts the chunks / that come next.
  60, 64, 67,      // Google trained it on / billions of real-world / data points.
  69, 73, 76,      // So it already understands / trends, weekly cycles, / and seasonal spikes.
  79, 83, 85, 87, 90, // That's why you can / forecast sales, / plan inventory, / predict traffic, / or even electricity demand.
  93, 97, 101,     // And it works right inside / BigQuery, and in Sheets / through BigQuery.
  104, 107, 112, 116, // Comment future, / and I'll send you the repo. / Follow for more AI tools / like this.
];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 7, b: 7, k: "chip" },    // future
  { a: 11, b: 11, k: "box" },   // TimesFM
  { a: 15, b: 16, k: "box" },   // Time Series
  { a: 32, b: 32, k: "chip" },  // guesses
  { a: 34, b: 35, k: "box" },   // next word?
  { a: 43, b: 43, k: "chip" },  // numbers
  { a: 51, b: 52, k: "chip" },  // small chunks
  { a: 56, b: 56, k: "chip" },  // chunks
  { a: 64, b: 64, k: "chip" },  // billions
  { a: 73, b: 73, k: "box" },   // trends
  { a: 77, b: 78, k: "chip" },  // seasonal spikes
  { a: 83, b: 84, k: "chip" },  // forecast sales
  { a: 98, b: 98, k: "chip" },  // BigQuery
  { a: 101, b: 101, k: "box" }, // Sheets
  { a: 105, b: 105, k: "chip" },// future
  { a: 111, b: 111, k: "box" }, // repo
];
/** Ink (emphasis) words outside the marks; everything else is the grey lead-in. */
export const KEY = new Set([3, 4, 6, 17, 18, 27, 28, 48, 54, 72, 85, 87, 90, 91, 92, 95, 115]);

/** Scene anchors (seconds). */
export const A = {
  hook: 0,
  name: ws(9),        // It's called TimesFM,
  stands: ws(12),     // which stands for
  full: ws(15),       // Time Series Foundation Model.
  how: ws(19),        // And here's how it works.
  analogy: ws(24),    // You know how ChatGPT...
  sentence: ws(29),   // a sentence
  nextWord: ws(33),   // the next word?
  same: ws(36),       // TimesFM does the same thing,
  nums: ws(41),       // but with numbers.
  chunk: ws(44),      // So it reads your past data
  small: ws(50),      // as small chunks,
  predicts: ws(53),   // and predicts the chunks...
  proof: ws(60),      // Google trained it on
  billions: ws(64),   // billions
  dataPts: ws(67),    // data points.
  understands: ws(69),// So it already understands
  trends: ws(73),     // trends,
  weekly: ws(74),     // weekly cycles,
  seasonal: ws(76),   // and seasonal spikes.
  use: ws(79),        // That's why you can
  sales: ws(83),      // forecast sales,
  inventory: ws(85),  // plan inventory,
  traffic: ws(87),    // predict traffic,
  elec: ws(90),       // or even electricity demand.
  where: ws(93),      // And it works right inside
  bigquery: ws(98),   // BigQuery,
  sheets: ws(101),    // in Sheets
  cta: ws(104),       // Comment
  slam: ws(105),      // future
  send: ws(107),      // and I'll send you the repo.
  last: we(118) + 0.25,
  end: DURATION,
};

/** Background theme weights: 0 = paper; salmon for the name beat, dark for the training-data proof. */
export const salmonW = (t: number) => ramp(t, A.name - 0.12, A.name + 0.22) * (1 - ramp(t, A.full - 0.3, A.full - 0.04));
export const darkW = (t: number) => ramp(t, A.proof - 0.18, A.proof + 0.04) * (1 - ramp(t, A.understands - 0.26, A.understands - 0.02));

/** Scene chrome: [at, mono tag, status pill, green dot?]. */
export const CHROME: ChromeRow[] = [
  [0, "FORECASTING", "new model", false],
  [A.name - 0.05, "THE NAME", "now open", false],
  [A.full - 0.05, "GITHUB · REPO", "open source", true],
  [A.how - 0.05, "HOW IT WORKS", "one model", false],
  [A.analogy - 0.05, "THE ANALOGY", "next word", false],
  [A.same - 0.05, "THE ANALOGY", "numbers", false],
  [A.chunk - 0.05, "HOW IT WORKS", "chunking", false],
  [A.proof - 0.05, "THE PROOF", "trained", true],
  [A.understands - 0.05, "WHAT IT KNOWS", "seasonality", false],
  [A.use - 0.05, "USE CASES", "forecast", false],
  [A.where - 0.05, "WHERE IT RUNS", "BigQuery + Sheets", true],
  [A.cta - 0.05, "COMMENT", "link ready", true],
];

/** Sound design — every cue sits on a picture event, keyed to the same word times. */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.26, len: 1.2 },
  { t: ws(4) - 0.02, sfx: "pop_small", vol: 0.2 },        // Google pill
  { t: A.name - 0.4, sfx: "whoosh_fast", vol: 0.46 },     // push into the salmon name beat
  { t: A.name + 0.06, sfx: "impact", vol: 0.32 },         // TimesFM lands
  { t: A.full - 0.34, sfx: "whoosh_fast", vol: 0.44 },    // repo card rises
  { t: A.how - 0.32, sfx: "whoosh_soft", vol: 0.34 },
  { t: A.analogy - 0.36, sfx: "whoosh_fast", vol: 0.46 }, // ChatGPT card rises
  { t: ws(30) - 0.02, sfx: "type_tick", vol: 0.16, len: 0.2 },
  { t: ws(32) - 0.02, sfx: "type_tick", vol: 0.16, len: 0.2 },
  { t: A.nextWord - 0.02, sfx: "pop", vol: 0.34 },        // next-word chips
  { t: A.nextWord + 0.1, sfx: "pop_small", vol: 0.24 },
  { t: A.nums - 0.24, sfx: "swipe", vol: 0.34 },          // window morph to numbers
  { t: A.chunk - 0.34, sfx: "whoosh_fast", vol: 0.48 },   // whip to the chart
  { t: A.small - 0.02, sfx: "swipe", vol: 0.3 },          // chunk boxes
  { t: A.small + 0.12, sfx: "pop_small", vol: 0.22 },
  { t: A.predicts + 0.08, sfx: "pop", vol: 0.32 },        // forecast blocks
  { t: A.proof - 0.36, sfx: "whoosh_fast", vol: 0.5 },    // push into the dark beat
  { t: A.billions - 0.02, sfx: "impact", vol: 0.5 },      // 100B slams
  { t: A.billions + 0.24, sfx: "pop_small", vol: 0.28 },  // salmon square
  { t: A.understands - 0.32, sfx: "whoosh_fast", vol: 0.46 },
  { t: A.trends - 0.02, sfx: "pop", vol: 0.3 },           // annotations
  { t: A.weekly - 0.02, sfx: "pop", vol: 0.3 },
  { t: A.seasonal - 0.02, sfx: "pop", vol: 0.32 },
  { t: A.use - 0.34, sfx: "whoosh_fast", vol: 0.46 },     // grid builds out
  { t: A.use + 0.02, sfx: "pop_small", vol: 0.2 },   // sales card
  { t: A.inventory + 0.03, sfx: "pop", vol: 0.26 },   // inventory card
  { t: A.traffic + 0.03, sfx: "pop", vol: 0.26 },     // traffic card
  { t: A.elec + 0.03, sfx: "pop", vol: 0.28 },        // electricity card
  { t: A.where - 0.34, sfx: "whoosh_soft", vol: 0.4 },    // SQL card rises
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.where + 0.55 + i * 0.055, sfx: "type_tick", vol: 0.14, len: 0.2 })),
  { t: A.bigquery + 0.14, sfx: "pop", vol: 0.32 },        // Sheets card lands
  { t: A.bigquery + 0.34, sfx: "click", vol: 0.5 },       // Run pressed
  { t: A.bigquery + 0.46, sfx: "ding", vol: 0.3 },        // Query complete
  { t: A.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 },     // salmon wipe
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.cta + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })),
  { t: A.slam - 0.02, sfx: "impact", vol: 0.3 },          // slam kept low: the keyword stays audible
  { t: A.send + 0.1, sfx: "ding", vol: 0.32 },            // link sent
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** Re-cut later: an existing house bed with its beat return on FUTURE. */
export const BED = { file: "timesfm/music/bed.wav", vol: 0.38 };
export const VOICE = "timesfm/voiceover.mp3";
export const LINK = "google-research/timesfm";
export const KEYWORD = "FUTURE";
