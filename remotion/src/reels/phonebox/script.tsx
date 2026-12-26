import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

/**
 * phonebox — "Turn an old Android phone into a desk panel" (script verbatim from the owner's reference reel).
 * 77 words, 12 sentences. Every picture and sound event is keyed to a word index below.
 *
 *   0 Don't 1 throw 2 away 3 your 4 old 5 Android 6 phone.
 *   7 Turn 8 it 9 into 10 a 11 desk 12 panel 13 for 14 your 15 computer.
 *   16 It's 17 called 18 Phone 19 Box.
 *   20 Free, 21 and 22 open 23 source.
 *   24 It 25 shows 26 your 27 CPU, 28 your 29 music, 30 your 31 weather, 32 and 33 your 34 Claude 35 Code 36 sessions.
 *   37 When 38 Claude 39 needs 40 you, 41 the 42 phone 43 buzzes.
 *   44 It 45 even 46 tracks 47 your 48 Claude 49 limits, 50 with 51 a 52 burn 53 rate 54 forecast.
 *   55 Dozens 56 of 57 widgets.
 *   58 USB 59 or 60 Wi-Fi.
 *   61 No 62 cloud.
 *   63 Works 64 on 65 Windows, 66 Mac, 67 and 68 Linux.
 *   69 Comment 70 PHONE, 71 and 72 I'll 73 send 74 you 75 the 76 link.
 *
 * Three picture versions share this timing and this voice take: A "desk" (product demo), B "big type"
 * (editorial), C "blueprint" (annotated technical drawing).
 */

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[], 1.7);

/** Beat anchors (seconds) — one per scene, all from the voice. */
export const A = {
  hook: ws(0), //        "Don't"
  desk: ws(7), //        "Turn"
  name: ws(16), //       "It's"  → the one full-salmon beat
  free: ws(20), //       "Free,"
  show: ws(24), //       "It shows"
  cpu: ws(27), //        "CPU"
  music: ws(29), //      "music"
  weather: ws(31), //    "weather"
  sessions: ws(33), //   "your Claude Code"
  buzz: ws(37), //       "When"  → the one dark beat
  quota: ws(44), //      "It even"
  widgets: ws(55), //    "Dozens"
  usb: ws(58), //        "USB"
  cloud: ws(61), //      "No cloud"
  os: ws(63), //         "Works"
  cta: ws(69), //        "Comment"
  slam: ws(70), //       "PHONE"
  send: ws(73), //       "send"
  last: we(76),
  end: DURATION,
};

/** Scene boundaries — B[i] is scene i's start, B[8] is the CTA. */
export const B = [A.hook, A.desk, A.name, A.show, A.buzz, A.quota, A.widgets, A.os, A.cta, A.end];

/** Headline blocks: first word index of each on-screen phrase (≤ 2 lines, ≤ ~45 chars). */
export const HB = [0, 7, 16, 20, 24, 28, 30, 32, 37, 41, 44, 50, 55, 58, 61, 63, 69, 71];

/** Marks: the product name gets a salmon chip; the spoken keyword gets the selection box. */
export const MARKS: Mark[] = [
  { a: 18, b: 19, k: "chip" },
  { a: 70, b: 70, k: "box" },
];

/** Ink (emphasis) words outside the marks. */
export const KEY = new Set<number>([
  4, 5, // old Android
  11, 12, // desk panel
  18, 19, // PhoneBox (mark)
  23, // open source
  27, // CPU (chip)
  29, // music
  31, // weather
  34, 35, 36, // Claude Code sessions
  38, // Claude
  43, // buzzes
  48, 49, // Claude limits
  52, 53, 54, // burn rate forecast
  57, // widgets
  60, // Wi-Fi
  62, // cloud
  65, 66, 68, // Windows, Mac, Linux
  70, // PHONE (mark)
  73, // send
]);

/** Words as shown: "Phone Box" is one word on screen, trailing full stops are dropped. */
export const WORDS_D: Word[] = WORDS.map((w, i) => ({
  ...w,
  w: i === 18 ? "PhoneBox" : i === 19 ? "" : w.w.replace(/\.$/, ""),
}));

/** The one full-salmon beat is the product name; the one dark beat is the buzz. */
export const salmonW = (t: number) => ramp01(t, A.name - 0.3, A.name + 0.02) * (1 - ramp01(t, A.show - 0.3, A.show + 0.02));
export const darkW = (t: number) => ramp01(t, A.buzz - 0.3, A.buzz + 0.02) * (1 - ramp01(t, A.quota - 0.32, A.quota - 0.06));
function ramp01(t: number, a: number, b: number) {
  return Math.min(1, Math.max(0, (t - a) / (b - a)));
}

/* ---------------------------------------------------------------- chrome, per version */

/** A · DESK — shipped-product voice: what it is, what it shows, what it needs. */
export const CHROME_A: ChromeRow[] = [
  [0, "OLD PHONE · NEW JOB", "a spare Android", false],
  [A.desk - 0.02, "DESK PANEL · 1 OF 1", "docked", true],
  [A.name - 0.02, "THE APP", "free · MIT", true],
  [A.show - 0.02, "LIVE WIDGETS", "running", true],
  [A.buzz - 0.02, "CLAUDE CODE", "needs you", false],
  [A.quota - 0.02, "AI QUOTAS", "tracking", true],
  [A.widgets - 0.02, "PRIVATE BY DEFAULT", "local", true],
  [A.os - 0.02, "ANY DESK", "3 platforms", true],
  [A.cta - 0.02, "COMMENT", "link ready", true],
];

/** B · BIG TYPE — the print-poster voice. */
export const CHROME_B: ChromeRow[] = [
  [0, "THE HOOK", "one spare phone", false],
  [A.desk - 0.02, "THE JOB", "second life", true],
  [A.name - 0.02, "THE NAME", "free · MIT", true],
  [A.show - 0.02, "THE WIDGETS", "four of dozens", true],
  [A.buzz - 0.02, "THE BUZZ", "needs you", false],
  [A.quota - 0.02, "THE LIMITS", "forecast", true],
  [A.widgets - 0.02, "THE PROMISE", "local", true],
  [A.os - 0.02, "THE PLATFORMS", "3 OSes", true],
  [A.cta - 0.02, "COMMENT", "link ready", true],
];

/** C · BLUEPRINT — the spec-sheet voice. */
export const CHROME_C: ChromeRow[] = [
  [0, "SHEET 01 · SALVAGE", "battery 12%", false],
  [A.desk - 0.02, "SHEET 02 · ASSEMBLY", "usb-c", true],
  [A.name - 0.02, "SHEET 03 · PRODUCT", "free · MIT", true],
  [A.show - 0.02, "SHEET 04 · PARTS LIST", "4 of dozens", true],
  [A.buzz - 0.02, "SHEET 05 · SIGNAL", "waiting", false],
  [A.quota - 0.02, "SHEET 06 · GAUGES", "live", true],
  [A.widgets - 0.02, "SHEET 07 · DATA PATH", "local", true],
  [A.os - 0.02, "SHEET 08 · MATRIX", "3 / 3", true],
  [A.cta - 0.02, "SHEET 09 · LINK", "ready", true],
];

/* ---------------------------------------------------------------- sound, per version */

const popRows = (at: number, n: number, step = 0.05, vol = 0.2): Cue[] =>
  Array.from({ length: n }, (_, i) => ({ t: at + i * step, sfx: "pop_small", vol }));

const tail = (): Cue[] => [
  { t: A.slam - 1.32, sfx: "riser", vol: 0.2, len: 1.3 },
  ...Array.from({ length: 5 }, (_, i) => ({ t: A.slam - 0.26 + i * 0.036, sfx: "type_tick", vol: 0.2, len: 0.2 })),
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 },
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 },
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** A · DESK — a whirr into the dock, tiles popping, a buzz, gauges, then the CTA. */
export const cuesA = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.24 },
  { t: 0.34, sfx: "pop", vol: 0.26 }, // the phone lands on the desk
  { t: A.desk - 0.3, sfx: "whoosh_fast", vol: 0.42 }, // into the dock
  { t: A.desk + 0.28, sfx: "click", vol: 0.46 }, // plugged in
  { t: A.name - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // push into the name
  { t: A.name + 0.02, sfx: "impact", vol: 0.34 },
  { t: A.free + 0.06, sfx: "pop", vol: 0.28 },
  { t: A.show - 0.3, sfx: "whoosh_fast", vol: 0.42 }, // name collapses into the grid
  ...popRows(A.show + 0.16, 4, 0.09, 0.2), // widgets arrive
  { t: A.cpu - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.music - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.weather - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.sessions - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.buzz - 0.3, sfx: "whoosh_soft", vol: 0.34 },
  { t: A.buzz + 0.18, sfx: "impact", vol: 0.32 }, // lights out
  { t: A.buzz + 0.42, sfx: "whoosh_soft", vol: 0.2 }, // the buzz
  { t: A.quota - 0.3, sfx: "whoosh_fast", vol: 0.42 },
  { t: A.quota + 0.1, sfx: "type_tick", vol: 0.16, len: 0.2 },
  { t: A.quota + 0.3, sfx: "pop", vol: 0.3 }, // rings land
  { t: A.widgets - 0.3, sfx: "whoosh_soft", vol: 0.36 },
  { t: A.widgets + 0.1, sfx: "swipe", vol: 0.3 },
  { t: A.usb - 0.02, sfx: "pop", vol: 0.26 },
  { t: A.cloud - 0.02, sfx: "pop", vol: 0.26 },
  { t: A.os - 0.3, sfx: "whoosh_fast", vol: 0.42 },
  ...popRows(A.os + 0.14, 3, 0.07, 0.22),
  { t: A.cta - 0.34, sfx: "whoosh_fast", vol: 0.46 },
  ...tail(),
];

/** B · BIG TYPE — type slams instead of card slides. */
export const cuesB = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.24 },
  { t: 0.3, sfx: "impact", vol: 0.3 }, // OLD ANDROID slams
  { t: A.desk - 0.3, sfx: "whoosh_fast", vol: 0.44 },
  { t: A.desk + 0.06, sfx: "impact", vol: 0.3 },
  { t: A.name - 0.3, sfx: "whoosh_fast", vol: 0.46 },
  { t: A.name + 0.02, sfx: "impact", vol: 0.34 },
  { t: A.free + 0.06, sfx: "pop", vol: 0.28 },
  { t: A.show - 0.3, sfx: "swipe", vol: 0.34 },
  ...popRows(A.show + 0.1, 4, 0.09, 0.2),
  { t: A.cpu - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.music - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.weather - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.sessions - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.buzz - 0.3, sfx: "whoosh_fast", vol: 0.4 },
  { t: A.buzz + 0.16, sfx: "impact", vol: 0.34 },
  { t: A.quota - 0.3, sfx: "whoosh_fast", vol: 0.42 },
  { t: A.quota + 0.1, sfx: "type_tick", vol: 0.16, len: 0.2 },
  { t: A.quota + 0.3, sfx: "pop", vol: 0.3 },
  { t: A.widgets - 0.3, sfx: "whoosh_soft", vol: 0.36 },
  { t: A.usb - 0.02, sfx: "pop", vol: 0.26 },
  { t: A.cloud - 0.02, sfx: "pop", vol: 0.26 },
  { t: A.os - 0.3, sfx: "whoosh_fast", vol: 0.42 },
  ...popRows(A.os + 0.14, 3, 0.07, 0.22),
  { t: A.cta - 0.34, sfx: "whoosh_fast", vol: 0.46 },
  ...tail(),
];

/** C · BLUEPRINT — pencil-draw swipes on every line that draws. */
export const cuesC = (): Cue[] => [
  { t: 0.02, sfx: "swipe", vol: 0.3 },
  { t: 0.3, sfx: "pop_small", vol: 0.22 },
  { t: A.desk - 0.3, sfx: "whoosh_fast", vol: 0.42 },
  { t: A.desk + 0.1, sfx: "swipe", vol: 0.34 }, // connectors draw
  { t: A.name - 0.3, sfx: "whoosh_fast", vol: 0.46 },
  { t: A.name + 0.02, sfx: "impact", vol: 0.34 },
  { t: A.free + 0.06, sfx: "pop", vol: 0.28 },
  { t: A.show - 0.3, sfx: "whoosh_fast", vol: 0.42 },
  ...popRows(A.show + 0.1, 4, 0.1, 0.2),
  { t: A.cpu - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.music - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.weather - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.sessions - 0.02, sfx: "pop_small", vol: 0.24 },
  { t: A.buzz - 0.3, sfx: "whoosh_soft", vol: 0.36 },
  { t: A.buzz + 0.18, sfx: "impact", vol: 0.32 },
  { t: A.quota - 0.3, sfx: "whoosh_fast", vol: 0.42 },
  { t: A.quota + 0.1, sfx: "swipe", vol: 0.3 }, // needles sweep
  { t: A.quota + 0.34, sfx: "pop", vol: 0.3 },
  { t: A.widgets - 0.3, sfx: "whoosh_soft", vol: 0.36 },
  { t: A.usb - 0.02, sfx: "pop", vol: 0.26 },
  { t: A.cloud - 0.02, sfx: "pop", vol: 0.26 },
  { t: A.os - 0.3, sfx: "whoosh_fast", vol: 0.42 },
  ...popRows(A.os + 0.14, 3, 0.07, 0.22),
  { t: A.cta - 0.34, sfx: "whoosh_fast", vol: 0.46 },
  ...tail(),
];

/** One bed per version (different tracks), each cut so a beat return lands on the spoken "PHONE". */
export const BED_A = { file: "phonebox/music/bed_a.wav", vol: 0.38 };
export const BED_B = { file: "phonebox/music/bed_b.wav", vol: 0.46 };
export const BED_C = { file: "phonebox/music/bed_c.wav", vol: 0.40 };

export const VOICE = "phonebox/voiceover.mp3";
export const LINK = "free · MIT";
