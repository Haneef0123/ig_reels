import React from "react";
import { ART, PAL, R, type StyleArtProps } from "./rocket";

/**
 * 05 · Watercolour — cold-press paper, four pigment washes blooming behind a loose painted study of the rocket.
 * Motion: washes bloom outward in a stagger with `p`, broken ink draws on after p > .35, splatter pops; idle: an
 * extremely slow wash breath (≤ 1%) so the pigment never looks frozen.
 */

const P = PAL.watercolor;
type Pt = [number, number];

/** Deterministic jitter — pure, so every motion-blur sample paints the same sheet. */
const rnd = (i: number) => {
  const v = Math.sin(i * 12.9898) * 43758.5453;
  return v - Math.floor(v);
};
const cl = (v: number) => Math.max(0, Math.min(1, v));
const eo = (v: number) => 1 - Math.pow(1 - cl(v), 3);

/* ── picked geometry: the rocket silhouette sampled into points so the line can wander ───────────────────────── */

const arcPts = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as Pt;
  });

const linePts = (x0: number, y0: number, x1: number, y1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n] as Pt);

const OUTLINE: Pt[] = [
  ...arcPts(0, -96, 50, 104, -Math.PI / 2, 0, 9),
  ...linePts(50, -96, 50, 94, 5).slice(1),
  ...arcPts(24, 94, 26, 26, 0, Math.PI / 2, 5).slice(1),
  ...linePts(24, 120, -24, 120, 3).slice(1),
  ...arcPts(-24, 94, 26, 26, Math.PI / 2, Math.PI, 5).slice(1),
  ...linePts(-50, 94, -50, -96, 5).slice(1),
  ...arcPts(0, -96, 50, 104, Math.PI, 1.5 * Math.PI, 9).slice(1),
];

/** Hand wobble: quadratic midpoints pushed off the true line by `amp`. */
const smooth = (pts: Pt[], amp: number, seed: number): string => {
  const j = (i: number) => (rnd(seed + i * 1.73) - 0.5) * 2 * amp;
  const q = pts.map(([x, y], i) => [x + j(i), y + j(i + 61)] as Pt);
  let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
  for (let i = 1; i < q.length - 1; i++) {
    const [x0, y0] = q[i];
    const [x1, y1] = q[i + 1];
    d += ` Q${x0.toFixed(1)} ${y0.toFixed(1)} ${((x0 + x1) / 2).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)}`;
  }
  const [lx, ly] = q[q.length - 1];
  return `${d} L${lx.toFixed(1)} ${ly.toFixed(1)}`;
};

/** Break a contour into irregular ink strokes — a brush drags, lifts, comes back. */
const chunks = (pts: Pt[], seed: number, lo = 2, hi = 4): Pt[][] => {
  const out: Pt[][] = [];
  let i = 0;
  let k = 0;
  while (i < pts.length - 1) {
    const len = lo + Math.floor(rnd(seed + k * 5.11) * (hi - lo + 1));
    out.push(pts.slice(i, Math.min(pts.length, i + len + 1)));
    i += len + Math.floor(rnd(seed + k * 7.37) * 3);
    k += 1;
  }
  return out;
};

const BODY_PATH = smooth(OUTLINE, 2.1, 11);
const NOSE_CREASE: Pt[] = [...linePts(-50, -96, -20, -128, 3), ...linePts(20, -128, 50, -96, 3)];

/* ── background washes (behind the rocket) ─────────────────────────────────────────────────────────────────── */

type WashDef = { gid: string; cx: number; cy: number; rx: number; ry: number; rot: number; color: string; delay: number };

const WASHES: WashDef[] = [
  { gid: "wc-wa", cx: 296, cy: 392, rx: 202, ry: 258, rot: -7, color: P.a, delay: 0 },
  { gid: "wc-wb", cx: 386, cy: 512, rx: 162, ry: 196, rot: 15, color: P.b, delay: 0.14 },
  { gid: "wc-wc", cx: 194, cy: 288, rx: 158, ry: 152, rot: -19, color: P.c, delay: 0.08 },
  { gid: "wc-wd", cx: 302, cy: 596, rx: 152, ry: 126, rot: 5, color: P.d, delay: 0.22 },
];

/* ── splatter: dots keep clear of the rocket so the silhouette stays legible ────────────────────────────────── */

const INKS = [P.a, P.b, P.c, P.d, P.ink];
const SPLATS: { x: number; y: number; r: number; c: string }[] = [];
for (let i = 0; i < 46; i++) {
  const x = 62 + rnd(i * 3.71 + 1) * 476;
  const y = 58 + rnd(i * 5.33 + 7) * 640;
  const onRocket = x > 172 && x < 428 && y > 210 && y < 668;
  if (onRocket && i % 6 !== 0) continue;
  SPLATS.push({ x, y, r: 1.1 + rnd(i * 9.17) * 3.5, c: INKS[i % 5] });
}

/* ── small pieces ──────────────────────────────────────────────────────────────────────────────────────────── */

/** One wet wash: three offset blobs sharing a rim-weighted radial gradient (the darker edge a wash leaves as it dries). */
const Wash: React.FC<WashDef & { bloom: number; breath: number; core: number }> = ({ gid, cx, cy, rx, ry, rot, color, bloom, breath, core }) => {
  if (bloom <= 0.001) return null;
  const s = (0.58 + 0.42 * bloom) * breath;
  return (
    <g opacity={cl(bloom * 1.25)} transform={`translate(${cx} ${cy}) scale(${s}) rotate(${rot}) translate(${-cx} ${-cy})`}>
      <g filter="url(#wc-wet)">
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${gid})`} opacity={core} />
        <ellipse cx={cx + rx * 0.22} cy={cy - ry * 0.16} rx={rx * 0.72} ry={ry * 0.74} fill={`url(#${gid})`} opacity={core * 0.9} />
        <ellipse cx={cx - rx * 0.26} cy={cy + ry * 0.22} rx={rx * 0.62} ry={ry * 0.6} fill={`url(#${gid})`} opacity={core * 0.8} />
      </g>
      {/* the hard little line pigment leaves where the pool dried */}
      <g filter="url(#wc-edge)" fill="none" stroke={color}>
        <ellipse cx={cx + 4} cy={cy + 3} rx={rx * 0.95} ry={ry * 0.94} strokeWidth="2.4" opacity="0.5" strokeDasharray="150 26 90 40 120 18" />
        <ellipse cx={cx + rx * 0.24} cy={cy - ry * 0.15} rx={rx * 0.66} ry={ry * 0.68} strokeWidth="1.8" opacity="0.36" strokeDasharray="70 30 110 24" />
      </g>
    </g>
  );
};

/** A broken ink contour drawn on with `draw` (0→1). Two passes: pigment, then a touch of black so the line sits. */
const Ink: React.FC<{ pts: Pt[]; seed: number; draw: number; w?: number; op?: number; color?: string; lo?: number; hi?: number }> = ({
  pts,
  seed,
  draw,
  w = 2.7,
  op = 0.95,
  color = P.ink,
  lo = 3,
  hi = 6,
}) => (
  <g fill="none" strokeLinecap="round" opacity={op}>
    {chunks(pts, seed, lo, hi).map((c, i) => {
      const d = cl(draw * 1.5 - i * 0.07);
      const press = 0.78 + 0.42 * rnd(seed + i * 13.7); // brush loads and runs dry
      const path = smooth(c, 1.4, seed + i * 3.1);
      return (
        <g key={i} opacity={0.78 + 0.22 * rnd(seed + i * 4.3)}>
          <path d={path} stroke={color} strokeWidth={w * press} pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - d)} />
          <path d={path} stroke="#000000" strokeOpacity="0.16" strokeWidth={w * press * 0.92} pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - d)} />
        </g>
      );
    })}
  </g>
);

/* ── the study ─────────────────────────────────────────────────────────────────────────────────────────────── */

export const Watercolor: React.FC<StyleArtProps> = ({ p, t }) => {
  const breath = 1 + 0.006 * Math.sin(t * 0.55);
  const inkDraw = eo(cl((p - 0.4) / 0.56));
  const splat = cl((p - 0.54) / 0.34);
  const bodyIn = eo(cl((p - 0.1) / 0.62));
  const shadeIn = eo(cl((p - 0.24) / 0.64));

  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        {/* paper tooth: fine speckle + coarse mottling, both from turbulence (no images) */}
        <filter id="wc-tooth" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="9" stitchTiles="stitch" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.36  0 0 0 0 0.29  1.15 0 0 0 -0.46" />
        </filter>
        <filter id="wc-blotch" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.013" numOctaves="3" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.44  0 0 0 0 0.36  0 0 0 0 0.29  0.42 0 0 0 -0.1" />
        </filter>
        {/* wet pigment: soft, then pushed around so no edge is a vector edge */}
        <filter id="wc-wet" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="4" seed="6" result="n" />
          <feDisplacementMap in="b" in2="n" scale="46" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="wc-edge" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="12" result="n" />
          <feDisplacementMap in="b" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="wc-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        {/* pigment granulation — turbulence speckle, clipped to the hull */}
        <filter id="wc-grain" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="3" seed="21" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.33  0 0 0 0 0.26  0.8 0 0 0 -0.52" />
        </filter>
        <filter id="wc-dry" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed="33" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {WASHES.map((w) => (
          <radialGradient key={w.gid} id={w.gid} cx="48%" cy="46%" r="54%">
            <stop offset="0%" stopColor={w.color} stopOpacity="0.1" />
            <stop offset="45%" stopColor={w.color} stopOpacity="0.17" />
            <stop offset="78%" stopColor={w.color} stopOpacity="0.27" />
            <stop offset="94%" stopColor={w.color} stopOpacity="0.44" />
            <stop offset="100%" stopColor={w.color} stopOpacity="0" />
          </radialGradient>
        ))}

        <linearGradient id="wc-hull" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor={P.a} stopOpacity="0.9" />
          <stop offset="46%" stopColor="#D98F76" stopOpacity="0.72" />
          <stop offset="100%" stopColor={P.d} stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="wc-fin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={P.c} stopOpacity="0.92" />
          <stop offset="100%" stopColor={P.b} stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="wc-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.a} stopOpacity="0.95" />
          <stop offset="52%" stopColor={P.a} stopOpacity="0.95" />
          <stop offset="78%" stopColor={PAL.blueprint.hot} stopOpacity="0.95" />
          <stop offset="100%" stopColor={PAL.blueprint.hot} stopOpacity="1" />
        </linearGradient>
        <radialGradient id="wc-glass" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="34%" stopColor={P.b} stopOpacity="0.55" />
          <stop offset="100%" stopColor={P.b} stopOpacity="0.92" />
        </radialGradient>
        <radialGradient id="wc-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={P.b} stopOpacity="0.5" />
          <stop offset="100%" stopColor={P.b} stopOpacity="0" />
        </radialGradient>
        <clipPath id="wc-clip">
          <path d={BODY_PATH} />
        </clipPath>
      </defs>

      <rect width={ART.w} height={ART.h} fill={P.bg} />
      <rect width={ART.w} height={ART.h} filter="url(#wc-blotch)" opacity="0.42" />
      <rect width={ART.w} height={ART.h} filter="url(#wc-tooth)" opacity="0.6" />

      {/* one broad warm ground wash so the sheet feels painted, not printed */}
      <g filter="url(#wc-wet)" opacity={0.42 * eo(cl(p / 0.4))}>
        <path d="M-40 120 q170 -70 350 -18 q200 58 330 -8 L640 780 L-40 780 Z" fill={P.d} opacity="0.3" />
      </g>

      {/* washes bloom behind the rocket, each on its own clock */}
      {WASHES.map((w, i) => (
        <Wash key={w.gid} {...w} bloom={eo(cl((p - w.delay) / 0.8))} breath={1 + (breath - 1) * (1 + i * 0.3)} core={i === 0 ? 1 : 0.92} />
      ))}

      {/* wet-in-wet blooms inside the big wash */}
      <g filter="url(#wc-soft)" opacity={0.5 * eo(cl(p / 0.5))}>
        <circle cx="238" cy="330" r="52" fill={P.a} opacity="0.4" />
        <circle cx="368" cy="452" r="44" fill={P.b} opacity="0.34" />
        <circle cx="256" cy="540" r="38" fill={P.c} opacity="0.3" />
      </g>

      {/* contact shadow under the tail */}
      <ellipse cx="304" cy="664" rx="126" ry="24" fill="url(#wc-shadow)" opacity={0.7 * bodyIn} />

      {/* ── the painted rocket ── */}
      <g transform={`translate(${ART.cx} ${ART.cy}) rotate(-2.4)`} opacity={bodyIn}>
        {/* pigment spilling outside the line, as it does */}
        <g filter="url(#wc-edge)" opacity="0.75">
          <path d={BODY_PATH} fill={P.a} opacity="0.24" transform="translate(5 3) scale(1.03)" />
        </g>

        {/* fins first so the body wash sits over their roots */}
        <g filter="url(#wc-edge)">
          <path d={R.finL} fill={P.ink} opacity="0.24" />
          <path d={R.finL} fill={P.c} opacity="0.9" transform="translate(-3 3)" />
          <path d={R.finL} fill="url(#wc-fin)" transform="translate(-1 1)" />
          <path d={R.finR} fill={P.ink} opacity="0.22" />
          <path d={R.finR} fill={P.b} opacity="0.7" transform="translate(4 3)" />
          <path d={R.finR} fill="url(#wc-fin)" transform="translate(1 1)" />
          {/* a glaze over each fin so it sits in the picture, not on top of it */}
          <path d={R.finL} fill={P.ink} opacity="0.13" />
          <path d={R.finR} fill={P.ink} opacity="0.11" />
          {/* the deeper wash that pools at each fin's root */}
          <path d="M-50 70 L-50 128 L-86 150 L-78 96 Z" fill={P.b} opacity="0.42" />
          <path d="M50 70 L50 128 L86 150 L78 96 Z" fill={P.c} opacity="0.36" />
        </g>

        {/* hull wash */}
        <path d={BODY_PATH} fill="url(#wc-hull)" filter="url(#wc-edge)" />
        {/* second pass of pigment: gives the hull a value it can hold at thumbnail size */}
        <path d={BODY_PATH} fill="#C97F63" opacity="0.52" filter="url(#wc-edge)" />
        <path d={BODY_PATH} fill="#B96A50" opacity="0.3" transform="translate(16 12) scale(0.9 0.95)" filter="url(#wc-edge)" />

        {/* second wash, cooler, laid over the lower half with its own drying edge */}
        <g clipPath="url(#wc-clip)">
          <path d={BODY_PATH} fill={P.b} opacity={0.36 * shadeIn} transform="translate(22 -54)" filter="url(#wc-edge)" />
          <path d={BODY_PATH} fill={P.d} opacity={0.34 * shadeIn} transform="translate(-30 64)" filter="url(#wc-edge)" />
          {/* darker rim where the hull wash pooled and dried */}
          <path d={BODY_PATH} fill="none" stroke={P.a} strokeWidth="8" opacity={0.62 * shadeIn} filter="url(#wc-edge)" />
          {/* lifted highlight down the left flank */}
          <path d="M-40 -96 L-40 92" stroke="#FFFFFF" strokeWidth="16" opacity={0.3 * shadeIn} filter="url(#wc-soft)" />
          <rect x="-60" y="-215" width="120" height="340" filter="url(#wc-grain)" opacity={0.34 * shadeIn} />
        </g>

        {/* band: a wet stripe, not a box */}
        <g clipPath="url(#wc-clip)" filter="url(#wc-edge)">
          <path d={R.band} fill={P.b} opacity="0.34" />
        </g>

        {/* nozzle + flame */}
        <g filter="url(#wc-edge)">
          <path d={R.flame} fill={P.a} opacity="0.4" transform="translate(0 4) scale(1.3 1.1)" />
          <path d={R.flame} fill="url(#wc-flame)" />
          <path d={R.flame} fill={P.ink} opacity="0.16" />
          <path d="M-9 168 C-8 184 8 184 9 168 C7 180 4 190 0 199 C-4 190 -7 180 -9 168 Z" fill={P.d} opacity="0.8" />
          <path d="M-4 176 C-4 184 4 184 4 176 C3 184 2 189 0 193 C-2 189 -3 184 -4 176 Z" fill="#FFFAF2" opacity="0.9" />
          <path d={R.flame} fill="none" stroke={P.ink} strokeWidth="2.4" opacity="0.38" />
          <path d="M-10 186 L-4 200 M8 188 L4 202" fill="none" stroke={P.ink} strokeWidth="1.6" opacity="0.3" />
          <path d={R.nozzle} fill={P.ink} opacity="0.78" transform="translate(0 -1)" />
          <path d="M-26 148 q10 14 26 18 q16 -4 26 -18" fill="none" stroke={P.a} strokeWidth="4" opacity="0.65" />
        </g>

        {/* window: the one clean thing on the sheet */}
        <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill="url(#wc-glass)" fillOpacity={0.94} stroke={P.ink} strokeWidth="3" />
        <circle cx={R.windowIn.cx} cy={R.windowIn.cy} r={R.windowIn.r} fill="none" stroke={P.ink} strokeWidth="1.1" opacity="0.4" />
        <path d="M-12 -90 A18 18 0 0 1 9 -94" fill="none" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" opacity="0.8" />

        {/* ink — broken, wandering, drawn on late */}
        <Ink pts={OUTLINE} seed={3} draw={inkDraw} w={3.5} op={1} lo={3} hi={7} />
        <Ink pts={NOSE_CREASE} seed={27} draw={inkDraw} w={1.9} op={0.55} lo={2} hi={4} />
        <Ink pts={OUTLINE} seed={91} draw={inkDraw * 0.9} w={1.2} op={0.5} lo={2} hi={4} />
        <g opacity={inkDraw} fill="none" stroke={P.ink} strokeWidth="2.8" strokeLinecap="round">
          <path d={R.finL} opacity="0.92" />
          <path d={R.finR} opacity="0.92" />
          <path d="M50 34 L50 52" opacity="0.8" />
          <path d="M-50 34 L-50 52" opacity="0.8" />
          <path d="M-30 88 L-4 92 M2 100 L30 96" opacity="0.45" />
          <path d="M-46 118 L-30 122 M30 122 L46 118" opacity="0.6" />
          <path d="M-34 152 L-16 160 M18 162 L31 154" opacity="0.5" />
        </g>
      </g>

      {/* splatter + the drips */}
      <g opacity={splat}>
        {SPLATS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r * (0.4 + 0.6 * cl(splat * 1.8 - i * 0.02))} fill={s.c} opacity={s.c === P.ink ? 0.5 : 0.62} />
        ))}
        <g fill={P.b} opacity="0.34" filter="url(#wc-dry)">
          <path d="M478 404 q6 34 1 58 q-3 11 -7 8 q-5 -4 -4 -16 q2 -32 4 -52 q2 -9 6 2 Z" />
        </g>
        <g fill={P.a} opacity="0.42" filter="url(#wc-dry)">
          <path d="M452 372 q6 20 2 36 q-2 12 -8 10 q-6 -2 -5 -13 q1 -20 5 -36 q3 -6 6 3 Z" />
        </g>
        <path d="M132 448 q6 16 2 30" fill="none" stroke={P.c} strokeWidth="2.4" strokeLinecap="round" opacity="0.4" />
      </g>

      {/* paper edge fall-off */}
      <rect width={ART.w} height={ART.h} fill="none" stroke={P.ink} strokeOpacity="0.12" strokeWidth="14" />
    </svg>
  );
};
