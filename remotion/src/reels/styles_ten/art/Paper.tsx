import React from "react";
import { ART, PAL, R, type StyleArtProps } from "./rocket";

/**
 * 02 · Paper cut-out — warm card stock: a hand-cut sun, two flat clouds, three wavy hills, and the rocket
 * assembled out of separate paper pieces (each with its own drop shadow and a hair of rotation).
 * Motion: pieces slide in and settle, staggered by index; hills push up from below; the sun rises.
 * Idle: every layer bobs on its own tiny amplitude (parallax) and the flame flickers.
 */

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

/** Hand-cut disc: the radius wobbles a touch so the edge never looks compass-drawn. */
const cutDisc = (cx: number, cy: number, r: number, wob = 2.6, n = 48) => {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r + Math.sin(i * 2.3) * wob * 0.6 + Math.sin(i * 1.1 + 1.7) * wob * 0.4;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
};

const SUN = cutDisc(429, 236, 62, 1.4);
const SUN_BACK = cutDisc(431, 240, 64, 1.4);

/** Three overlapping hill bands, back to front. Fills are palette tones, never gradients. */
const HILLS = [
  {
    d: "M-40 800 L-40 604 C40 572 100 612 186 592 C272 572 328 536 404 558 C478 578 532 602 640 568 L640 800 Z",
    fill: PAL.paper.a,
  },
  {
    d: "M-40 800 L-40 668 C48 634 112 668 196 650 C280 632 338 604 412 626 C486 648 556 660 640 634 L640 800 Z",
    fill: PAL.paper.d,
  },
  {
    d: "M-40 800 L-40 722 C56 690 134 718 218 702 C302 686 378 670 450 690 C524 710 590 714 640 698 L640 800 Z",
    fill: PAL.paper.b,
  },
] as const;

export const Paper: React.FC<StyleArtProps> = ({ p, t }) => {
  const P = PAL.paper;

  /** Settle progress for piece `i`: pieces arrive bottom-first, each with its own little overshoot-free slide. */
  const piece = (i: number, rot: number, content: React.ReactNode) => {
    const k = easeOut(clamp01((p - i * 0.055) / 0.5));
    const rest = 1 - k;
    const dx = (i % 2 === 0 ? -1 : 1) * 21 * rest;
    const dy = 26 * rest;
    const r = rot + (i % 2 === 0 ? -1 : 1) * 3.6 * rest;
    return (
      <g
        key={i}
        transform={`translate(${dx.toFixed(2)} ${dy.toFixed(2)}) rotate(${r.toFixed(2)})`}
        opacity={clamp01(k * 1.5)}
        filter="url(#pp-sh)"
      >
        {content}
      </g>
    );
  };

  const bob = (amp: number, speed: number, phase: number) => Math.sin(t * speed + phase) * amp;

  const cloud = (i: number, x: number, y: number, s: number, delay: number, fill: string) => {
    const k = easeOut(clamp01((p - delay) / 0.55));
    const shapes = (
      <>
        <rect x="-52" y="-18" width="104" height="18" rx="9" />
        <circle cx="-27" cy="-25" r="17" />
        <circle cx="-2" cy="-35" r="24" />
        <circle cx="27" cy="-23" r="16" />
      </>
    );
    return (
      <g
        key={i}
        transform={`translate(${x} ${(y + bob(3.2, 0.55, i * 2.4)).toFixed(2)}) translate(${((1 - k) * (i % 2 === 0 ? -80 : 80)).toFixed(1)} 0) scale(${s})`}
        opacity={clamp01(k * 1.4)}
      >
        <g transform="translate(3 6)" fill={P.c} opacity="0.24">
          {shapes}
        </g>
        <g fill={fill}>{shapes}</g>
      </g>
    );
  };

  const sunK = easeOut(clamp01((p - 0.04) / 0.55));
  const sparkK = easeOut(clamp01((p - 0.52) / 0.4));

  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <filter id="pp-sh" x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#7A3E24" floodOpacity="0.26" />
        </filter>
        <filter id="pp-sh-soft" x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#7A3E24" floodOpacity="0.2" />
        </filter>
        <pattern id="pp-grain" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="7" r="1" fill="#7A3E24" opacity="0.05" />
          <circle cx="17" cy="19" r="1.2" fill="#FFFFFF" opacity="0.09" />
          <circle cx="21" cy="4" r="0.8" fill="#7A3E24" opacity="0.045" />
          <circle cx="11" cy="14" r="0.7" fill="#FFFFFF" opacity="0.06" />
        </pattern>
      </defs>

      <rect width={ART.w} height={ART.h} fill={P.bg} />

      {/* sun — a hand-cut card disc with a slightly offset backing card */}
      <g
        transform={`translate(0 ${((1 - sunK) * 210 + bob(2.4, 0.6, 1.2)).toFixed(2)})`}
        filter="url(#pp-sh-soft)"
      >
        <path d={SUN_BACK} fill={P.c} opacity="0.42" />
        <path d={SUN} fill={P.sun} />
      </g>

      {/* two flat clouds */}
      {cloud(0, 150, 306, 1, 0.1, "#FFFDF8")}
      {cloud(1, 468, 382, 0.72, 0.18, "#FFFDF8")}

      {/* hills, back to front */}
      {HILLS.map((h, i) => {
        const k = easeOut(clamp01((p - 0.06 * i) / 0.62));
        const y = (1 - k) * 130 + bob(1 + i * 0.7, 0.6 + i * 0.09, i * 1.9 + 0.5);
        return (
          <g key={i} transform={`translate(0 ${y.toFixed(2)})`}>
            <path d={h.d} fill="#000000" opacity="0.07" transform="translate(0 8)" />
            <path d={h.d} fill={h.fill} />
            <path d={h.d} fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2.4" />
          </g>
        );
      })}

      {/* confetti sparks, dropped in late */}
      <g opacity={sparkK}>
        {([
          [126, 372, 0.85, P.c, -14],
          [492, 448, 0.7, P.d, 12],
          [176, 196, 0.62, P.d, 24],
        ] as const).map(([x, y, s, fill, rot], i) => (
          <g key={i} transform={`translate(${x} ${(y + bob(2, 0.8, i * 2)).toFixed(2)}) rotate(${rot}) scale(${s})`}>
            <path d={R.star} fill="#000" opacity="0.1" transform="translate(0 5)" />
            <path d={R.star} fill={fill} />
          </g>
        ))}
      </g>

      {/* rocket, cut from seven cards */}
      <g
        transform={`translate(${ART.cx} ${(
          ART.cy -
          14 +
          4 * Math.sin(t * 1.1) -
          9 * (1 - easeOut(clamp01(p / 0.55)))
        ).toFixed(2)})`}
      >
        {/* flame (index 0) */}
        {piece(
          0,
          0.9,
          <g transform={`translate(0 152) rotate(${(Math.sin(t * 6.4) * 1.6).toFixed(2)}) scale(1 ${(1 + Math.sin(t * 8.1) * 0.05).toFixed(3)}) translate(0 -152)`}>
            <path d={R.flame} fill={P.b} transform="translate(0 152) scale(1.4) translate(0 -152)" />
            <path d="M0 176 C-19 185 -13 206 0 224 C13 206 19 185 0 176 Z" fill={P.sun} />
            <path d="M0 186 C-9 192 -6 203 0 212 C6 203 9 192 0 186 Z" fill="#FFF7EC" opacity="0.95" />
          </g>,
        )}

        {/* nozzle */}
        {piece(1, -0.8, <path d={R.nozzle} fill={P.c} />)}

        {/* fins, each a card with an inset second card */}
        {piece(
          2,
          1.4,
          <>
            <path d={R.finL} fill={P.b} />
            <path d={R.finL} fill={P.c} transform="translate(-78 112) scale(0.6) translate(78 -112)" />
          </>,
        )}
        {piece(
          3,
          -1.4,
          <>
            <path d={R.finR} fill={P.b} />
            <path d={R.finR} fill={P.c} transform="translate(78 112) scale(0.6) translate(-78 -112)" />
          </>,
        )}

        {/* dark body card behind the nose/tank seam so the hand-cut gap reads as a layer */}
        {piece(4, 0.2, <path d={R.body} fill={P.c} />)}

        {/* tank then nose */}
        {piece(5, 0.7, <path d={R.tank} fill={P.a} />)}
        {piece(6, -1.1, <path d={R.nose} fill={P.b} />)}

        {/* band with two rivets */}
        {piece(
          7,
          -0.5,
          <>
            <path d={R.band} fill={P.c} />
            <circle cx="-34" cy="43" r="3" fill={P.bg} opacity="0.85" />
            <circle cx="34" cy="43" r="3" fill={P.bg} opacity="0.85" />
          </>,
        )}

        {/* window: ring + glass arrive as one card so they never drift apart */}
        {piece(
          8,
          0.9,
          <>
            <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill={P.d} />
            <circle cx={R.windowIn.cx} cy={R.windowIn.cy} r={R.windowIn.r} fill={P.bg} />
            <circle cx={R.windowIn.cx} cy={R.windowIn.cy} r={R.windowIn.r} fill="none" stroke={P.c} strokeWidth="2" opacity="0.3" />
            <ellipse cx="-6" cy="-85" rx="7" ry="11" fill="#FFFFFF" opacity="0.9" transform="rotate(-30 -6 -85)" />
          </>,
        )}
      </g>

      {/* paper grain over the whole sheet */}
      <rect width={ART.w} height={ART.h} fill="url(#pp-grain)" />
    </svg>
  );
};
