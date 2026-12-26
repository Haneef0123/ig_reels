/**
 * One rocket, ten art styles — shared geometry and palettes.
 *
 * Everything is drawn in a 600 × 760 art box. The rocket lives at the centre (300, 430) with its own local coords:
 * x −104…104, y −200…206 (nose up, flame down). Styles receive `p` (0→1 reveal progress for draw-on animations) and
 * `t` (absolute seconds, for idle loops: flame wobble, glow flicker, grid drift). Pure functions only — no randomness,
 * no timers: Remotion renders the same frame 16 times for motion blur.
 */

export type StyleId =
  | "blueprint"
  | "paper"
  | "neon"
  | "isometric"
  | "watercolor"
  | "ascii"
  | "stained"
  | "glass"
  | "notebook"
  | "sticker";

export type StyleArtProps = { p: number; t: number };

/** Display name + spoken order (the script names them in this order). */
export const STYLES: { id: StyleId; name: string; short: string }[] = [
  { id: "blueprint", name: "Blueprint", short: "BLUEPRINT" },
  { id: "paper", name: "Paper cut-out", short: "PAPER CUT-OUT" },
  { id: "neon", name: "Neon", short: "NEON" },
  { id: "isometric", name: "Isometric", short: "ISOMETRIC" },
  { id: "watercolor", name: "Watercolour", short: "WATERCOLOUR" },
  { id: "ascii", name: "ASCII code", short: "ASCII" },
  { id: "stained", name: "Stained glass", short: "STAINED GLASS" },
  { id: "glass", name: "Glass", short: "GLASS" },
  { id: "notebook", name: "Notebook doodle", short: "NOTEBOOK" },
  { id: "sticker", name: "Sticker", short: "STICKER" },
];

/** Per-style palettes. These are the one place colour is allowed outside paper/ink/salmon: the art window only. */
export const PAL = {
  blueprint: { bg: "#0F3A69", bg2: "#0A2A4E", line: "#BFD8F2", dim: "#6E9FD4", hot: "#F4A884" },
  paper: { bg: "#F6E7D5", bg2: "#EFD6BD", a: "#F2C9A8", b: "#E79A6B", c: "#D2603A", d: "#8FB7A8", sun: "#F2B84B" },
  neon: { bg: "#120A22", bg2: "#1B0B33", pink: "#FF4FD8", cyan: "#38E8FF", purple: "#8B5CFF", hot: "#FFC26B" },
  isometric: { bg: "#EEE7F8", a: "#A8E0C8", b: "#FF9E7A", c: "#7BB0FF", d: "#FFD98A", shadow: "#C7B3E2" },
  watercolor: { bg: "#FBF5EC", a: "#E9B3A0", b: "#A9C6D8", c: "#C6D6A6", d: "#E7C98F", ink: "#6B5A50" },
  ascii: { bg: "#050A07", green: "#4AF08C", mid: "#2E9E62", dim: "#1C5C3B", amber: "#F4A884" },
  stained: { bg: "#14121F", lead: "#0E0C16", p1: "#3C6FD1", p2: "#7B4BC9", p3: "#E0567A", p4: "#F2A93B", p5: "#2FAE8F" },
  glass: { bg1: "#BFD8F2", bg2: "#E7D5F0", bg3: "#F7C9B4", edge: "#FFFFFF", tint: "rgba(255,255,255,0.34)" },
  notebook: { paper: "#FDFBF3", rule: "#CFE3F2", margin: "#F3B7B7", pen: "#2F4C8C", pen2: "#5B77B5", smudge: "#C3CFE4" },
  sticker: { bg: "#79E1EF", bg2: "#5FD0E4", body: "#FF6B5A", fin: "#F2C33C", win: "#BFEFFF", shadow: "rgba(16,74,92,.30)" },
} as const;

/** Rocket silhouette in local coords (origin = rocket centre, nose up). */
export const R = {
  /** Full outer silhouette: nose cone, straight body, rounded tail. */
  body: "M0,-200 C27,-200 50,-153 50,-96 L50,94 Q50,120 26,120 L-26,120 Q-50,120 -50,94 L-50,-96 C-50,-153 -27,-200 0,-200 Z",
  /** Nose cone only (from the shoulder up). */
  nose: "M-50,-96 C-50,-153 -27,-200 0,-200 C27,-200 50,-153 50,-96 Z",
  /** Lower body / tank (from the shoulder down). */
  tank: "M-50,-96 L50,-96 L50,94 Q50,120 26,120 L-26,120 Q-50,120 -50,94 Z",
  finL: "M-50,30 L-106,140 L-106,170 L-50,128 Z",
  finR: "M50,30 L106,140 L106,170 L50,128 Z",
  nozzle: "M-34,120 L34,120 L29,152 L-29,152 Z",
  /** Flame, drawn below the nozzle. */
  flame: "M-24,152 C-24,198 24,198 24,152 C17,174 9,188 0,208 C-9,188 -17,174 -24,152 Z",
  /** Flame inner core. */
  flameIn: "M-12,154 C-12,180 12,180 12,154 C9,168 5,176 0,190 C-5,176 -9,168 -12,154 Z",
  window: { cx: 0, cy: -78, r: 30 },
  windowIn: { cx: 0, cy: -78, r: 21 },
  /** Horizontal band across the body. */
  band: "M-50,34 L50,34 L50,52 L-50,52 Z",
  /** A star / sparkle used by several styles. */
  star: "M0,-16 L4.2,-5.2 L16,0 L4.2,5.2 L0,16 L-4.2,5.2 L-16,0 L-4.2,-5.2 Z",
} as const;

/** Art-box constants: 600 × 760, rocket origin at (300, 430). */
export const ART = { w: 600, h: 760, cx: 300, cy: 430 } as const;
