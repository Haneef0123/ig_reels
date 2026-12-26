import React from "react";
import { ART, R, type StyleArtProps } from "./rocket";

/**
 * 00 · The base: one rocket sketched in ink on the house paper, before any style exists.
 * Motion: every stroke draws on with `p` (bottom-up order feels like someone drawing), guides fade in first.
 */
export const Sketch: React.FC<StyleArtProps> = ({ p, t }) => {
  const d = (len: number, k = 1) => ({ strokeDasharray: len, strokeDashoffset: len * (1 - Math.min(1, p * k)) });
  const guide = Math.min(1, p * 2.2);
  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="sk-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(20,20,22,.055)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={ART.w} height={ART.h} fill="#F4F2EE" />
      <rect width={ART.w} height={ART.h} fill="url(#sk-grid)" />

      <g transform={`translate(${ART.cx} ${ART.cy})`}>
        {/* construction guides */}
        <g opacity={guide * 0.55} stroke="#B9B5AC" strokeWidth="1.4" fill="none" strokeDasharray="8 9">
          <line x1="0" y1="-250" x2="0" y2="250" />
          <circle cx="0" cy="-78" r="86" />
          <circle cx="0" cy="-78" r="34" />
        </g>

        <g fill="none" stroke="#1A1A1E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d={R.body} {...d(820, 0.8)} />
          <path d={R.finL} {...d(280, 1.05)} />
          <path d={R.finR} {...d(280, 1.05)} />
          <path d={R.nozzle} {...d(170, 1.15)} />
          <path d={R.band} {...d(120, 1.25)} />
        </g>
        <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill="none" stroke="#F4A884" strokeWidth="6" {...d(200, 1.1)} />
        <circle cx={R.windowIn.cx} cy={R.windowIn.cy} r={R.windowIn.r} fill="none" stroke="#E0875F" strokeWidth="2.5" {...d(150, 1.15)} />

        {/* flame: three quick strokes */}
        <g fill="none" stroke="#1A1A1E" strokeWidth="5" strokeLinecap="round" {...d(320, 1.2)}>
          <path d="M-24,152 C-24,198 24,198 24,152" />
          <path d="M0,156 L0,196" strokeWidth="4" />
        </g>

        {/* little measurement ticks, drawn last */}
        <g opacity={Math.max(0, Math.min(1, (p - 0.7) / 0.3))} stroke="#8A8780" strokeWidth="2.4" strokeLinecap="round">
          <path d="M-146,-196 L-146,150 M-158,-196 L-134,-196 M-158,150 L-134,150" />
          <path d="M-150,176 L150,176 M-150,166 L-150,186 M150,166 L150,186" />
        </g>
      </g>

      {/* the hand that draws: a small caret at the current stroke head */}
      <circle cx={ART.cx + 44} cy={ART.cy + 176} r={5} fill="#F4A884" opacity={p < 0.99 ? 0.4 + 0.6 * Math.abs(Math.sin(t * 5)) : 0} />
    </svg>
  );
};

/**
 * Before the first word: an empty canvas, and the one prompt that fills it typing itself in.
 * The canvas is what makes the ten styles land — one sentence in, ten looks out.
 */
export const Blank: React.FC<StyleArtProps> = ({ t }) => {
  const text = "animate a rocket";
  const n = Math.min(text.length, Math.max(0, Math.floor((t - 0.45) * 13)));
  const caret = Math.sin(t * 7) > -0.2;
  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <rect width={ART.w} height={ART.h} fill="#F4F2EE" />
      <rect x="30" y="30" width={ART.w - 60} height={ART.h - 60} fill="none" stroke="#D9D6D0" strokeWidth="2" strokeDasharray="12 12" />
      <text x="72" y="86" fontFamily="'Geist Mono', monospace" fontSize="18" letterSpacing="5" fill="#B3AFA6">
        EMPTY CANVAS
      </text>
      <g transform={`translate(${ART.cx} 360)`}>
        <text textAnchor="middle" y="-46" fontFamily="'Geist Mono', monospace" fontSize="17" letterSpacing="4" fill="#A9A59C">
          PROMPT
        </text>
        <text textAnchor="middle" y="6" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="600" fontSize="40" letterSpacing="-0.02em" fill="#1A1A1E">
          {text.slice(0, n)}
          <tspan fill="#F4A884" opacity={caret ? 1 : 0.1}>|</tspan>
        </text>
        <line x1="-190" y1="40" x2="190" y2="40" stroke="#D9D6D0" strokeWidth="2" />
      </g>
    </svg>
  );
};
