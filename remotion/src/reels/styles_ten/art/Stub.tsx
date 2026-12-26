import React from "react";
import { ART, type StyleArtProps } from "./rocket";

/** Placeholder art used while a style is being built: solid wash + the bare silhouette. */
export const Stub: React.FC<StyleArtProps & { bg: string; fg: string; label?: string }> = ({ bg, fg, label }) => (
  <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <rect width={ART.w} height={ART.h} fill={bg} />
    <g transform={`translate(${ART.cx} ${ART.cy})`} fill="none" stroke={fg} strokeWidth="3">
      <path d="M0,-200 C27,-200 50,-153 50,-96 L50,94 Q50,120 26,120 L-26,120 Q-50,120 -50,94 L-50,-96 C-50,-153 -27,-200 0,-200 Z" />
      <circle cx="0" cy="-78" r="30" />
      {label ? (
        <text x="0" y="250" textAnchor="middle" fill={fg} stroke="none" fontFamily="'Geist Mono', monospace" fontSize="18" letterSpacing="3">
          {label}
        </text>
      ) : null}
    </g>
  </svg>
);
