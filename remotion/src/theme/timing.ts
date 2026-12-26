import { FPS } from "./lib";

/** One aligned word from words.json (scripts/align_words.py). `phrase` = script line index. */
export type Word = { w: string; start: number; end: number; phrase: number };

/**
 * Word-keyed timing for one reel. Every picture and sound event uses ws(i) / we(i) (i = 0-based word index in script
 * order), so a new voice take re-times the whole film with no scene edits.
 */
export const makeTiming = (words: Word[], hold = 1.7) => {
  const ws = (i: number) => words[i].start;
  const we = (i: number) => words[i].end;
  const DURATION = words[words.length - 1].end + hold;
  return { WORDS: words, ws, we, DURATION, FRAMES: Math.ceil(DURATION * FPS) };
};
