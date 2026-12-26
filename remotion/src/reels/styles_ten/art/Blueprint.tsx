import React from "react";
import { ART, PAL, R, type StyleArtProps } from "./rocket";

/**
 * 01 · Blueprint — drafting-table line art on cyanotype blue.
 * Motion: hairlines draw on with `p`, dimension lines snap in after p > .45, a salmon hairline marks the window.
 */
export const Blueprint: React.FC<StyleArtProps> = ({ p, t }) => {
  const P = PAL.blueprint;
  const draw = (len: number, k = 1) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - Math.min(1, p * k)) });
  const dim = Math.max(0, Math.min(1, (p - 0.45) / 0.4));
  const shimmer = 0.55 + 0.45 * Math.sin(t * 2.2);
  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="bp-bg" cx="50%" cy="40%" r="80%">
          <stop offset="0%" stopColor={P.bg} />
          <stop offset="100%" stopColor={P.bg2} />
        </radialGradient>
        <pattern id="bp-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke="#7FA8D8" strokeWidth="0.6" opacity="0.28" />
        </pattern>
        <pattern id="bp-grid2" width="150" height="150" patternUnits="userSpaceOnUse">
          <path d="M150 0H0V150" fill="none" stroke="#9FC4EC" strokeWidth="1" opacity="0.26" />
        </pattern>
      </defs>

      <rect width={ART.w} height={ART.h} fill="url(#bp-bg)" />
      <rect width={ART.w} height={ART.h} fill="url(#bp-grid)" />
      <rect width={ART.w} height={ART.h} fill="url(#bp-grid2)" />

      {/* sheet frame + crop marks */}
      <rect x="22" y="22" width={ART.w - 44} height={ART.h - 44} fill="none" stroke={P.line} strokeWidth="1.2" opacity="0.5" />
      {[
        [22, 22, 1, 1],
        [ART.w - 22, 22, -1, 1],
        [22, ART.h - 22, 1, -1],
        [ART.w - 22, ART.h - 22, -1, -1],
      ].map(([x, y, sx, sy], i) => (
        <path key={i} d={`M${x} ${y + sy * 34} L${x} ${y} L${x + sx * 34} ${y}`} fill="none" stroke={P.hot} strokeWidth="2.4" opacity={0.9 * dim} />
      ))}

      {/* title block */}
      <g fontFamily="'Geist Mono', monospace" fill={P.line} opacity="0.95">
        <text x="48" y="76" fontSize="19" letterSpacing="3">PROJECT: LAUNCH-01</text>
        <text x="48" y="102" fontSize="15" letterSpacing="2.4" opacity="0.7">HANEEFBUILDS · SCALE 1:20 · REV C</text>
      </g>

      <g transform={`translate(${ART.cx} ${ART.cy})`}>
        {/* centre lines */}
        <line x1="0" y1="-300" x2="0" y2="280" stroke={P.dim} strokeWidth="1" strokeDasharray="10 8" opacity={0.55 * Math.min(1, p * 1.4)} />
        <line x1="-190" y1="150" x2="190" y2="150" stroke={P.dim} strokeWidth="1" strokeDasharray="10 8" opacity={0.45 * Math.min(1, p * 1.4)} />

        {/* rocket body — double hairline */}
        <g fill="none" stroke={P.line} strokeLinecap="round">
          <path d={R.body} strokeWidth="3" {...draw(760)} />
          <path d={R.body} strokeWidth="1" opacity="0.6" transform="scale(0.94)" {...draw(720, 0.9)} />
          <path d={R.finL} strokeWidth="2.6" {...draw(300, 1.15)} />
          <path d={R.finR} strokeWidth="2.6" {...draw(300, 1.15)} />
          <path d={R.nozzle} strokeWidth="2.6" {...draw(160, 1.2)} />
          <path d={R.band} strokeWidth="1.6" opacity="0.9" {...draw(120, 1.25)} />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} strokeWidth="2.6" {...draw(200, 1.1)} />
          <circle cx={R.windowIn.cx} cy={R.windowIn.cy} r={R.windowIn.r} strokeWidth="1.6" opacity="0.85" {...draw(160, 1.1)} />
          <path d="M-30 -150 L30 -150 M-36 -120 L36 -120" strokeWidth="1.4" opacity="0.5" {...draw(80, 1.3)} />
          <path d="M-38 70 L38 70 M-42 88 L42 88" strokeWidth="1.4" opacity="0.5" {...draw(90, 1.3)} />
          {/* flame drawn as dashed construction */}
          <path d={R.flame} strokeWidth="2" opacity="0.85" {...draw(260, 1.2)} />
        </g>

        {/* salmon highlight on the window rim */}
        <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill="none" stroke={P.hot} strokeWidth="2" opacity={dim * 0.9 * shimmer} />

        {/* vertical dimension */}
        <g opacity={dim} stroke={P.line} strokeWidth="1.4" fill="none" fontFamily="'Geist Mono', monospace">
          <path d="M168 -200 L168 152" />
          <path d="M156 -200 L180 -200 M156 152 L180 152" />
          <path d="M168 -200 L150 -200 M168 152 L150 152" strokeWidth="1" opacity="0.7" />
          <text x="184" y="-16" fontSize="17" fill={P.line} stroke="none" letterSpacing="2">H 320</text>
          <text x="184" y="6" fontSize="12" fill={P.dim} stroke="none" letterSpacing="1.6">240 PX</text>
        </g>

        {/* horizontal dimension */}
        <g opacity={dim} stroke={P.line} strokeWidth="1.4" fill="none" fontFamily="'Geist Mono', monospace">
          <path d="M-106 196 L106 196" />
          <path d="M-106 186 L-106 206 M106 186 L106 206" />
          <text x="-30" y="222" fontSize="15" stroke="none" fill={P.dim} letterSpacing="2">R 80</text>
        </g>

        {/* leader to the window */}
        <g opacity={dim * 0.9} stroke={P.hot} strokeWidth="1.2" fill="none">
          <path d="M-58 -78 L-140 -78 L-160 -110" />
          <circle cx="-58" cy="-78" r="3.4" fill={P.hot} />
          <text x="-236" y="-118" fontSize="13" fill={P.hot} fontFamily="'Geist Mono', monospace" letterSpacing="1.6" stroke="none">CREW 3</text>
        </g>
      </g>

      {/* corner stamp */}
      <g transform="translate(492 636)" opacity={dim}>
        <circle r="42" fill="none" stroke={P.hot} strokeWidth="1.6" />
        <text textAnchor="middle" y="-6" fontSize="15" fill={P.hot} fontFamily="'Geist Mono', monospace">REV</text>
        <text textAnchor="middle" y="18" fontSize="22" fill={P.hot} fontFamily="'Geist Mono', monospace">03</text>
      </g>

      <rect width={ART.w} height={ART.h} fill="none" stroke="#000" strokeOpacity="0.18" strokeWidth="10" />
    </svg>
  );
};
