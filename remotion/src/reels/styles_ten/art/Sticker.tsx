import React from "react";
import { ART, PAL, R, type StyleArtProps } from "./rocket";

/**
 * 10 · Sticker — a die-cut vinyl rocket slapped onto a cyan sticker-shop backdrop.
 * Motion: the sticker lands with an overshoot (scale .6→1 with a small rotation settle) as `p` rises, the extra
 * stickers pop in staggered after p > .5, and a gloss band crawls over the vinyl with `t`.
 */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const eOut = (k: number) => 1 - Math.pow(1 - k, 3);
/** Overshoot: 0 → 1, past 1, back. */
const eBack = (k: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
};
/** A pop-in keyed to its own slice of `p`. */
const popAt = (p: number, a: number) => eBack(clamp01((p - a) / 0.26));

/** R.finL runs the other way round: reversed so every subpath of the union winds alike and the fill has no holes. */
const FIN_L_CW = "M-50,128 L-106,170 L-106,140 L-50,30 Z";
/**
 * R.flame doubles back on itself (its top edge dips into the body of the flame), which is fine for a stroked outline
 * but punches a hole when it is filled as one union. This traces the same silhouette as a single simple loop.
 */
const FLAME = "M-24,152 C-24,190 -12,197 0,208 C12,197 24,190 24,152 Z";
const FLAME_IN = "M-11,155 C-11,177 -5,183 0,193 C5,183 11,177 11,155 Z";
/** Body + both fins + nozzle + flame as one die-cut shape. */
const HULL = `${R.body} ${FIN_L_CW} ${R.finR} ${R.nozzle} ${FLAME}`;

/** Five-point star for the burst. */
const star5 = (r1: number, r2: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? r2 : r1;
    return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");

const STAR5 = star5(15, 6);

export const Sticker: React.FC<StyleArtProps> = ({ p, t }) => {
  const S = PAL.sticker;
  /** Landing: .6 → 1 with one overshoot, and −8° → −2° with a slow idle sway once it is down. */
  const land = eBack(clamp01(p / 0.32));
  const scale = 0.6 + 0.4 * land;
  const settle = clamp01(p);
  const rot = -8 + 6 * eOut(clamp01(p / 0.42)) + Math.sin(t * 1.1) * 0.35 * settle;
  const show = clamp01(p / 0.06);
  /** Gloss band, slow enough to read as a sheen rather than a wipe. Local rocket coords. */
  const shim = -80 + ((t * 55) % 420);

  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="st-half" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="3.1" fill={S.bg2} />
          <circle cx="17" cy="17" r="1.5" fill={S.bg2} />
        </pattern>
        <radialGradient id="st-glow">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="st-corner">
          <stop offset="0%" stopColor={S.bg2} stopOpacity="0.75" />
          <stop offset="100%" stopColor={S.bg2} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="st-bodyShade" x1="-50" y1="0" x2="50" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.04" />
          <stop offset="58%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.13" />
        </linearGradient>
        <linearGradient id="st-finShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id="st-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="40%" stopColor="#E8FBFF" stopOpacity="0.6" />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <filter id="st-shadow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="st-press" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
        <clipPath id="st-art">
          <path d={HULL} />
        </clipPath>
        <clipPath id="st-ringBack">
          <rect x="-70" y="-70" width="140" height="70" />
        </clipPath>
        <clipPath id="st-ringFront">
          <rect x="-70" y="0" width="140" height="70" />
        </clipPath>
      </defs>

      {/* ================= backdrop ================= */}
      <rect width={ART.w} height={ART.h} fill={S.bg} />
      <ellipse cx="300" cy="410" rx="330" ry="360" fill="url(#st-glow)" />
      <rect width={ART.w} height={ART.h} fill="url(#st-half)" opacity="0.65" />
      <ellipse cx="40" cy="740" rx="260" ry="220" fill="url(#st-corner)" opacity="0.5" />
      <ellipse cx="580" cy="40" rx="240" ry="200" fill="url(#st-corner)" opacity="0.35" />

      {/* confetti, kept sparse */}
      <g fill={S.fin}>
        <circle cx="232" cy="146" r="6" opacity="0.9" />
        <circle cx="112" cy="472" r="4.5" opacity="0.8" />
      </g>
      <g fill={S.body}>
        <circle cx="492" cy="402" r="5" opacity="0.9" />
        <circle cx="268" cy="704" r="4" opacity="0.7" />
      </g>

      {/* ================= the main sticker ================= */}
      <g opacity={show} transform={`translate(${ART.cx} ${ART.cy}) rotate(${rot}) scale(${scale})`}>
        {/* shadow */}
        <path d={HULL} fill={S.shadow} stroke={S.shadow} strokeWidth="26" strokeLinejoin="round" transform="translate(10 15)" filter="url(#st-shadow)" opacity="0.85" />
        <path d={HULL} fill={S.shadow} stroke={S.shadow} strokeWidth="26" strokeLinejoin="round" transform="translate(3 5)" filter="url(#st-press)" opacity="0.5" />

        {/* die-cut */}
        <path d={HULL} fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="26" strokeLinejoin="round" />

        <g clipPath="url(#st-art)">
          {/* body + fins + nozzle */}
          <path d={R.body} fill={S.body} />
          <path d={R.body} fill="url(#st-bodyShade)" />
          <path d={R.finL} fill={S.fin} />
          <path d={R.finR} fill={S.fin} />
          <path d={R.finL} fill="url(#st-finShade)" />
          <path d={R.finR} fill="url(#st-finShade)" />
          <rect x="-50" y="34" width="100" height="18" fill={S.fin} />
          <path d={R.nozzle} fill={S.fin} />
          <path d={R.nozzle} fill="#000000" opacity="0.06" />
          {/* nozzle throat: the dark opening, with a mustard lip left below it */}
          <path d="M-27,126 L27,126 L25,144 L-25,144 Z" fill={S.shadow} opacity="0.55" />
          <path d="M-28,148 L28,148 L28,152 L-28,152 Z" fill="#000000" opacity="0.12" />

          {/* window: pale glass, white rim, one hard glint */}
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r + 4} fill="#FFFFFF" />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill={S.win} />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r - 1} fill="none" stroke="#000000" strokeWidth="2.5" opacity="0.09" />
          <path d={`M${R.window.cx - 21} ${R.window.cy + 8} A 23 23 0 0 0 ${R.window.cx + 6} ${R.window.cy + 21}`} fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
          <circle cx={R.window.cx - 10} cy={R.window.cy - 11} r="6" fill="#FFFFFF" opacity="0.85" />

          {/* gloss on the body: one soft blob and a crisp edge light */}
          <path d="M-40,-158 C-44,-118 -41,-62 -38,-16 L-24,-20 C-27,-70 -29,-124 -27,-150 Z" fill="#FFFFFF" opacity="0.3" />
          <path d="M-47,-92 L-47,82" stroke="#FFFFFF" strokeWidth="3" opacity="0.4" />
          <path d="M47,-92 L47,80" stroke="#FFFFFF" strokeWidth="2" opacity="0.22" />

          {/* flame: mustard outside, coral core */}
          <path d={FLAME} fill={S.fin} />
          <path d={FLAME} fill="url(#st-finShade)" opacity="0.7" />
          <path d={FLAME_IN} fill={S.body} />
          <path d={FLAME_IN} fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.75" />

          {/* a faint cut line where the flame meets the nozzle */}
          <path d="M-27,152 L27,152" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.8" />

          {/* gloss band crawling over the vinyl */}
          <g transform="rotate(-16)">
            <rect x={shim} y="-250" width="116" height="500" fill="url(#st-shine)" opacity="0.55" />
          </g>
        </g>
      </g>

      {/* ================= the extra stickers ================= */}
      {/* big 4-point star, upper left */}
      <g transform={`translate(150 300) rotate(${-10 + 6 * Math.sin(t * 0.8) * 0.2}) scale(${popAt(p, 0.5)})`}>
        <path d={R.star} transform="scale(2.2) translate(3 4)" fill={S.shadow} stroke={S.shadow} strokeWidth="7.3" strokeLinejoin="round" filter="url(#st-shadow)" opacity="0.55" />
        <path d={R.star} transform="scale(2.2)" fill={S.fin} stroke="#FFFFFF" strokeWidth="7.3" strokeLinejoin="round" />
        <path d={R.star} transform="scale(1.05)" fill="#FFFFFF" opacity="0.28" />
      </g>

      {/* small 4-point star, upper right */}
      <g transform={`translate(452 262) rotate(${12 - 4 * Math.sin(t * 0.9) * 0.3}) scale(${popAt(p, 0.62)})`}>
        <path d={R.star} transform="scale(1.55)" fill={S.shadow} stroke={S.shadow} strokeWidth="10.3" strokeLinejoin="round" filter="url(#st-shadow)" opacity="0.5" />
        <path d={R.star} transform="scale(1.55)" fill={S.body} stroke="#FFFFFF" strokeWidth="10.3" strokeLinejoin="round" />
      </g>

      {/* ringed planet, lower right */}
      <g transform={`translate(446 650) rotate(-18) scale(${popAt(p, 0.7)})`}>
        <circle r="32" fill={S.shadow} stroke={S.shadow} strokeWidth="14" transform="translate(4 6)" filter="url(#st-shadow)" opacity="0.5" />
        <ellipse rx="54" ry="17" fill="none" stroke={S.shadow} strokeWidth="9" transform="translate(4 6)" filter="url(#st-shadow)" opacity="0.45" />
        <g clipPath="url(#st-ringBack)">
          <ellipse rx="54" ry="17" fill="none" stroke="#FFFFFF" strokeWidth="17" />
          <ellipse rx="54" ry="17" fill="none" stroke={S.fin} strokeWidth="7" />
        </g>
        <circle r="32" fill={S.body} stroke="#FFFFFF" strokeWidth="14" />
        <path d="M-32,-4 A 32 32 0 0 0 32,-4 A 32 14 0 0 0 -32,-4" fill="#000000" opacity="0.1" />
        <circle cx="-8" cy="-10" r="7" fill={S.fin} />
        <circle cx="12" cy="6" r="4" fill={S.fin} opacity="0.8" />
        <g clipPath="url(#st-ringFront)">
          <ellipse rx="54" ry="17" fill="none" stroke="#FFFFFF" strokeWidth="17" />
          <ellipse rx="54" ry="17" fill="none" stroke={S.fin} strokeWidth="7" />
        </g>
      </g>

      {/* LAUNCH pill, lower left */}
      <g transform={`translate(178 604) rotate(-7) scale(${popAt(p, 0.56)})`}>
        <rect x="-75" y="-23" width="150" height="46" rx="23" fill={S.shadow} stroke={S.shadow} strokeWidth="13" transform="translate(4 6)" filter="url(#st-shadow)" opacity="0.5" />
        <rect x="-75" y="-23" width="150" height="46" rx="23" fill={S.body} stroke="#FFFFFF" strokeWidth="13" />
        <rect x="-75" y="-23" width="150" height="46" rx="23" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.35" transform="translate(-2 -2)" />
        <text
          textAnchor="middle"
          y="7"
          fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
          fontWeight="800"
          fontSize="22"
          letterSpacing="1.6"
          fill="#FFFFFF"
        >
          LAUNCH
        </text>
      </g>

      {/* tiny star burst, above the nose */}
      <g transform={`translate(398 190) scale(${popAt(p, 0.78)})`}>
        <g stroke={S.fin} strokeWidth="3" strokeLinecap="round" opacity="0.9">
          <path d="M0,-30 L0,-22 M0,22 L0,30 M-30,0 L-22,0 M22,0 L30,0 M-21,-21 L-15,-15 M15,15 L21,21 M21,-21 L15,-15 M-15,15 L-21,21" />
        </g>
        <polygon points={STAR5} fill={S.fin} stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
      </g>
    </svg>
  );
};
