import { loadFont } from "@remotion/fonts";
import type React from "react";
import { staticFile } from "remotion";

/**
 * haneefbuilds theme: fonts, colour tokens, easing. Pure functions of t — no timers, no randomness.
 * Tokens come from the haneefbuilds house reels (paper grid, one salmon accent, ink, white cards).
 */

export const FPS = 30;
export const W = 1080;
export const H = 1920;

export const DISPLAY = "Plus Jakarta Sans";
export const MONO = "Geist Mono";
export const HEADER = "Inter Tight";
await Promise.all([
  loadFont({ family: DISPLAY, url: staticFile("fonts/PlusJakartaSans.ttf"), weight: "200 800", format: "truetype" }),
  loadFont({ family: MONO, url: staticFile("fonts/GeistMonoVar.ttf"), weight: "100 900", format: "truetype" }),
  loadFont({ family: HEADER, url: staticFile("fonts/InterTight-400.ttf"), weight: "400", format: "truetype" }),
]);

export const C = {
  paper: "#E9E7E3",
  paper2: "#D9D6D0",
  grid: "rgba(20,20,22,.06)",
  ink: "#1A1A1E",
  sub: "#6E6B64",
  lead: "#8A8780",
  peach: "#F4A884", // THE accent: chips, fills, tiles, stickers
  peachLn: "#E0875F", // outlines, connector lines, cursor
  peachInk: "#C8693F", // icons, prompts
  peachD: "#97533C", // gradient end; text on full salmon
  peachLt: "#FCEFE8",
  card: "#FFFFFF",
  cardLine: "#E2DFDA",
  soft: "#F2F0EC",
  green: "#3FB950", // ✓ and done-dots ONLY
  greenT: "#1E7A36",
  greenBg: "#E8F5EA",
  dark: "#2C2724",
  darkD: "#1F1B19",
  cream: "#F5EFEA",
};
export const SHADOW = "0 34px 70px -24px rgba(70,58,46,.30), 0 10px 24px -8px rgba(70,58,46,.12)";
export const PGRAD = "linear-gradient(90deg,#F4A884,#E48F69 60%,#97533C)";
export const SALMON_BG = "radial-gradient(90% 60% at 50% 45%,#F7B896,#F4A884 45%,#E48F69 100%)";
export const SALMON_GRID: React.CSSProperties = {
  backgroundImage: "linear-gradient(rgba(120,50,20,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(120,50,20,.10) 1px,transparent 1px)",
  backgroundSize: "64px 64px",
};

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const eOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const eIn = (x: number) => x * x * x;
export const eInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** Overshoot ease for pops (easeOutBack). */
export const eBack = (x: number, s = 1.7) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
/** A pop starting at time `at`, lasting len seconds, with overshoot. */
export const pop = (t: number, at: number, len = 0.3) => eBack(ramp(t, at, at + len));
/** Mix two hex colours (k = 0 → a, 1 → b). */
export const mix = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], clamp(k)))).join(",")})`;
};
export const fill: React.CSSProperties = { position: "absolute", inset: 0 };
export const abs = (s: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...s });
