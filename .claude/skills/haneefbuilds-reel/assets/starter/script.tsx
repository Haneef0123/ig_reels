import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

/**
 * __ID__ — the one file tied to the script. Every picture and sound event is keyed to a word index (0-based, script
 * order). After aligning a real take, list the indices here as a comment (see reels/content_skills/script.tsx), then
 * name the anchors you use in A.
 *
 * Until the voice exists, words.json holds placeholder timing (0.3 s/word) made by new-reel.sh, so the reel already
 * renders for layout checks.
 */
export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[]);

export const KEYWORD = "__KEYWORD__";
const norm = (s: string) => s.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
const K = Math.max(0, WORDS.findIndex((w) => norm(w.w) === KEYWORD));
const SEND = WORDS.findIndex((w, i) => i > K && /^send$/i.test(w.w));

/** Scene anchors (seconds). Add one per beat: hook, name, proof, ... */
export const A = {
  cta: ws(Math.max(0, K - 1)), // "Comment"
  slam: ws(K), // the keyword
  send: SEND > 0 ? ws(SEND) : ws(K) + 0.9,
  end: DURATION,
};

/** Headline blocks: first word index of each on-screen phrase. Default = one per script line; split long lines. */
export const HB: number[] = WORDS.map((w, i) => (i === 0 || w.phrase !== WORDS[i - 1].phrase ? i : -1)).filter((i) => i >= 0);
/** Salmon chip / selection box on the load-bearing words. */
export const MARKS: Mark[] = [{ a: K, b: K, k: "chip" }];
/** Extra ink (emphasis) words outside the marks. */
export const KEY = new Set<number>([]);

/** How far the frame is full-salmon / full-dark at t. Give the reel ONE salmon beat and ONE dark beat. */
export const salmonW = (t: number) => 0 * t;
export const darkW = (t: number) => 0 * t;

/** [time, mono tag, status pill, pill dot green?] — switch with each beat. Green only for done/success states. */
export const CHROME: ChromeRow[] = [
  [0, "THE TOPIC", "live", false],
  [A.cta - 0.05, "COMMENT", "link ready", true],
];

/** Sound design: every cue on a picture event (levels: whoosh .4-.55, UI .25-.35, click .5-.6, pops .2-.45). */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.28 },
  { t: A.cta - 0.46, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe into the end card
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the slam, never on it
  ...Array.from({ length: 6 }, (_, i) => ({ t: A.slam - 0.26 + i * 0.04, sfx: "type_tick", vol: 0.2, len: 0.2 })), // keyword typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // kept low: the spoken keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent
  { t: we(WORDS.length - 1) + 0.06, sfx: "sting", vol: 0.4 },
];

/** Set after the voice step (public/__ID__/voiceover.mp3) and the music step (public/__ID__/music/bed.wav). */
export const VOICE: string | undefined = undefined;
export const BED: { file: string; vol: number } | undefined = undefined;
export const LINK = "github.com/owner/repo";
