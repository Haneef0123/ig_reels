import React from "react";
import { ART, PAL, R, type StyleArtProps } from "./rocket";

/**
 * 09 · Notebook doodle — a page torn out of a meeting.
 * Motion: ballpoint strokes draw on in the order a hand would draw them (body, fins, window, flame, extras) by
 * keying stroke-dash offsets to `p`; at rest the whole drawing breathes on a tiny pen wobble and one star twinkles.
 */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** Progress of one stroke inside its own slice of `p`. */
const seg = (a: number, b: number, p: number) => clamp01((p - a) / (b - a));

const EDGE = 492; // right edge of the page (the reel crops at ~514, so this stays visible)

export const Notebook: React.FC<StyleArtProps> = ({ p, t }) => {
  const P = PAL.notebook;
  /** A pen never draws a perfectly even line: strokes start quick, then settle. Hidden until they start, so a
   *  zero-length dash cannot leave a round-cap dot behind on the page. */
  const draw = (a: number, b: number) => {
    const k = 1 - Math.pow(1 - seg(a, b, p), 2);
    return {
      pathLength: 100,
      strokeDasharray: "100 100",
      strokeDashoffset: 100 * (1 - k),
      visibility: (k > 0 ? "visible" : "hidden") as "visible" | "hidden",
    };
  };
  const hatch = seg(0.5, 0.74, p);
  const extras = seg(0.6, 1, p);
  const twinkle = 0.86 + 0.16 * Math.sin(t * 2.4);
  /** The page is never quite still in your hand. */
  const wob = `rotate(${Math.sin(t * 0.9) * 0.2} ${ART.cx} ${ART.cy}) translate(${Math.sin(t * 1.3) * 0.45} ${Math.cos(t * 1.1) * 0.45})`;

  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <clipPath id="nb-bodyclip">
          <path d={R.body} />
        </clipPath>
        <clipPath id="nb-tankclip">
          <path d="M-50,-44 L-8,-44 C-6,10 -22,72 -32,120 L-50,120 Z" />
        </clipPath>
        <clipPath id="nb-flameclip">
          <path d={R.flame} />
        </clipPath>
        {/* ballpoint hatching is never a clean screen */}
        <pattern id="nb-hatch" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1="0" y1="0" x2="0" y2="11" stroke={P.pen2} strokeWidth="1.4" />
        </pattern>
        <linearGradient id="nb-page" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor={P.paper} />
          <stop offset="58%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={P.paper} />
        </linearGradient>
        <linearGradient id="nb-edge" x1={EDGE - 12} y1="0" x2={EDGE + 12} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="72%" stopColor="#000000" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
        </linearGradient>
        <filter id="nb-smudge" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="nb-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" result="n" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        {/* no line in this drawing is straight */}
        <filter id="nb-wob" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.014 0.02" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      {/* ================= the page ================= */}
      <rect width={ART.w} height={ART.h} fill={P.paper} />
      <rect width={EDGE} height={ART.h} fill="url(#nb-page)" />
      <rect width={EDGE} height={ART.h} filter="url(#nb-grain)" opacity="0.05" />

      {/* rules, then the margin */}
      <g stroke={P.rule} strokeWidth="1.4" opacity="0.85">
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1="0" y1={64 + i * 46} x2={EDGE} y2={64 + i * 46} />
        ))}
      </g>
      <g>
        <line x1="126" y1="0" x2="126" y2={ART.h} stroke={P.margin} strokeWidth="1.7" opacity="0.85" />
        <line x1="133" y1="0" x2="133" y2={ART.h} stroke={P.margin} strokeWidth="0.8" opacity="0.35" />
      </g>

      {/* pale pencil dirt: a thumb smudge, an eraser rub, a few ghost strokes */}
      <g filter="url(#nb-smudge)">
        <ellipse cx="206" cy="556" rx="86" ry="26" fill={P.smudge} opacity="0.3" transform="rotate(-7 206 556)" />
        <ellipse cx="438" cy="712" rx="58" ry="18" fill={P.smudge} opacity="0.26" transform="rotate(11 438 712)" />
        <ellipse cx="164" cy="676" rx="46" ry="22" fill={P.smudge} opacity="0.2" />
        <ellipse cx="352" cy="146" rx="70" ry="20" fill={P.smudge} opacity="0.16" transform="rotate(-4 352 146)" />
      </g>
      <g stroke={P.smudge} strokeWidth="2" opacity="0.5" fill="none" strokeLinecap="round">
        <path d="M324 88 q22 -6 40 2 t36 0" />
        <path d="M330 100 q18 -5 34 1" />
      </g>

      {/* the page edge: a stack, a shadow, the desk */}
      <g>
        <rect x={EDGE} y="0" width={ART.w - EDGE} height={ART.h} fill={P.smudge} opacity="0.15" />
        <rect x={EDGE} y="0" width={ART.w - EDGE} height={ART.h} fill="#FFFFFF" opacity="0.2" />
        <rect x={EDGE - 3} y="0" width="26" height={ART.h} fill="url(#nb-edge)" />
        <rect x={EDGE} y="4" width="4" height={ART.h - 8} fill="#FFFFFF" opacity="0.85" />
        <rect x={EDGE + 5} y="8" width="3" height={ART.h - 16} fill="#FFFFFF" opacity="0.55" />
        <rect x={EDGE + 8} y="12" width="3" height={ART.h - 24} fill={P.smudge} opacity="0.9" />
      </g>

      {/* ================= the doodle ================= */}
      <g transform={wob} filter="url(#nb-wob)">
        <g transform={`translate(${ART.cx} ${ART.cy})`} fill="none" stroke={P.pen} strokeLinecap="round" strokeLinejoin="round">
          {/* body, gone over twice the way a real hand does */}
          <path d={R.body} strokeWidth="3.4" {...draw(0.02, 0.26)} />
          <path d={R.body} strokeWidth="1.4" opacity="0.45" transform="translate(1.5 1.1)" {...draw(0.05, 0.29)} />

          {/* band */}
          <path d="M-50,34 L50,34 M-50,52 L50,52" strokeWidth="2" {...draw(0.2, 0.3)} />

          {/* fins */}
          <path d={R.finL} strokeWidth="2.8" {...draw(0.23, 0.35)} />
          <path d={R.finR} strokeWidth="2.8" {...draw(0.27, 0.39)} />
          <path d="M-96,146 L-96,162 M95,148 L95,164" strokeWidth="1.4" opacity="0.6" {...draw(0.34, 0.42)} />

          {/* nozzle + throat */}
          <path d={R.nozzle} strokeWidth="2.6" {...draw(0.36, 0.44)} />
          <path d="M-31,132 L31,132 M-30,142 L30,142" strokeWidth="1.4" opacity="0.65" {...draw(0.4, 0.47)} />

          {/* window, with the classic ballpoint shade in its lower half */}
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} strokeWidth="2.8" {...draw(0.4, 0.52)} />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r - 8} strokeWidth="1.5" opacity="0.7" {...draw(0.44, 0.55)} />
          <path d="M-20,-66 L-8,-58 M-16,-72 L4,-60 M-12,-80 L12,-66" strokeWidth="1.4" stroke={P.pen2} opacity="0.8" {...draw(0.5, 0.6)} />

          {/* body hatching, lower-left of the tank only — shading, not a fill */}
          <g clipPath="url(#nb-bodyclip)">
            <g clipPath="url(#nb-tankclip)">
              <rect x="-60" y="-50" width="84" height="176" fill="url(#nb-hatch)" opacity={hatch * 0.6} />
            </g>
          </g>
          {/* a few diagonal ticks inside the nose, like a highlight someone started */}
          <path d="M-34,-160 L-22,-146 M-30,-172 L-14,-152 M-26,-184 L-8,-162" strokeWidth="1.5" stroke={P.pen2} opacity={0.5 * hatch} />

          {/* flame: outline, inner line, a scribbled core, two heat ticks */}
          <path d={R.flame} strokeWidth="2.6" {...draw(0.56, 0.68)} />
          <path d={R.flameIn} strokeWidth="1.6" opacity="0.8" {...draw(0.6, 0.7)} />
          <g clipPath="url(#nb-flameclip)" opacity={hatch * 0.5}>
            <path d="M-30,160 L30,160 M-34,172 L34,172 M-34,184 L34,184 M-30,196 L30,196" stroke={P.pen2} strokeWidth="1.4" />
          </g>
          <path d="M-40,168 L-50,162 M-42,180 L-52,178 M40,170 L50,164" strokeWidth="1.6" opacity="0.7" {...draw(0.64, 0.73)} />
        </g>

        {/* ---- extras: the things you draw around it ---- */}
        <g fill="none" stroke={P.pen} strokeLinecap="round" strokeLinejoin="round">
          {/* dashed trajectory + arrowhead */}
          <g opacity={extras}>
            <path
              d="M166,704 C130,574 136,398 196,284"
              strokeWidth="2"
              strokeDasharray="10 11"
              strokeDashoffset={40 * (1 - seg(0.6, 0.8, p))}
              opacity="0.85"
            />
            <path d="M196,284 L180,296 M196,284 L195,304" strokeWidth="2.4" opacity={seg(0.76, 0.84, p)} />
          </g>

          {/* two stars */}
          <g transform={`translate(146 332) rotate(-8)`} opacity={extras}>
            <path d={R.star} strokeWidth="2.2" transform="scale(1.06)" {...draw(0.68, 0.8)} />
          </g>
          <g transform={`translate(452 296) rotate(6) scale(${twinkle})`} opacity={extras}>
            <path d={R.star} strokeWidth="2.2" stroke={P.pen2} {...draw(0.7, 0.82)} />
            <path d={R.star} fill={P.pen2} opacity="0.55" transform="scale(0.62)" />
          </g>

          {/* a small cumulus, drawn in one go */}
          <g transform="translate(424 172) scale(0.88)" opacity={extras}>
            <path
              d="M-60,20 C-78,20 -80,-2 -62,-6 C-64,-26 -40,-34 -26,-22 C-20,-42 10,-44 16,-24 C34,-34 54,-20 48,-2 C64,0 66,20 48,20 Z"
              strokeWidth="2.4"
              {...draw(0.66, 0.82)}
            />
            <path d="M-40,6 C-28,2 -14,2 -2,6 M8,4 C20,0 30,0 38,4" strokeWidth="1.4" opacity="0.55" {...draw(0.76, 0.86)} />
          </g>

          {/* "!!" above the nose, drawn as tapered strokes + dots, never typeset */}
          <g transform="translate(354 246) rotate(6)" fill={P.pen}>
            <path d="M0,-40 C-1,-24 -2,-15 -3,-6" strokeWidth="4" {...draw(0.74, 0.83)} />
            <circle cx="-3.4" cy="2.6" r="2.8" opacity={seg(0.82, 0.87, p)} stroke="none" />
            <path d="M20,-40 C19,-24 18,-15 17,-6" strokeWidth="4" {...draw(0.77, 0.86)} />
            <circle cx="16.6" cy="2.6" r="2.8" opacity={seg(0.85, 0.9, p)} stroke="none" />
          </g>

          {/* corner box: the note you actually wrote in the meeting — strokes, not letters */}
          <g opacity={seg(0.78, 0.9, p)}>
            <path
              d="M412,612 Q408,606 417,606 L480,608 Q487,608 486,616 L484,664 Q484,671 476,670 L418,668 Q411,668 412,660 Z"
              strokeWidth="2.4"
            />
            <path d="M415,614 L483,616" strokeWidth="1.2" opacity="0.4" />
            <path d="M420,628 q5 -5 10 0 t10 0 t10 0 t10 0 t10 0" strokeWidth="1.7" stroke={P.pen2} />
            <path d="M420,642 q5 -5 10 0 t10 0 t10 0 t10 0" strokeWidth="1.7" stroke={P.pen2} />
            <path d="M420,656 q5 -5 10 0 t10 0 t6 0" strokeWidth="1.7" stroke={P.pen2} />
          </g>

          {/* underline under the whole thought */}
          <path d="M416,680 q20 -4 44 -1 t34 -1" strokeWidth="1.6" opacity={0.4 * seg(0.85, 0.95, p)} />
        </g>
      </g>
    </svg>
  );
};
