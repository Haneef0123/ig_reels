import React from "react";
import { ART, PAL, type StyleArtProps } from "./rocket";

/**
 * 06 · ASCII — the rocket as a real character grid (not a dotted outline).
 * Each cell tests its centre against the silhouette and takes a glyph from a density ramp by distance to the edge,
 * so the shape reads as a shaded drawing. Motion: cells resolve left→right on `p`, flame ripples on `t`.
 */

const CELL = 14;
const COLS = 43;
const ROWS = 54;
const LEFT = (ART.w - COLS * CELL) / 2;
const TOP = (ART.h - ROWS * CELL) / 2 + 14;
const ZOOM = 1.2; // the character rocket is drawn a touch larger than the vector one
const CYC = 400; // ...and sits 30 units higher so the flame clears the 4:5 crop

/** Point in the rocket silhouette (local coords, origin = rocket centre). */
const inside = (x: number, y: number): boolean => {
  // body: capsule + elliptical nose
  if (y >= -96 && y <= 120 && Math.abs(x) <= 50) return true;
  if (y < -96 && y >= -200) {
    const nx = x / 50;
    const ny = (y + 96) / 104;
    if (nx * nx + ny * ny <= 1) return true;
  }
  // fins (triangles)
  const tri = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number) => {
    const s = (ax - cx) * (y - cy) - (ay - cy) * (x - cx);
    const t = (bx - ax) * (y - ay) - (by - ay) * (x - ax);
    const u = (cx - bx) * (y - by) - (cy - by) * (x - bx);
    return (s >= 0 && t >= 0 && u >= 0) || (s <= 0 && t <= 0 && u <= 0);
  };
  if (tri(-50, 30, -106, 170, -50, 128)) return true;
  if (tri(50, 30, 106, 170, 50, 128)) return true;
  // nozzle
  if (y >= 120 && y <= 152 && Math.abs(x) <= 34 - (y - 120) * 0.15) return true;
  // flame
  if (y > 152 && y <= 206 && Math.abs(x) <= 24 * (1 - (y - 152) / 58)) return true;
  return false;
};

/** Distance (in cells) from this cell's centre to the silhouette edge, capped. */
const edgeDistance = (x: number, y: number, cap = 7): number => {
  for (let r = 1; r <= cap; r++) {
    for (const [dx, dy] of [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]]) {
      if (!inside(x + dx * CELL, y + dy * CELL)) return r;
    }
  }
  return cap + 1;
};

const RAMP = ["@", "#", "*", "+", "=", "-", ":", "."];
const NOISE = "+,;:'`-~=*<>/\\|^";

const hash = (a: number, b: number) => {
  const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

export const Ascii: React.FC<StyleArtProps> = ({ p, t }) => {
  const P = PAL.ascii;
  const resolved = p * 1.35 - 0.1;
  const cells: React.ReactNode[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const cx = (LEFT + col * CELL + CELL / 2 - ART.cx) / ZOOM;
      const cy = (TOP + row * CELL + CELL / 2 - CYC) / ZOOM;
      if (!inside(cx, cy)) continue;
      const d = edgeDistance(cx, cy);
      const ch = RAMP[Math.min(RAMP.length - 1, d - 1)];
      // resolve wave: bottom-up, left→right becomes final first
      const wave = (col / COLS) * 0.45 + ((ROWS - row) / ROWS) * 0.55;
      const on = resolved > wave * 0.8;
      const g = on ? ch : NOISE[Math.floor(hash(row * 7 + 3, col * 11 + 1 + Math.floor(t * 11)) * NOISE.length)];
      const flick = on ? 0 : 0.55 + 0.45 * hash(col, row + Math.floor(t * 9));
      cells.push(
        <text
          key={`${row}-${col}`}
          x={LEFT + col * CELL + CELL / 2}
          y={TOP + row * CELL + CELL / 2 + 4.5}
          textAnchor="middle"
          fontFamily="'Geist Mono', monospace"
          fontSize={CELL - 1}
          fill={d <= 2 ? P.green : P.mid}
          opacity={d <= 2 ? 1 : d <= 5 ? 0.85 : 0.62 * (0.8 + 0.2 * flick)}
        >
          {g}
        </text>
      );
    }
  }

  const typing = "$ claude animate rocket --style ascii";
  const typed = typing.slice(0, Math.max(0, Math.floor((p * 1.6 - 0.2) * typing.length)));
  const caretOn = Math.sin(t * 7) > -0.2;

  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="asc-glow" cx="50%" cy="45%" r="62%">
          <stop offset="0%" stopColor="#0B2A18" />
          <stop offset="100%" stopColor={P.bg} />
        </radialGradient>
        <pattern id="asc-dots" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="1.1" fill="#1C5C3B" opacity="0.5" />
        </pattern>
      </defs>
      <rect width={ART.w} height={ART.h} fill="url(#asc-glow)" />
      <rect width={ART.w} height={ART.h} fill="url(#asc-dots)" opacity="0.55" />

      <g>{cells}</g>

      {/* terminal chrome */}
      <text x="104" y="58" fontFamily="'Geist Mono', monospace" fontSize="16" fill={P.mid} letterSpacing="0.5" opacity={0.95}>
        {typed}
        <tspan fill={P.amber} opacity={caretOn ? 1 : 0}>▌</tspan>
      </text>
      <text x="104" y={ART.h - 70} fontFamily="'Geist Mono', monospace" fontSize="15" fill={P.dim} letterSpacing="1.4">
        {String(Math.round(Math.min(1, p) * 100)).padStart(3, "0")}% · one file · no assets
      </text>
      <rect x="0.5" y="0.5" width={ART.w - 1} height={ART.h - 1} fill="none" stroke="#1C5C3B" strokeWidth="1.5" opacity="0.55" />
    </svg>
  );
};
