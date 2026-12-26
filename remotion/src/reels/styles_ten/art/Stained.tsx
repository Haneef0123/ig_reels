import React from "react";
import { ART, PAL, R, type StyleArtProps } from "./rocket";

/**
 * 07 · Stained glass — a hand-cut tessellation of triangles across the whole frame. The rocket is not drawn: it is
 * simply the only place where the glass turns warm (amber / rose) against the cool blue-violet-teal field, so the
 * silhouette emerges from colour temperature alone, ringed by a light rim and heavy lead.
 * Motion: panes light up in a wave out from the rocket centre with `p`, the backlight blooms, and a candle glint
 * drifts across the window with `t`.
 */

const S = PAL.stained;
const COLS = 27;
const ROWS = 34;
const JX = 3.4;
const JY = 3.4;

const rnd = (i: number) => {
  const v = Math.sin(i * 12.9898) * 43758.5453;
  return v - Math.floor(v);
};
const cl = (v: number) => Math.max(0, Math.min(1, v));

/* ── silhouette (same object, sampled as closed runs of points so the glass can be cut from it) ─────────────── */

const inPoly = (pts: number[][], x: number, y: number) => {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const FIN_L = [
  [-50, 26],
  [-106, 140],
  [-106, 170],
  [-50, 128],
];
const FIN_R = [
  [50, 26],
  [106, 140],
  [106, 170],
  [50, 128],
];
const FLAME = [
  [-24, 152],
  [-19, 176],
  [-9, 194],
  [0, 208],
  [9, 194],
  [19, 176],
  [24, 152],
  [14, 162],
  [0, 176],
  [-14, 162],
];
const NOZZLE = [
  [-34, 120],
  [34, 120],
  [29, 152],
  [-29, 152],
];

/** Is this point on the rocket (body, fins, nozzle, flame)? */
const onRocket = (x: number, y: number) => {
  const inHull =
    y <= -96
      ? (x * x) / 2500 + ((y + 96) * (y + 96)) / 10816 <= 1
      : y <= 94
        ? Math.abs(x) <= 50
        : y <= 120
          ? Math.abs(x) <= 24 || (Math.abs(x) - 24) * (Math.abs(x) - 24) + (y - 94) * (y - 94) <= 676
          : false;
  return inHull || inPoly(FIN_L, x, y) || inPoly(FIN_R, x, y) || inPoly(NOZZLE, x, y) || inPoly(FLAME, x, y);
};

/* ── the cut: a jittered lattice, each quad split on a diagonal ─────────────────────────────────────────────── */

type Tri = { d: string; cx: number; cy: number; warm: boolean; tone: number; dist: number; color: string };

const pts: [number, number][][] = [];
for (let r = 0; r <= ROWS; r++) {
  const row: [number, number][] = [];
  for (let c = 0; c <= COLS; c++) {
    const edgeX = c === 0 || c === COLS;
    const edgeY = r === 0 || r === ROWS;
    const x = (c / COLS) * ART.w + (edgeX ? 0 : (rnd(r * 13.1 + c * 7.7) - 0.5) * 2 * JX);
    const y = (r / ROWS) * ART.h + (edgeY ? 0 : (rnd(r * 5.3 + c * 17.9) - 0.5) * 2 * JY);
    row.push([x, y]);
  }
  pts.push(row);
}

const warms = [S.p4, S.p3];
const cools = [S.p1, S.p2, S.p5];

const TRIS: Tri[] = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    const A = pts[r][c];
    const B = pts[r][c + 1];
    const C = pts[r + 1][c + 1];
    const D = pts[r + 1][c];
    const alt = (r + c) % 2 === 0;
    const first = alt ? [A, B, C] : [A, B, D];
    const second = alt ? [A, C, D] : [B, C, D];
    // every so often two triangles stay one big pane, so the lattice is not a machine mesh
    const merged = rnd(r * 21.1 + c * 6.3) < 0.17;
    const pieces = merged ? [[A, B, C, D]] : [first, second];
    pieces.forEach((tri, k) => {
      const cx = tri.reduce((s, q) => s + q[0], 0) / tri.length;
      const cy = tri.reduce((s, q) => s + q[1], 0) / tri.length;
      const warm = onRocket(cx - ART.cx, cy - ART.cy);
      const h = rnd(r * 31.7 + c * 11.3 + k * 5.9);
      const pick = warm ? (h < 0.62 ? warms[0] : warms[1]) : h < 0.42 ? cools[0] : h < 0.74 ? cools[1] : cools[2];
      const tone = 0.5 + 0.5 * rnd(r * 3.3 + c * 19.1 + k * 7.7);
      const dist = Math.sqrt((cx - ART.cx) ** 2 + (cy - ART.cy) ** 2);
      TRIS.push({
        d: `${tri.map((q, j) => `${j === 0 ? "M" : "L"}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" ")} Z`,
        cx,
        cy,
        warm,
        tone,
        dist,
        color: pick,
      });
    });
  }
}

export const Stained: React.FC<StyleArtProps> = ({ p, t }) => {
  const bloom = cl((p - 0.05) / 0.7);
  const candle = 0.5 + 0.5 * Math.sin(t * 0.9);

  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="sg-back" cx="50%" cy="55%" r="46%">
          <stop offset="0%" stopColor={S.p4} stopOpacity="0.5" />
          <stop offset="46%" stopColor={S.p3} stopOpacity="0.24" />
          <stop offset="100%" stopColor={S.bg} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sg-candle" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.26" />
          <stop offset="48%" stopColor={S.p4} stopOpacity="0.16" />
          <stop offset="100%" stopColor={S.p3} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sg-vignette" cx="50%" cy="50%" r="66%">
          <stop offset="50%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.46" />
        </radialGradient>
        <radialGradient id="sg-rim" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={S.p4} stopOpacity="0.16" />
          <stop offset="100%" stopColor={S.p4} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={ART.w} height={ART.h} fill={S.bg} />

      {/* backlight behind the figure */}
      <ellipse cx={ART.cx} cy={ART.cy - 40} rx="230" ry="290" fill="url(#sg-back)" opacity={0.4 + 0.6 * bloom} />

      {/* panes: colour is the drawing */}
      <g>
        {TRIS.map((tri, i) => {
          const local = cl((p - (tri.dist / 430) * 0.52) / 0.34);
          const fall = 1.04 - 0.34 * cl(tri.dist / 470);
          const base = (tri.warm ? 0.88 + tri.tone * 0.12 : 0.72 + tri.tone * 0.28) * (tri.warm ? 1 : fall);
          const lit = 0.42 + 0.58 * local;
          return (
            <g key={i} opacity={cl(base * lit)}>
              <path d={tri.d} fill={tri.color} />
              {/* glass: a darker body and a pale sheen on one edge */}
              <path d={tri.d} fill="#000000" opacity={0.13 - 0.1 * tri.tone} />
              <path d={tri.d} fill="#FFFFFF" opacity={tri.warm ? 0.12 * tri.tone : 0.06 * tri.tone} />
            </g>
          );
        })}
      </g>

      {/* light coming through from behind the figure */}
      <ellipse cx={ART.cx} cy={ART.cy - 50} rx="210" ry="270" fill="url(#sg-back)" opacity={0.32 * bloom} />

      {/* a warm halo where the figure sits, and a lit rim where its glass meets the lead */}
      <ellipse cx={ART.cx} cy={ART.cy - 20} rx="180" ry="240" fill="url(#sg-rim)" opacity={0.9 * bloom} />

      {/* lead: every cut gets a thick dark line, joints rounded like solder */}
      <g stroke={S.lead} strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round" fill="none">
        {TRIS.map((tri, i) => (
          <path key={i} d={tri.d} />
        ))}
      </g>

      {/* the figure's own pieces: cut shapes, not tessellation — how a window gives a subject its features */}
      <g transform={`translate(${ART.cx} ${ART.cy})`}>
        {/* light bleeding where the figure's glass meets the lead */}
        <g fill="none" stroke="#FFF1DA" strokeWidth="8" strokeLinejoin="round" opacity={0.22 * bloom}>
          <path d={R.body} />
          <path d={R.finL} />
          <path d={R.finR} />
          <path d={R.nozzle} />
          <path d={R.flame} />
        </g>

        {/* band across the tank */}
        <path d={R.band} fill={S.p3} opacity="0.9" />
        <path d={R.band} fill="#000" opacity="0.14" />

        {/* nozzle block: a dark mouth under the tank */}
        <path d={R.nozzle} fill={S.p2} />
        <path d={R.nozzle} fill={S.bg} opacity="0.72" />
        <path d={R.nozzle} fill={S.p4} opacity="0.12" />

        {/* flame: the one truly hot piece of the window, with light around it */}
        <ellipse cx="0" cy="184" rx="42" ry="46" fill={S.p4} opacity={0.18 * (0.6 + 0.4 * bloom)} />
        <path d={R.flame} fill={S.p4} />
        <path d={R.flame} fill="#FFFFFF" opacity="0.16" />
        <path d={R.flameIn} fill={S.p3} />
        <path d="M-6 156 C-6 169 6 169 6 156 C4 164 2 170 0 175 C-2 170 -4 164 -6 156 Z" fill="#FFF3DC" opacity="0.6" />

        {/* porthole: dark glass, thick ring, one glint */}
        <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill={S.p1} />
        <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill="#070A1A" opacity="0.44" />
        <path
          d={`M${R.window.cx - 15} ${R.window.cy - 12} A18 18 0 0 1 ${R.window.cx + 2} ${R.window.cy - 19}`}
          fill="none"
          stroke="#EAF4FF"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity={0.5}
        />

        {/* heavy lead on the figure and on every special piece */}
        <g stroke={S.lead} strokeWidth="3.6" strokeLinejoin="round" fill="none">
          <path d={R.body} />
          <path d={R.finL} />
          <path d={R.finR} />
          <path d={R.nozzle} />
          <path d={R.flame} />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.windowIn.r} strokeWidth="1.8" opacity="0.75" />
          <path d="M-50 34 L50 34 M-50 52 L50 52" strokeWidth="2.4" />
          <path d="M-12 121 L-10 151 M12 121 L10 151" strokeWidth="2.2" />
        </g>
      </g>

      {/* candle light drifting across the whole window */}
      <rect width={ART.w} height={ART.h} fill="url(#sg-candle)" opacity={0.34} transform={`translate(${(candle - 0.5) * 40} ${(candle - 0.5) * 26})`} />
      <rect width={ART.w} height={ART.h} fill="url(#sg-vignette)" />
      <rect width={ART.w} height={ART.h} fill="none" stroke={S.lead} strokeWidth="16" />
    </svg>
  );
};
