import React from "react";
import { ART, PAL, R, type StyleArtProps } from "./rocket";

/**
 * 03 · Neon — synthwave poster: striped sun on the horizon, a grid floor receding to it, and the rocket
 * as bent neon tubing (cyan core, pink bloom). The tube lights up bottom-to-top as `p` rises.
 * Idle: the glow breathes, the floor scrolls toward camera.
 */

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

const VP = { x: 300, y: 470 };

/** Deterministic star field (no Math.random — Remotion samples the same frame many times). */
const STARS = Array.from({ length: 30 }, (_, i) => {
  const a = Math.sin((i + 1) * 12.9898) * 43758.5453;
  const b = Math.sin((i + 1) * 78.233) * 12345.6789;
  return {
    x: 24 + (a - Math.floor(a)) * 552,
    y: 62 + (b - Math.floor(b)) * 352,
    r: 0.9 + (a - Math.floor(a)) * 1.5,
    cyan: i % 3 === 0,
  };
});

export const Neon: React.FC<StyleArtProps> = ({ p, t }) => {
  const P = PAL.neon;

  /** Neon is not a steady light: it breathes, with a slow uneven flicker that never strobes. */
  const pulse = 0.82 + 0.1 * Math.sin(t * 1.9) + 0.04 * Math.sin(t * 5.1 + 1.3);
  const sunRise = easeOut(clamp01((p - 0.02) / 0.6));
  const gridIn = clamp01(p * 1.7);

  /** Dash reveal per segment: `delay` orders the tube lighting up from the flame upward. */
  const draw = (len: number, delay: number) => {
    const k = easeOut(clamp01((p - delay) / 0.4));
    return { strokeDasharray: `${len}`, strokeDashoffset: (len * (1 - k)).toFixed(2) };
  };

  const tube = (key: string, d: string, len: number, delay: number, colour: string, width = 4.6, fill = "none") => (
    <g key={key}>
      <path
        d={d}
        fill="none"
        stroke={P.pink}
        strokeWidth={width + 6}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.5 * pulse}
        filter="url(#neon-bleed)"
        {...draw(len, delay)}
      />
      <path
        d={d}
        fill={fill}
        stroke={colour}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...draw(len, delay)}
      />
    </g>
  );

  const rows = Array.from({ length: 17 }, (_, i) => {
    const u = (i / 17 + t * 0.075) % 1;
    return { y: VP.y + 310 * Math.pow(u, 2.5), o: 0.12 + 0.36 * u, w: 0.9 + 1.2 * u };
  });

  const cols = Array.from({ length: 25 }, (_, i) => i - 12);

  const circlePath = (cx: number, cy: number, r: number) =>
    `M${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy}`;

  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="neon-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.bg} />
          <stop offset="100%" stopColor={P.bg2} />
        </linearGradient>
        <linearGradient id="neon-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.bg2} />
          <stop offset="100%" stopColor={P.bg} />
        </linearGradient>
        <linearGradient id="neon-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.hot} />
          <stop offset="100%" stopColor={P.pink} />
        </linearGradient>
        <radialGradient id="neon-vig" cx="50%" cy="46%" r="72%">
          <stop offset="55%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.62" />
        </radialGradient>
        <pattern id="neon-scan" width="8" height="4" patternUnits="userSpaceOnUse">
          <rect width="8" height="1.3" fill="#000000" />
        </pattern>
        <filter id="neon-bleed" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="neon-soft" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <mask id="neon-sunmask">
          <rect x="0" y="0" width={ART.w} height={VP.y} fill="#FFFFFF" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x="120" y={368 + i * 15} width="360" height={2.4 + i * 2.6} fill="#000000" />
          ))}
        </mask>
        <clipPath id="neon-floorclip">
          <rect x="0" y={VP.y} width={ART.w} height={ART.h - VP.y} />
        </clipPath>
      </defs>

      <rect width={ART.w} height={ART.h} fill="url(#neon-sky)" />
      <rect y={VP.y} width={ART.w} height={ART.h - VP.y} fill="url(#neon-floor)" />

      {/* stars */}
      <g fill="#FFFFFF">
        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={s.cyan ? P.cyan : "#FFFFFF"}
            opacity={0.28 + 0.32 * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 1.7))}
          />
        ))}
      </g>

      {/* sun */}
      <g transform={`translate(0 ${((1 - sunRise) * 176).toFixed(2)})`} opacity={clamp01(sunRise * 1.6)}>
        <circle cx={VP.x} cy={VP.y} r="168" fill={P.pink} opacity={0.22 * pulse} filter="url(#neon-bleed)" />
        <g mask="url(#neon-sunmask)">
          <circle cx={VP.x} cy={VP.y} r="150" fill="url(#neon-sun)" />
          <circle cx={VP.x} cy={VP.y} r="150" fill="none" stroke={P.hot} strokeWidth="2" opacity="0.5" />
          <circle cx={VP.x} cy={VP.y} r="116" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.16" />
        </g>
      </g>

      {/* horizon */}
      <g opacity={clamp01(p * 2)}>
        <rect x="0" y={VP.y - 1.5} width={ART.w} height="3" fill={P.pink} opacity="0.9" filter="url(#neon-soft)" />
        <rect x="0" y={VP.y - 1} width={ART.w} height="2" fill="#FFFFFF" opacity="0.55" />
      </g>

      {/* grid floor */}
      <g clipPath="url(#neon-floorclip)" opacity={gridIn}>
        <g filter="url(#neon-soft)">
          {cols.map((i) => (
            <line
              key={`c${i}`}
              x1={VP.x + i * 58}
              y1={ART.h + 30}
              x2={VP.x}
              y2={VP.y}
              stroke={P.pink}
              strokeWidth={i === 0 ? 2 : 1.3}
              opacity={i === 0 ? 0.55 : 0.35}
            />
          ))}
          {rows.map((r, i) => (
            <line key={`r${i}`} x1={-40} y1={r.y} x2={ART.w + 40} y2={r.y} stroke={P.purple} strokeWidth={r.w} opacity={r.o} />
          ))}
        </g>
        {/* a faint magenta wash on the near floor keeps it from going pure black */}
        <rect y={VP.y} width={ART.w} height="90" fill={P.purple} opacity="0.1" />
      </g>

      {/* rocket as neon tubing */}
      <g transform={`translate(${ART.cx} ${ART.cy})`}>
        {/* dark glass interior so the sun does not read through the body */}
        <g fill="#120A22" stroke="none" opacity="0.9">
          <path d={R.tank} />
          <path d={R.nose} opacity="0.9" />
          <path d={R.finL} opacity="0.85" />
          <path d={R.finR} opacity="0.85" />
          <path d={R.nozzle} opacity="0.9" />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.windowIn.r} opacity="0.95" />
        </g>

        {/* flame: solid hot tube with a wavy top and a white-hot core */}
        <g>
          <g opacity={clamp01((p - 0.02) / 0.28)}>
            <path d={R.flame} fill={P.hot} opacity={0.32 * pulse} filter="url(#neon-bleed)" />
            <path d={R.flame} fill={P.hot} opacity="0.92" />
            <path d="M0 168 C-17 178 -12 198 0 210 C12 198 17 178 0 168 Z" fill={P.hot} />
            <path d="M0 180 C-9 187 -6 197 0 205 C6 197 9 187 0 180 Z" fill="#FFF6E4" opacity="0.95" />
          </g>
          <path d={R.flame} fill="none" stroke={P.hot} strokeWidth="3" strokeLinejoin="round" {...draw(560, 0)} />
        </g>
        {tube("nozzle", R.nozzle, 320, 0.05, P.hot, 4)}
        {tube("finL", R.finL, 480, 0.09, P.cyan, 4.2, "rgba(56,232,255,0.1)")}
        {tube("finR", R.finR, 480, 0.12, P.cyan, 4.2, "rgba(56,232,255,0.1)")}
        {tube("tank", R.tank, 900, 0.16, P.cyan, 4.8)}
        {tube("band", R.band, 200, 0.27, P.purple, 2.6)}
        {tube("win", circlePath(0, R.window.cy, R.window.r), 320, 0.35, P.pink, 4.4)}
        {tube("winIn", circlePath(0, R.window.cy, 17), 220, 0.39, P.cyan, 1.4)}
        {tube("nose", "M-50 -96 C-50 -153 -27 -200 0 -200 C27 -200 50 -153 50 -96", 620, 0.45, P.cyan, 4.8)}
        {tube("tick", "M-42 74 L42 74", 120, 0.55, P.purple, 2.2)}
      </g>

      {/* faint scanlines + vignette, the last 5% that makes it a print instead of a screenshot */}
      <rect width={ART.w} height={ART.h} fill="url(#neon-scan)" opacity="0.13" />
      <rect width={ART.w} height={ART.h} fill="url(#neon-vig)" />
    </svg>
  );
};
