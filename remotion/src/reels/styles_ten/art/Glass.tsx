import React from "react";
import { ART, PAL, R, type StyleArtProps } from "./rocket";

/**
 * 08 · Glass — a piece of thick frosted glass, photographed against a pastel field.
 * Motion: the specular sweep crosses the frame as `p` rises 0→.6 and then drifts on with `t`; the shards surface
 * staggered; what the glass transmits sways a few px against its rim; the caustic under it breathes.
 *
 * The material is built the way glass actually reads on camera: a bright, cool body that is *not* the same colour as
 * the field behind it, a crisp white rim, a dark far-wall line just inside that rim, and a blurred duplicate of the
 * field sliding around inside the volume.
 */

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const eOut = (k: number) => 1 - Math.pow(1 - k, 3);

/** Silhouette used for the clip, the refracted duplicates and the cast shadow. */
const HULL = `${R.body} ${R.finL} ${R.finR} ${R.nozzle}`;

/** Out-of-focus highlights: [x, y, r, opacity, warm]. Fixed, so every frame renders identically. */
const BOKEH: [number, number, number, number, boolean][] = [
  [92, 118, 42, 0.34, false],
  [478, 92, 52, 0.3, true],
  [548, 292, 24, 0.22, false],
  [62, 690, 44, 0.26, true],
  [512, 676, 28, 0.24, false],
  [172, 58, 18, 0.26, false],
];

/** Floating splinters: [x, y, scale, rotation]. */
const SHARDS: [number, number, number, number][] = [
  [148, 286, 0.86, 18],
  [458, 252, 0.62, -24],
  [430, 636, 0.48, 42],
];

const SHARD_PATH = "M0,-22 L15,-3 L2,22 L-13,3 Z";

export const Glass: React.FC<StyleArtProps> = ({ p, t }) => {
  const G = PAL.glass;
  /** The object is simply there from p > .4 — the sweep does the revealing. */
  const vis = eOut(clamp01(p / 0.4));
  /** The big sheen travels ~1080 px while p goes 0→.6, then keeps crawling while the shot holds. */
  const sweepX = -560 + 1080 * Math.pow(clamp01(p / 0.6), 1.8) + ((t * 52) % 1500);
  /** What the glass transmits shifts a few px inside the volume — the giveaway of a real thick piece. */
  const sway = Math.sin(t * 0.7) * 3.4;
  const breathe = 0.66 + 0.34 * Math.sin(t * 0.85);
  const shardIn = (i: number) => eOut(clamp01((p - 0.26 - i * 0.09) / 0.28));

  return (
    <svg viewBox={`0 0 ${ART.w} ${ART.h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        {/* ---------------- the pastel field ---------------- */}
        <linearGradient id="gl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={G.bg1} />
          <stop offset="44%" stopColor={G.bg2} />
          <stop offset="78%" stopColor={G.bg3} />
          <stop offset="100%" stopColor={G.bg3} />
        </linearGradient>
        {/* what the glass transmits: the field, but cooler — a lens, not a mirror */}
        <linearGradient id="gl-transmit" x1="-40" y1="-210" x2="46" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={G.bg1} stopOpacity="0.95" />
          <stop offset="26%" stopColor={G.bg1} stopOpacity="0.4" />
          <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="76%" stopColor={G.bg2} stopOpacity="0.6" />
          <stop offset="100%" stopColor={G.bg3} stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id="gl-bokeh">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.54" />
          <stop offset="86%" stopColor="#FFFFFF" stopOpacity="0.46" />
          <stop offset="94%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gl-bokehW">
          <stop offset="0%" stopColor={G.bg3} stopOpacity="0.95" />
          <stop offset="60%" stopColor={G.bg3} stopOpacity="0.5" />
          <stop offset="86%" stopColor={G.bg3} stopOpacity="0.4" />
          <stop offset="100%" stopColor={G.bg3} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gl-deep">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        {/* one key light from the right, a shadow side on the left: the glass gets a direction */}
        <linearGradient id="gl-side" x1="0" y1="0" x2="1" y2="0.12">
          <stop offset="0%" stopColor="#12253F" stopOpacity="0.32" />
          <stop offset="34%" stopColor="#12253F" stopOpacity="0.07" />
          <stop offset="64%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id="gl-vig" cx="48%" cy="44%" r="74%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="54%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#12253F" stopOpacity="0.3" />
        </radialGradient>

        {/* ---------------- the glass ---------------- */}
        {/* walls: bright at both edges, clearer in the middle */}
        <linearGradient id="gl-cyl" x1="-50" y1="0" x2="50" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="8%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.03" />
          <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="74%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="91%" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
        </linearGradient>
        {/* the nose is thicker, so the frost piles up toward the tip */}
        <linearGradient id="gl-milk" x1="0" y1="-210" x2="0" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="26%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="gl-fingrad" x1="0" y1="24" x2="0" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="54%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="100%" stopColor={G.bg1} stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="gl-flameShade" x1="0" y1="150" x2="0" y2={212} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="54%" stopColor="#000000" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="gl-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.68" />
          <stop offset="56%" stopColor="#FFFFFF" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gl-shard" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="54%" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="100%" stopColor={G.bg1} stopOpacity="0.55" />
        </linearGradient>

        <filter id="gl-b2" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        <filter id="gl-b3" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="gl-b6" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="gl-b14" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="gl-b26" x="-70%" y="-70%" width="240%" height="240%">
          <feGaussianBlur stdDeviation="26" />
        </filter>

        <clipPath id="gl-clip">
          <path d={HULL} />
        </clipPath>
      </defs>

      {/* ================= field ================= */}
      <rect width={ART.w} height={ART.h} fill="url(#gl-bg)" />
      <rect width={ART.w} height={ART.h} fill="#12253F" opacity="0.21" />
      <rect width={ART.w} height={ART.h} fill="url(#gl-side)" />
      <ellipse cx="566" cy="740" rx="280" ry="240" fill="url(#gl-deep)" />

      {/* bokeh — kept to the corners so the object sits against a clean field */}
      <g>
        {BOKEH.map(([x, y, r, o, warm], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={warm ? "url(#gl-bokehW)" : "url(#gl-bokeh)"} opacity={o} />
        ))}
        <circle cx="548" cy="292" r="24" fill="none" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.3" />
        <circle cx="62" cy="690" r="43" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.2" />
      </g>

      {/* caustic pool under the object */}
      <g opacity={0.5 + 0.3 * breathe}>
        <ellipse cx="300" cy="670" rx="120" ry="22" fill="#FFFFFF" opacity="0.6" filter="url(#gl-b14)" />
        <ellipse cx="292" cy="664" rx="56" ry="10" fill="#FFF1E2" opacity="0.8" filter="url(#gl-b6)" />
        <path d="M206 682 C244 670 268 692 302 681 C336 670 364 690 398 676" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.34" filter="url(#gl-b3)" />
        <path d="M222 692 C258 683 284 699 318 690 C344 683 366 693 388 687" fill="none" stroke="#FFFFFF" strokeWidth="1.3" opacity="0.2" filter="url(#gl-b3)" />
      </g>

      {/* the field bends under the glass: a cast shadow and two tinted refractions */}
      <g>
        <ellipse cx="330" cy="654" rx="186" ry="46" fill="#12253F" opacity={0.16 * vis} filter="url(#gl-b26)" />
        <path d={HULL} fill="#12253F" opacity={0.3 * vis} transform="translate(16 34) scale(1.01)" filter="url(#gl-b14)" />
        <path d={HULL} fill={G.bg1} opacity={0.5 * vis} transform={`translate(${22 + sway} 20)`} filter="url(#gl-b14)" />
        <path d={HULL} fill={G.bg3} opacity={0.4 * vis} transform={`translate(${-16 + sway} 30)`} filter="url(#gl-b14)" />
      </g>

      {/* ================= the rocket, as glass ================= */}
      <g transform={`translate(${ART.cx} ${ART.cy}) scale(${1 + 0.035 * (1 - vis)})`} opacity={vis}>
        <g clipPath="url(#gl-clip)">
          {/* 1 · the body: a cool refracting volume, not a coat of white paint */}
          <rect x="-200" y="-320" width="400" height="640" fill="url(#gl-transmit)" />

          {/* 2 · the field blurred inside the volume, shifted against the rim */}
          <g filter="url(#gl-b14)" opacity="0.26" transform={`translate(${34 + sway} 26)`}>
            <rect x="-190" y="-310" width="380" height="620" fill="url(#gl-bg)" />
          </g>
          <g filter="url(#gl-b14)" opacity="0.34" transform={`translate(${-24 + sway} -8)`}>
            <ellipse cx="0" cy="-120" rx="90" ry="110" fill={G.bg1} />
          </g>
          {/* frost over the transmitted image: this is the frost, so it goes on last */}
          <rect x="-200" y="-320" width="400" height="640" fill="#FFFFFF" opacity="0.22" />
          <rect x="-52" y="-210" width="104" height="350" fill="url(#gl-milk)" />
          {/* a warm bounce only at the very bottom, from the flame */}
          <ellipse cx="0" cy="112" rx="46" ry="22" fill={G.bg3} opacity="0.45" filter="url(#gl-b14)" />

          {/* the field behind, magnified: what a lens does, and the clearest single cue that this is glass */}
          <g opacity="0.5">
            <circle cx={-14 + sway} cy="-104" r="72" fill="url(#gl-bokeh)" />
            <circle cx={34 + sway} cy="26" r="48" fill="url(#gl-bokehW)" />
            <circle cx={-26 + sway} cy="74" r="30" fill="url(#gl-bokeh)" opacity="0.8" />
          </g>

          {/* studio reflections: hard-edged shapes, which is what makes glass read as a solid surface */}
          <g filter="url(#gl-b2)">
            <path d="M-39,-158 L-4,-194 L14,-181 L-23,-142 Z" fill="#FFFFFF" opacity="0.6" />
            <path d="M-31,-96 L-13,-104 L-13,64 L-31,72 Z" fill="#FFFFFF" opacity="0.26" />
            <path d="M17,42 L32,36 L32,102 L17,110 Z" fill="#FFFFFF" opacity="0.2" />
            <path d="M-43,96 L-30,92 L-30,120 L-43,120 Z" fill="#FFFFFF" opacity="0.3" />
          </g>

          {/* 3 · the far wall, seen through the material: a dark refraction line inside the bright rim */}
          <g fill="none" stroke="#16283F" opacity="0.34" filter="url(#gl-b2)">
            <path d={R.body} strokeWidth="3.4" transform="translate(-9 -11) scale(0.95)" />
            <path d={R.finL} strokeWidth="2.6" transform="translate(-8 -10) scale(0.94)" opacity="0.6" />
            <path d={R.finR} strokeWidth="2.6" transform="translate(-10 -10) scale(0.94)" opacity="0.6" />
            <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} strokeWidth="2.8" transform="translate(-7 -8)" opacity="0.8" />
          </g>

          {/* 4 · the walls of the cylinder */}
          <rect x="-50" y="-210" width="100" height="345" fill="url(#gl-cyl)" />
          <g filter="url(#gl-b2)">
            <path d="M-47,-96 L-47,86" stroke={G.bg1} strokeWidth="4" opacity="0.6" fill="none" />
            <path d="M47,-96 L47,80" stroke="#FFFFFF" strokeWidth="3.4" opacity="0.95" fill="none" />
            {/* a soft window reflection down the front-left: the surface, not the substance */}
            <path d="M-30,-166 C-34,-112 -29,16 -31,90" stroke="#FFFFFF" strokeWidth="11" opacity="0.42" fill="none" />
            <path d="M-15,-190 C-18,-150 -14,-120 -15,-100" stroke="#FFFFFF" strokeWidth="4.5" opacity="0.7" fill="none" />
            {/* thickness at the tail: a bright lip above the bottom edge */}
            <path d="M-42,104 Q0,116 42,104" stroke="#FFFFFF" strokeWidth="3" opacity="0.6" fill="none" />
          </g>

          {/* 5 · internal refraction lines — asymmetric, so it reads as a cast piece */}
          <g filter="url(#gl-b2)">
            <path d="M-34,-104 L-34,88" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.3" fill="none" />
            <path d="M30,-72 L30,76" stroke={G.bg1} strokeWidth="3.2" opacity="0.45" fill="none" />
            <path d="M44,-44 L44,40" stroke={G.bg3} strokeWidth="3" opacity="0.45" fill="none" />
          </g>

          {/* 6 · shoulder seam, fins, nozzle */}
          <path d="M-49,-96 Q0,-86 49,-96" fill="none" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.55" />
          <path d={R.finL} fill="#FFFFFF" opacity="0.36" />
          <path d={R.finR} fill="#FFFFFF" opacity="0.36" />
          <path d={R.finL} fill={G.bg1} opacity="0.58" />
          <path d={R.finR} fill={G.bg1} opacity="0.58" />
          <path d={R.finL} fill="url(#gl-fingrad)" />
          <path d={R.finR} fill="url(#gl-fingrad)" />
          <path d={R.finL} fill="none" stroke="#16283F" strokeWidth="2.8" opacity="0.28" filter="url(#gl-b2)" transform="translate(-6 -6)" />
          <path d={R.finR} fill="none" stroke="#16283F" strokeWidth="2.8" opacity="0.28" filter="url(#gl-b2)" transform="translate(-6 -6)" />
          <path d={R.finL} fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.95" />
          <path d={R.finR} fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
          <path d={R.nozzle} fill="#FFFFFF" opacity="0.3" />
          <path d={R.nozzle} fill={G.bg3} opacity="0.28" />
          <path d="M-30,126 L30,126 L27,148 L-27,148 Z" fill="#16283F" opacity="0.14" />
          <path d="M-33,124 L33,124" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.5" fill="none" />

          {/* 7 · the window: a porthole, the coldest, clearest part of the glass */}
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill={G.bg1} opacity="0.95" />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r - 7} fill={G.bg1} />
          <circle cx={R.window.cx + 3} cy={R.window.cy + 4} r={R.window.r - 7} fill="#000000" opacity="0.1" />
          <path d={`M${R.window.cx - 20} ${R.window.cy + 12} A 22 22 0 0 0 ${R.window.cx + 14} ${R.window.cy + 17}`} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.85" />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r - 7} fill="none" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.4" />
          <path d={`M${-R.window.r + 9} ${R.window.cy - 16} A ${R.window.r - 9} ${R.window.r - 9} 0 0 1 ${R.window.cx - 12} ${R.window.cy - R.window.r + 6}`} fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" opacity="0.95" />
          <circle cx={R.window.cx - 17} cy={R.window.cy - 19} r="4.4" fill="#FFFFFF" opacity="0.95" />

          {/* 8 · band + throat rings */}
          <rect x="-50" y="34" width="100" height="18" fill="#16283F" opacity="0.05" />
          <path d="M-50,34 L50,34 M-50,52 L50,52" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.65" fill="none" />
          <path d="M-32,132 L32,132 M-31,142 L31,142" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.4" fill="none" />
        </g>

        {/* ---- rims: a contact edge, a soft bloom, then the crisp 2 px highlight ---- */}
        <g fill="none" stroke="#16283F" strokeWidth="3.4" opacity="0.18" transform="translate(2.5 2.5)" filter="url(#gl-b2)">
          <path d={R.body} />
          <path d={R.finL} />
          <path d={R.finR} />
          <path d={R.nozzle} />
        </g>
        {/* the shadow side of the wall: a dark contour peeking out on the left, so the object still cuts at 250 px */}
        <g fill="none" stroke="#2E4A6E" strokeWidth="2.6" opacity="0.32" transform="translate(-1.6 -1)" filter="url(#gl-b2)">
          <path d={R.body} />
          <path d={R.finL} />
          <path d={R.finR} />
          <path d={R.nozzle} />
        </g>
        <g fill="none" stroke="#FFFFFF" filter="url(#gl-b6)" opacity="0.55">
          <path d={R.body} strokeWidth="9" />
          <path d={R.finL} strokeWidth="7" />
          <path d={R.finR} strokeWidth="7" />
          <path d={R.nozzle} strokeWidth="5" />
        </g>
        <g fill="none" stroke={G.edge} strokeLinejoin="round" opacity="0.95">
          <path d={R.body} strokeWidth="2.1" />
          <path d={R.finL} strokeWidth="1.8" opacity="0.9" />
          <path d={R.finR} strokeWidth="1.8" opacity="0.9" />
          <path d={R.nozzle} strokeWidth="1.6" opacity="0.95" />
          <path d={R.band} strokeWidth="1.2" opacity="0.45" />
          <circle cx={R.window.cx} cy={R.window.cy} r={R.window.r} strokeWidth="2.1" />
        </g>

        {/* hot spots on the corners that catch the key light */}
        <g fill="#FFFFFF">
          <ellipse cx="-7" cy="-193" rx="7.5" ry="3.2" opacity="0.95" transform="rotate(-30 -7 -193)" />
          <ellipse cx="-22" cy="-104" rx="3.2" ry="7" opacity="0.6" transform="rotate(16 -22 -104)" />
          <ellipse cx="22" cy="-92" rx="2.2" ry="5" opacity="0.4" transform="rotate(-16 22 -92)" />
          <path d="M-104,148 L-97,145 L-100,161 Z" opacity="0.7" />
          <path d="M100,152 L105,154 L101,166 Z" opacity="0.45" />
        </g>

        {/* flame: the one warm note — salmon glass over the cool body */}
        <g filter="url(#gl-b14)" opacity="0.85">
          <path d={R.flame} fill={PAL.blueprint.hot} transform="translate(0 152) scale(1.3) translate(0 -152)" />
        </g>
        <path d={R.flame} fill={PAL.blueprint.hot} />
        <path d={R.flame} fill="url(#gl-flameShade)" />
        <path d={R.flameIn} fill={PAL.glass.bg3} opacity="0.9" />
        <ellipse cx="0" cy="188" rx="5.5" ry="12" fill="#FFFFFF" opacity="0.95" filter="url(#gl-b2)" />
        <path d={R.flame} fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" opacity="0.95" />
        <ellipse cx="0" cy="194" rx="2.4" ry="5" fill="#FFFFFF" opacity="0.9" filter="url(#gl-b2)" />
      </g>

      {/* out-of-focus highlights in front of the object — depth of field */}
      <g>
        <circle cx="524" cy="86" r="54" fill="url(#gl-bokeh)" opacity="0.12" />
        <circle cx="40" cy="736" r="64" fill="url(#gl-bokeh)" opacity="0.1" />
      </g>

      {/* ---- floating splinters ---- */}
      {SHARDS.map(([x, y, s, rot], i) => {
        const k = shardIn(i);
        const dx = Math.sin(t * 0.7 + i * 1.9) * 5;
        const dy = Math.cos(t * 0.55 + i * 1.3) * 6;
        return (
          <g
            key={i}
            opacity={k}
            transform={`translate(${x + dx} ${y + dy}) rotate(${rot + Math.sin(t * 0.6 + i) * 7}) scale(${s * (0.6 + 0.4 * k)})`}
          >
            <path d={SHARD_PATH} fill="none" stroke="#FFFFFF" strokeWidth="7" opacity="0.3" filter="url(#gl-b6)" />
            <path d={SHARD_PATH} fill="url(#gl-shard)" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" opacity="0.95" />
            <path d="M0,-18 L11,-3 L1,13" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.85" />
          </g>
        );
      })}

      {/* ---- the diagonal specular sweep, over everything ---- */}
      <g transform="rotate(-21 300 380)" opacity="0.5">
        <rect x={sweepX} y="-620" width="210" height="1900" fill="url(#gl-sweep)" />
      </g>
      <g transform="rotate(-21 300 380)" opacity="0.4">
        <rect x={sweepX + 152} y="-620" width="30" height="1900" fill="url(#gl-sweep)" />
      </g>

      {/* photographic falloff */}
      <rect width={ART.w} height={ART.h} fill="url(#gl-vig)" />
    </svg>
  );
};
