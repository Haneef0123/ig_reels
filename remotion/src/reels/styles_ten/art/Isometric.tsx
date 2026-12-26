import React from "react";
import { ART, PAL, R, type StyleArtProps } from "./rocket";

/**
 * 04 · Isometric — a real 2.5D build, not a flat sticker. Every solid is drawn twice: the lit front face,
 * then the same silhouette pushed (+16, +10) along the iso axes in a tone darkened ~18%, so the side face
 * shows all the way down the right-hand edge. Fins are thin plates, the nozzle is a box, the blocks are cubes
 * with a top and two side faces. Rocket on a mint plate with a hard, offset elliptical shadow.
 * Motion: the extrusion grows from 0 as the rocket lifts off the plate, blocks drop in staggered.
 * Idle: a 1–2 px bob.
 */

const C = PAL.isometric;
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** 30° iso axes: the plate's half-height is its half-width × tan 30°. */
const TAN30 = 0.5774;
const PW = 188;
const PH = PW * TAN30;
const PCX = 300;
const PCY = 556;
const THICK = 13;

const PLATE_TOP = `M${PCX} ${PCY - PH} L${PCX + PW} ${PCY} L${PCX} ${PCY + PH} L${PCX - PW} ${PCY} Z`;
const PLATE_LEFT = `M${PCX - PW} ${PCY} L${PCX} ${PCY + PH} L${PCX} ${PCY + PH + THICK} L${PCX - PW} ${PCY + THICK} Z`;
const PLATE_RIGHT = `M${PCX} ${PCY + PH} L${PCX + PW} ${PCY} L${PCX + PW} ${PCY + THICK} L${PCX} ${PCY + PH + THICK} Z`;

/** Lattice on the two iso axes, clipped to the plate. */
const GRID = (() => {
  const a = { x: PW, y: PH };
  const b = { x: -PW, y: PH };
  const out: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let m = -4; m <= 4; m++) {
    for (const [dir, axis] of [
      [a, b],
      [b, a],
    ] as const) {
      const bx = PCX + (axis.x * m) / 4;
      const by = PCY + (axis.y * m) / 4;
      out.push({ x1: bx - dir.x * 1.06, y1: by - dir.y * 1.06, x2: bx + dir.x * 1.06, y2: by + dir.y * 1.06 });
    }
  }
  return out;
})();

/** Faint dot lattice on the same axes, for the empty field. */
const DOTS = (() => {
  const out: { x: number; y: number }[] = [];
  for (let ix = -5; ix <= 5; ix++) {
    for (let iy = -5; iy <= 5; iy++) {
      const x = 300 + (ix - iy) * 0.866 * 72;
      const y = 500 + (ix + iy) * 0.5 * 72;
      if (x > 26 && x < 574 && y > 60 && y < 716) out.push({ x, y });
    }
  }
  return out;
})();

/** One cube: rhombus top, left and right faces, all flat, every edge on a 30° axis. */
const cube = (cx: number, cy: number, w: number, d: number, colour: string) => {
  const h = w * TAN30;
  const top = `M${cx} ${cy - h} L${cx + w} ${cy} L${cx} ${cy + h} L${cx - w} ${cy} Z`;
  const left = `M${cx - w} ${cy} L${cx} ${cy + h} L${cx} ${cy + h + d} L${cx - w} ${cy + d} Z`;
  const right = `M${cx} ${cy + h} L${cx + w} ${cy} L${cx + w} ${cy + d} L${cx} ${cy + h + d} Z`;
  return (
    <>
      <path d={left} fill={colour} />
      <path d={left} fill="#000000" opacity="0.08" />
      <path d={right} fill={colour} />
      <path d={right} fill="#000000" opacity="0.22" />
      <path d={top} fill={colour} />
      <path d={top} fill="#FFFFFF" opacity="0.16" />
    </>
  );
};

const BLOCKS = [
  { cx: 138, cy: 438, w: 42, d: 26, colour: C.a, delay: 0.14 },
  { cx: 466, cy: 500, w: 30, d: 20, colour: C.b, delay: 0.24 },
  { cx: 446, cy: 322, w: 23, d: 15, colour: C.c, delay: 0.34 },
];

const TILES = [
  { cx: 152, cy: 296, w: 25, d: 4, colour: C.b, delay: 0.44 },
  { cx: 412, cy: 226, w: 18, d: 3, colour: C.d, delay: 0.52 },
];

export const Isometric: React.FC<StyleArtProps> = ({ p, t }) => {
  /** Smoothstep, not ease-out: at p .55 the rocket is genuinely half-lifted and the extrusion half-deep. */
  const pc = clamp01(p);
  const rise = pc * pc * (3 - 2 * pc);
  /** Extrusion depth grows with the lift: at p 0 the solid is flat on the plate. */
  const ex = 16 * rise;
  const ey = 10 * rise;
  const gy = 397 - 27 * rise + Math.sin(t * 0.9) * 1.6;

  /** Extruded solid: dark side face pushed along (+16, +10), then the lit front face over it. */
  const solid = (key: string, d: string, colour: string) => (
    <g key={key}>
      <path d={d} fill={colour} transform={`translate(${ex.toFixed(2)} ${ey.toFixed(2)})`} />
      <path d={d} fill="#000000" opacity="0.18" transform={`translate(${ex.toFixed(2)} ${ey.toFixed(2)})`} />
      <path d={d} fill={colour} />
    </g>
  );

  const shcx = 306 + 12 * rise;
  const shcy = 574 + 12 * rise;
  const shrx = 90 - 12 * rise;
  const shry = 39 - 5 * rise;

  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <clipPath id="iso-plate">
          <path d={PLATE_TOP} />
        </clipPath>
        <clipPath id="iso-body">
          <path d={R.body} />
        </clipPath>
        <filter id="iso-blur" x="-40%" y="-40%" width="180%" height="200%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>

      <rect width={ART.w} height={ART.h} fill={C.bg} />

      {/* faint iso dot field */}
      <g fill={C.shadow} opacity="0.45">
        {DOTS.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r="1.7" />
        ))}
      </g>

      {/* floating blocks */}
      {BLOCKS.map((b, i) => {
        const k = clamp01((p - b.delay) / 0.5);
        const e = k * k * (3 - 2 * k);
        return (
          <g
            key={i}
            transform={`translate(0 ${((1 - e) * -44 + Math.sin(t * 0.8 + i * 1.9) * 1.8).toFixed(2)})`}
            opacity={clamp01(e * 1.5)}
          >
            {cube(b.cx, b.cy, b.w, b.d, b.colour)}
          </g>
        );
      })}

      {/* small floating tiles */}
      {TILES.map((b, i) => {
        const k = clamp01((p - b.delay) / 0.5);
        const e = k * k * (3 - 2 * k);
        const h = b.w * TAN30;
        const top = `M${b.cx} ${b.cy - h} L${b.cx + b.w} ${b.cy} L${b.cx} ${b.cy + h} L${b.cx - b.w} ${b.cy} Z`;
        const right = `M${b.cx} ${b.cy + h} L${b.cx + b.w} ${b.cy} L${b.cx + b.w} ${b.cy + b.d} L${b.cx} ${b.cy + h + b.d} Z`;
        const left = `M${b.cx - b.w} ${b.cy} L${b.cx} ${b.cy + h} L${b.cx} ${b.cy + h + b.d} L${b.cx - b.w} ${b.cy + b.d} Z`;
        return (
          <g
            key={i}
            transform={`translate(0 ${((1 - e) * -28 + Math.sin(t * 0.7 + i * 2.3) * 2).toFixed(2)})`}
            opacity={clamp01(e * 1.5) * 0.95}
          >
            <path d={left} fill={b.colour} />
            <path d={left} fill="#000000" opacity="0.08" />
            <path d={right} fill={b.colour} />
            <path d={right} fill="#000000" opacity="0.22" />
            <path d={top} fill={b.colour} />
            <path d={top} fill="#FFFFFF" opacity="0.16" />
          </g>
        );
      })}

      {/* plate: soft ground shadow, then the slab */}
      <path d={PLATE_TOP} fill={C.shadow} opacity="0.8" transform={`translate(0 ${THICK + 14})`} filter="url(#iso-blur)" />
      <path d={PLATE_LEFT} fill={C.a} />
      <path d={PLATE_LEFT} fill="#000000" opacity="0.16" />
      <path d={PLATE_RIGHT} fill={C.a} />
      <path d={PLATE_RIGHT} fill="#000000" opacity="0.26" />
      <path d={PLATE_TOP} fill={C.a} />
      <path d={PLATE_TOP} fill="#FFFFFF" opacity="0.35" />
      <g clipPath="url(#iso-plate)" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4">
        {GRID.map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
        ))}
      </g>
      <path d={PLATE_TOP} fill="none" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.6" />

      {/* hard shadow on the plate — offset, and tightening as the rocket lifts */}
      <ellipse cx={shcx} cy={shcy} rx={shrx} ry={shry} fill="#000000" opacity="0.16" />
      <ellipse cx={shcx} cy={shcy} rx={shrx * 0.6} ry={shry * 0.58} fill="#000000" opacity="0.08" />

      {/* the rocket */}
      <g transform={`translate(${PCX} ${gy.toFixed(2)})`}>
        {/* flame — three flat strata, flat tops hidden under the nozzle */}
        <g>
          <path d="M-33 146 L33 146 L20 188 L0 218 L-20 188 Z" fill={C.d} />
          <path d="M-22 160 L22 160 L11.5 188 L0 208 L-11.5 188 Z" fill={C.b} />
          <path d="M-9 174 L9 174 L3.5 190 L0 200 L-3.5 190 Z" fill="#FFFFFF" opacity="0.85" />
        </g>

        {/* nozzle — a box: front face plus its dark side */}
        {solid("nozzle", R.nozzle, C.b)}

        {/* fins — thin extruded plates with a lit outer edge */}
        {solid("finL", R.finL, C.b)}
        {solid("finR", R.finR, C.b)}
        <path d="M-50 32 L-105 138" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M50 32 L105 138" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="2.6" strokeLinecap="round" />

        {/* body — capsule with a visible side face down the right */}
        {solid("body", R.body, C.c)}
        {/* a whisper of the lit rim on the left of the cylinder */}
        <g clipPath="url(#iso-body)">
          <path d="M-50 -210 L-40 -210 L-40 220 L-50 220 Z" fill="#FFFFFF" opacity="0.16" />
        </g>

        {/* nose cone — coral, always the same extrusion */}
        {solid("nose", R.nose, C.b)}

        {/* band + porthole are surface detail: flat, with a seating shadow */}
        <path d={R.band} fill={C.b} />
        <path d="M-50 52 L50 52" stroke="#000000" strokeOpacity="0.14" strokeWidth="2.4" />
        {/* porthole: a thin brass ring seated in the hull, with glass behind it */}
        <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill="#EFCB7C" />
        <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r - 6} fill="#CBE6FA" />
        <path d="M-24 -78 A24 24 0 0 0 24 -78 Z" fill="#5E90DB" opacity="0.28" />
        <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill="none" stroke="#000000" strokeOpacity="0.16" strokeWidth="1.4" />
        <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r - 6} fill="none" stroke="#000000" strokeOpacity="0.12" strokeWidth="1.2" />
        <ellipse cx="-8" cy="-88" rx="6" ry="9.5" fill="#FFFFFF" opacity="0.9" transform="rotate(-32 -8 -88)" />
      </g>
    </svg>
  );
};
