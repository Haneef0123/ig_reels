import type { ChromeRow, Cue, Mark } from "../../theme/kit";
import { ramp } from "../../theme/lib";
import { makeTiming, type Word } from "../../theme/timing";
import words from "./words.json";

export const { WORDS, ws, we, DURATION, FRAMES } = makeTiming(words as Word[], 2.4);

/**
 * claude_wifi × haneefbuilds — the reference reel's script verbatim (owner, 2026-11-23), house look, no mascot.
 * Word indices (0-based, script order); every picture and sound event is keyed to one of these.
 *
 *  0 Claude 1 can 2 now 3 fix 4 your 5 slow 6 Wi-Fi 7 and 8 make 9 it 10 10 11 times 12 faster 13 for 14 absolutely 15 free.
 * 16 Here's 17 how 18 it 19 works. 20 Open 21 the 22 Claude 23 desktop 24 app, 25 switch 26 to 27 code,
 * 28 and 29 say 30 connect 31 to 32 my 33 router 34 and 35 find 36 everything 37 slowing 38 my 39 Wi-Fi 40 down.
 * 41 Claude 42 finds 43 your 44 router 45 on 46 its 47 own. 48 All 49 you 50 have 51 to 52 do 53 is 54 type 55 your
 * 56 router's 57 admin 58 password. 59 Then 60 it 61 goes 62 full 63 detective.
 * 64 It 65 runs 66 a 67 speed 68 test, 69 catches 70 every 71 app 72 secretly 73 eating 74 your 75 internet,
 * 76 and 77 even 78 checks 79 if 80 your 81 neighbor's 82 Wi-Fi 83 is 84 crowding 85 the 86 same 87 channel 88 as 89 yours.
 * 90 Mine 91 found 92 23 93 fixes. 94 Then 95 it 96 asked 97 before 98 touching 99 anything.
 * 100 It 101 fixed 102 every 103 single 104 one, 105 ran 106 the 107 speed 108 test 109 again,
 * 110 and 111 boom, 112 my 113 Wi-Fi 114 speed 115 literally 116 doubled. 117 But 118 the 119 craziest 120 part?
 * 121 Show 122 me 123 every 124 device 125 on 126 my 127 Wi-Fi 128 and 129 flag 130 anything 131 I 132 don't 133 recognize.
 * 134 It 135 found 136 two 137 devices 138 that 139 weren't 140 mine. 141 Someone's 142 been 143 using 144 my 145 Wi-Fi 146 for 147 free.
 * 148 I 149 picked 150 the 151 ones 152 I 153 knew 154 and 155 Claude 156 blocked 157 the 158 rest.
 * 159 For 160 the 161 step-by-step 162 guide, 163 just 164 comment 165 Wi-Fi, 166 and 167 I'll 168 DM 169 it 170 to 171 you.
 */

export const KEYWORD = "WIFI";
/** The keyword is word 165; word 6 is also "Wi-Fi" (the first mention), so it cannot be found by name. */
export const K = 165;
const SEND = 168; // "DM"

/** Scene anchors (seconds) — one per beat, all from word indices. */
export const A = {
  hook: ws(0),
  ten: ws(10), // "10 times faster"
  free: ws(13),
  how: ws(16),
  app: ws(20),
  code: ws(25),
  say: ws(28),
  find: ws(34),
  router: ws(41),
  password: ws(48),
  type: ws(52),
  detective: ws(59),
  speed: ws(64),
  eat: ws(69),
  neighbor: ws(76),
  channel: ws(82),
  fixes: ws(90),
  ask: ws(94),
  fixed: ws(100),
  again: ws(105),
  boom: ws(110),
  doubled: ws(116),
  craziest: ws(117),
  devices: ws(121),
  flag: ws(128),
  two: ws(134),
  using: ws(141),
  mine: ws(148),
  blocked: ws(154),
  guide: ws(159),
  cta: ws(163),
  slam: ws(K),
  send: ws(SEND),
  last: we(171),
  end: DURATION,
};

/** Headline blocks: first word index of each on-screen phrase (≤ ~45 chars so the type stays big). */
export const HB = [0, 7, 13, 16, 20, 25, 28, 34, 37, 41, 48, 55, 59, 64, 69, 72, 76, 81, 84, 90, 94, 100, 105, 110, 117, 121, 123, 128, 134, 141, 148, 154, 159, 163, 166];

/** Marks: a salmon chip behind, or a thin salmon selection box around, a run of words. */
export const MARKS: Mark[] = [
  { a: 5, b: 6, k: "chip" }, // slow Wi-Fi
  { a: 10, b: 12, k: "box" }, // 10 times faster (box: a chip is invisible on the salmon beat)
  { a: 22, b: 24, k: "chip" }, // desktop app
  { a: 30, b: 33, k: "box" }, // connect to my router
  { a: 37, b: 39, k: "chip" }, // slowing my Wi-Fi
  { a: 45, b: 47, k: "box" }, // on its own
  { a: 57, b: 58, k: "chip" }, // admin password
  { a: 63, b: 63, k: "box" }, // detective
  { a: 67, b: 68, k: "chip" }, // speed test
  { a: 81, b: 82, k: "chip" }, // neighbor's Wi-Fi
  { a: 92, b: 92, k: "chip" }, // 23
  { a: 102, b: 104, k: "chip" }, // every single one
  { a: 116, b: 116, k: "box" }, // doubled
  { a: 123, b: 124, k: "chip" }, // every device
  { a: 132, b: 133, k: "box" }, // don't recognize
  { a: 136, b: 137, k: "chip" }, // two devices
  { a: 146, b: 147, k: "chip" }, // for free
  { a: 156, b: 156, k: "chip" }, // blocked

];

/** Ink (emphasis) words outside the marks; everything else is the grey lead-in. */
export const KEY = new Set<number>([0, 3, 8, 20, 25, 27, 35, 41, 44, 54, 59, 64, 71, 76, 90, 94, 100, 105, 110, 112, 117, 121, 127, 134, 135, 141, 148, 154, 159, 163, 164, 165, 168, 169, 170]);

/** Background theme weights: 0 = paper; one full-salmon poster beat (the 10× claim) and one dark beat (2× → the devices). */
export const salmonW = (t: number) => ramp(t, A.ten - 0.3, A.ten + 0.02) * (1 - ramp(t, A.how - 0.5, A.how - 0.14));
export const darkW = (t: number) => ramp(t, A.boom - 0.34, A.boom - 0.04) * (1 - ramp(t, A.devices - 0.62, A.devices - 0.26));

/** Scene chrome: [time, mono tag, status pill, pill dot is green?] switching with each beat. */
export const CHROME: ChromeRow[] = [
  [0, "THE HOOK", "9 Mbps · slow", false],
  [A.ten - 0.36, "THE CLAIM", "10× faster", false],
  [A.how - 0.24, "THE METHOD", "3 steps", false],
  [A.app - 0.24, "THE APP", "code on", false],
  [A.say - 0.24, "THE PROMPT", "typing", false],
  [A.router - 0.24, "THE ROUTER", "searching", false],
  [A.router + 0.34, "THE ROUTER", "found", true],
  [A.password - 0.24, "THE LOGIN", "you type it", false],
  [A.detective - 0.24, "THE AUDIT", "scanning", false],
  [A.speed - 0.24, "THE SPEED TEST", "running", false],
  [A.neighbor - 0.24, "THE CHANNEL", "crowded", false],
  [A.fixes - 0.24, "THE RESULT", "23 fixes", false],
  [A.ask - 0.24, "THE APPROVAL", "asks first", false],
  [A.fixed - 0.24, "THE FIX", "23/23", true],
  [A.boom - 0.24, "THE SPEED", "2× faster", true],
  [A.craziest - 0.24, "THE DEVICES", "6 online", false],
  [A.devices - 0.24, "THE QUESTION", "typing", false],
  [A.two - 0.24, "THE ODD ONES", "2 unknown", false],
  [A.using - 0.24, "THE PROBLEM", "not mine", false],
  [A.mine - 0.24, "THE BLOCK", "picking", false],
  [A.blocked + 0.06, "THE BLOCK", "2 blocked", true],
  [A.guide - 0.3, "COMMENT", "link ready", true],
  [A.send - 0.02, "COMMENT", "link sent", true],
];

/** Camera: [t, scale, dx, dy] — never settles; one key per beat. */
export const CAM = [
  [0, 1.05, 0, 14],
  [A.ten, 1.0, -6, 6],
  [A.free, 1.035, 8, -4],
  [A.how, 1.0, 0, 0],
  [A.app, 1.03, -8, 8],
  [A.say, 1.0, 6, 10],
  [A.find, 1.035, -4, -6],
  [A.router, 1.01, 0, 6],
  [A.password, 1.04, 8, 4],
  [A.detective, 1.0, -6, -4],
  [A.speed, 1.03, 4, 8],
  [A.channel, 1.045, -10, 0],
  [A.fixes, 1.0, 0, -8],
  [A.ask, 1.03, 6, 6],
  [A.fixed, 1.01, -4, 4],
  [A.boom, 1.05, 0, -6],
  [A.craziest, 1.02, 4, 4],
  [A.devices, 1.0, -6, 8],
  [A.two, 1.03, 6, -4],
  [A.using, 1.07, -4, 12],
  [A.mine, 1.02, 0, 4],
  [A.cta, 1.0, 0, 0],
  [A.end, 1.03, -4, -10],
] as [number, number, number, number][];

/** Sound design: every cue sits on a picture event; the picture sits on the same word. */
export const cues = (): Cue[] => [
  { t: 0.02, sfx: "whoosh_soft", vol: 0.3 }, // the gauge card rises
  { t: ws(3) - 0.02, sfx: "pop", vol: 0.28 }, // the needle drops to 9 Mbps
  { t: A.ten - 0.28, sfx: "whoosh_fast", vol: 0.46 }, // push into the 10× poster
  { t: A.ten - 0.02, sfx: "impact", vol: 0.34 }, // 10× slams on salmon
  { t: A.free - 0.02, sfx: "pop_small", vol: 0.26 }, // the $0 sticker
  { t: A.how - 0.32, sfx: "whoosh_fast", vol: 0.4 }, // poster collapses into the 3-step strip
  ...Array.from({ length: 3 }, (_, i) => ({ t: A.how + 0.08 + i * 0.09, sfx: "pop_small", vol: 0.22 })), // the 3 steps
  { t: A.code - 0.3, sfx: "whoosh_fast", vol: 0.42 }, // steps push into the desktop window
  { t: A.code, sfx: "click", vol: 0.4 }, // the Code tab is clicked
  { t: A.say - 0.02, sfx: "pop", vol: 0.3 }, // the prompt card lands
  ...Array.from({ length: 12 }, (_, i) => ({ t: A.say + 0.05 + i * 0.16, sfx: "type_tick", vol: 0.14, len: 0.18 })), // the prompt types
  { t: A.find - 0.34, sfx: "whoosh_fast", vol: 0.44 }, // prompt flies up, router rises
  { t: A.router - 0.02, sfx: "pop", vol: 0.34 }, // router lands
  { t: A.router + 0.2, sfx: "swipe", vol: 0.28 }, // the scan arc draws
  { t: A.router + 0.34, sfx: "ding", vol: 0.24 }, // 192.168.1.1 found
  { t: A.password - 0.3, sfx: "whoosh_soft", vol: 0.38 }, // login card slides in
  ...Array.from({ length: 10 }, (_, i) => ({ t: A.password + 0.55 + i * 0.07, sfx: "type_tick", vol: 0.12, len: 0.16 })), // password dots
  { t: A.password + 1.32, sfx: "click", vol: 0.4 }, // Connect (matches Password.tsx: PRESS = max(A.type+0.5, lastDot+0.14))
  { t: A.detective - 0.32, sfx: "whoosh_fast", vol: 0.4 }, // magnifier sweep enters
  { t: A.detective + 0.1, sfx: "swipe", vol: 0.3 }, // the sweep
  { t: A.speed - 0.32, sfx: "whoosh_fast", vol: 0.42 }, // into the speed test
  { t: A.speed + 0.12, sfx: "riser", vol: 0.16, len: 1.0 }, // dial builds
  ...Array.from({ length: 5 }, (_, i) => ({ t: A.eat + 0.04 + i * 0.14, sfx: "pop_small", vol: 0.2 })), // app rows
  { t: A.neighbor - 0.3, sfx: "whoosh_fast", vol: 0.44 }, // pan to the channel chart
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.neighbor + 0.1 + i * 0.08, sfx: "type_tick", vol: 0.14, len: 0.18 })), // neighbour bars
  { t: A.channel + 0.3, sfx: "pop", vol: 0.3 }, // switch-to-6 pill
  { t: A.fixes - 0.3, sfx: "whoosh_fast", vol: 0.42 }, // into the 23 ring
  { t: A.fixes + 0.08, sfx: "riser", vol: 0.14, len: 0.7 }, // counter builds
  { t: A.fixes + 0.7, sfx: "impact", vol: 0.3 }, // 23 lands
  { t: A.ask - 0.02, sfx: "pop", vol: 0.3 }, // approval dialog
  { t: A.ask + 0.5, sfx: "click", vol: 0.42 }, // Approve clicked
  { t: A.fixed - 0.02, sfx: "swipe", vol: 0.3 }, // rows tick
  { t: A.fixed + 0.5, sfx: "ding", vol: 0.28 }, // 23/23
  { t: A.again + 0.1, sfx: "riser", vol: 0.14, len: 0.8 }, // second speed test
  { t: A.boom - 0.34, sfx: "whoosh_fast", vol: 0.48 }, // push into the dark 2× beat
  { t: A.boom - 0.02, sfx: "impact", vol: 0.44 }, // 2× slams
  { t: A.doubled + 0.26, sfx: "pop", vol: 0.3 }, // the salmon full stop
  { t: A.craziest + 0.1, sfx: "whoosh_soft", vol: 0.3 }, // the device constellation
  { t: A.devices - 0.3, sfx: "whoosh_fast", vol: 0.42 }, // back to paper, prompt card
  ...Array.from({ length: 8 }, (_, i) => ({ t: A.flag + 0.02 + i * 0.15, sfx: "type_tick", vol: 0.13, len: 0.18 })), // second prompt
  { t: A.two - 0.02, sfx: "pop", vol: 0.32 }, // two rows flag
  { t: A.using + 0.02, sfx: "impact", vol: 0.34 }, // "using my Wi-Fi for free" stamp
  { t: A.mine + 0.02, sfx: "click", vol: 0.36 }, // the known ones are ticked
  { t: A.blocked - 0.02, sfx: "impact", vol: 0.36 }, // blocked row lands
  { t: A.blocked + 0.26, sfx: "ding", vol: 0.3 }, // 2 blocked
  { t: A.guide - 0.42, sfx: "whoosh_fast", vol: 0.48 }, // salmon wipe into the end card
  { t: A.slam - 1.3, sfx: "riser", vol: 0.2, len: 1.3 }, // builds TO the keyword slam
  ...Array.from({ length: 4 }, (_, i) => ({ t: A.slam - 0.26 + i * 0.05, sfx: "type_tick", vol: 0.2, len: 0.2 })), // WIFI typed
  { t: A.slam - 0.02, sfx: "impact", vol: 0.28 }, // kept low: the spoken keyword must stay audible
  { t: A.send - 0.02, sfx: "ding", vol: 0.34 }, // link sent
  { t: A.last + 0.06, sfx: "sting", vol: 0.4 },
];

/** Set after the voice step (public/claude_wifi/voiceover.mp3) and the music step (public/claude_wifi/music/bed.wav). */
export const VOICE: string | undefined = "claude_wifi/voiceover.mp3";
export const BED: { file: string; vol: number } | undefined = { file: "claude_wifi/music/bed.wav", vol: 0.42 };
export const LINK = "step-by-step guide";
