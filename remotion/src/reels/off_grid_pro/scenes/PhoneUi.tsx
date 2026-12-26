import React from "react";
import { C, DISPLAY, MONO, abs } from "../../../theme/lib";

/**
 * The phone and the app's own UI, drawn in the house palette — a spec'd device, never a screenshot.
 * Everything is a pure function of its props; scenes animate by transforming these wrappers.
 *
 * The phone is a 9:19.5 slab inside a cropping window (`cut`), so a settled frame stops above the footer while the
 * device still reads as continuing past the edge. Screen content sits in the slab's own coordinate space, so it
 * rotates with the device; the composer is positioned from `cut` so it is always visible inside the window.
 */

export const SCREEN = "#100F0E";
export const SLATE = "#1B1917";
export const SLATE_LINE = "#332E29";
export const CREAM = "#F5EFEA";
export const DIM = "#8A8780";

export const ChipMark: React.FC<{ size: number; color?: string; weight?: number }> = ({ size, color = C.peachInk, weight = 9 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <g stroke={color} strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d="M34 14h32l20 20v32l-20 20H34L14 66V34z" />
      <path d="M4 34h10M4 50h10M4 66h10M86 34h10M86 50h10M86 66h10" />
      <path d="M40 40h14l6 6v14H40z" fill={color} stroke="none" />
    </g>
  </svg>
);

export const Plane: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = CREAM }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
  </svg>
);

export const Check: React.FC<{ size?: number; color?: string }> = ({ size = 30, color = C.green }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 13l5 5L20 6" />
  </svg>
);

export const GlobeOff: React.FC<{ size?: number; color?: string }> = ({ size = 34, color = C.peachD }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c3 3.6 3 14.4 0 18M12 3c-3 3.6-3 14.4 0 18" />
    <path d="M4 4l16 16" stroke={C.ink} strokeWidth={2.8} />
  </svg>
);

export const Person: React.FC<{ size?: number; color?: string }> = ({ size = 34, color = C.peachD }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
  </svg>
);

export const Coin: React.FC<{ size?: number; color?: string }> = ({ size = 34, color = C.peachD }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 6v12M9.4 8.6h4a2.2 2.2 0 0 1 0 4.4h-2.8a2.2 2.2 0 0 0 0 4.4h4.4" />
  </svg>
);

export const ArrowDl: React.FC<{ size?: number; color?: string }> = ({ size = 34, color = C.greenT }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

/** iOS status bar: 9:41, the airplane glyph, battery. */
export const StatusBar: React.FC<{ plane?: boolean; size?: number }> = ({ plane = true, size = 22 }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 30px 0", fontFamily: DISPLAY, fontWeight: 700, fontSize: size, color: CREAM }}>
    <span>9:41</span>
    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {plane ? <Plane size={size + 2} /> : null}
      <svg width={24} height={16} viewBox="0 0 24 16">
        <rect x="0" y="1" width="20" height="14" rx="3" fill="none" stroke={CREAM} strokeWidth="2" />
        <rect x="3" y="4" width="12" height="8" rx="1.5" fill={CREAM} />
        <rect x="21" y="5" width="2.4" height="6" rx="1" fill={CREAM} />
      </svg>
    </span>
  </div>
);

export const Island: React.FC = () => (
  <div style={{ ...abs({ left: "50%", top: 16 }), width: 150, height: 38, borderRadius: 20, background: "#000", transform: "translateX(-50%)" }} />
);

/** A chat bubble. `me` = the salmon user bubble. */
export const Bubble: React.FC<{ children: React.ReactNode; me?: boolean; size?: number; style?: React.CSSProperties }> = ({ children, me, size = 26, style }) => (
  <div style={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start", marginTop: me ? 26 : 18, ...style }}>
    <div
      style={{
        maxWidth: me ? "82%" : "94%",
        background: me ? C.peach : "#262220",
        border: `1px solid ${me ? C.peachLn : SLATE_LINE}`,
        borderRadius: me ? "22px 22px 6px 22px" : "22px 22px 22px 6px",
        padding: "18px 20px",
        fontFamily: DISPLAY,
        fontSize: size,
        lineHeight: 1.42,
        fontWeight: me ? 700 : 500,
        color: me ? C.ink : CREAM,
        letterSpacing: "-0.01em",
      }}
    >
      {children}
    </div>
  </div>
);

/** The typing caret; `k` is the blink (1 = on). */
export const Caret: React.FC<{ k?: number; h?: number }> = ({ k = 1, h = 24 }) => (
  <span style={{ display: "inline-block", width: 11, height: h, background: C.peach, verticalAlign: -3, marginLeft: 3, opacity: k }} />
);

/** The message input row, drawn at `w` wide. */
export const Composer: React.FC<{ w: number }> = ({ w }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, width: w }}>
    <div style={{ flex: 1, background: SLATE, border: `1px solid ${SLATE_LINE}`, borderRadius: 24, padding: "15px 18px", fontFamily: DISPLAY, fontSize: 22, color: "#6E6B64" }}>Message…</div>
    <div style={{ width: 58, height: 58, borderRadius: 29, background: C.peach, display: "grid", placeItems: "center", flex: "none" }}>
      <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={3} strokeLinecap="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </div>
  </div>
);

export type PhoneProps = {
  w?: number;
  h?: number;
  rot?: number;
  left?: number;
  top?: number;
  cut?: number;
  origin?: string;
  /** Rendered inside the screen, on top of the content (a composer, a Continue button…). */
  overlay?: React.ReactNode;
  children?: React.ReactNode;
  /** Multiply the slab's own entrances (scale/opacity are the scene's job). */
  style?: React.CSSProperties;
};

/** The device: ink slab, 13 px bezel, the screen, and a cropping window of `cut` px. */
export const Phone: React.FC<PhoneProps> = ({ w = 600, h = 1290, rot = -3, left = 240, top = 590, cut = 1010, origin = "50% 18%", overlay, children, style }) => {
  // a tilted slab is wider than its unrotated width: pad the window by that overflow so the bezel is never sliced
  const pad = Math.ceil(Math.abs(Math.sin((rot * Math.PI) / 180)) * h) + 10;
  return (
  <div style={{ ...abs({ left: left - pad, top }), width: w + pad * 2, height: cut, overflow: "hidden", ...style }}>
    <div
      style={{
        width: w,
        height: h,
        marginLeft: pad,
        boxSizing: "border-box",
        transform: `rotate(${rot}deg)`,
        transformOrigin: origin,
        borderRadius: Math.round(w * 0.145),
        background: "linear-gradient(158deg,#332E29,#141211 60%)",
        border: "3px solid #3E3832",
        boxShadow: "0 54px 90px -34px rgba(46,36,28,.6)",
        padding: 13,
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: Math.round(w * 0.118), overflow: "hidden", background: SCREEN }}>
        {children}
        {overlay}
      </div>
    </div>
  </div>
  );
};

/** The composer pinned inside the visible window (so a cropped phone still has its input row). */
export const ComposerInWindow: React.FC<{ cut: number; w: number; k?: number }> = ({ cut, w, k = 1 }) => (
  <div style={{ ...abs({ left: 22, right: 22, top: cut - 108 }), opacity: k }}>
    <Composer w={w - 44} />
  </div>
);

/**
 * The "generated image" — a lighthouse at dusk, drawn only with the palette (no photo, no second hue).
 * `p` (0..1) sweeps the render in: the sky fills, then the tower, then the water.
 */
export const Lighthouse: React.FC<{ p?: number; w?: number; h?: number }> = ({ p = 1, w = 800, h = 520 }) => (
  <svg width="100%" height="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="lh-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8E4E39" />
        <stop offset="0.38" stopColor="#D9835F" />
        <stop offset="0.72" stopColor="#F6C4A8" />
        <stop offset="1" stopColor="#FDEEE1" />
      </linearGradient>
      <linearGradient id="lh-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#463C34" />
        <stop offset="1" stopColor="#221E1B" />
      </linearGradient>
      <radialGradient id="lh-sun">
        <stop offset="0" stopColor="#FFF7EE" stopOpacity="0.95" />
        <stop offset="1" stopColor="#FFEFE0" stopOpacity="0" />
      </radialGradient>
      <clipPath id="lh-reveal">
        <rect x="0" y="0" width={800 * (0.35 + 0.65 * Math.min(1, Math.max(0, p)))} height="520" />
      </clipPath>
    </defs>
    <g clipPath="url(#lh-reveal)">
      <rect width="800" height="336" fill="url(#lh-sky)" />
      <circle cx="566" cy="286" r="118" fill="url(#lh-sun)" />
      <circle cx="566" cy="286" r="34" fill="#FFF8F0" />
      <g opacity="0.55">
        <path d="M566 286 L96 132 L96 402 Z" fill="#FFF6EC" opacity="0.3" />
        <path d="M566 286 L1080 168 L1080 372 Z" fill="#FFF6EC" opacity="0.22" />
      </g>
      <rect y="336" width="800" height="184" fill="url(#lh-sea)" />
      <g stroke="#F7C3A6" strokeWidth="3" strokeLinecap="round" opacity="0.5">
        <path d="M50 374h104M196 396h74M430 368h86M604 392h116M110 436h86M330 450h118M556 440h76M690 466h66" />
      </g>
      <g>
        <path d="M330 336 L470 336 L446 196 L354 196 Z" fill={CREAM} />
        <path d="M330 336 L470 336 L446 196 L354 196 Z" fill="none" stroke={C.dark} strokeWidth="5" />
        <path d="M334 328 L466 328 L459 288 L341 288 Z" fill={C.peach} />
        <path d="M347 250 L453 250 L449 232 L351 232 Z" fill={C.peach} />
        <rect x="368" y="170" width="64" height="28" rx="5" fill={C.dark} />
        <path d="M362 170h76l-9 -22h-58z" fill={C.dark} />
        <path d="M376 148h48l-7 -20h-34z" fill={C.dark} />
        <rect x="388" y="296" width="26" height="32" rx="4" fill={C.dark} />
      </g>
      <path d="M96 340c30-12 62-10 84 4 22-14 56-12 78 2H96z" fill="#221E1B" opacity="0.9" />
      <path d="M596 346c24-10 48-8 66 3 17-11 44-10 60 1H596z" fill="#221E1B" opacity="0.9" />
    </g>
  </svg>
);

/** A monospace line inside the screen. */
export const Mono: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 20, color = DIM, style }) => (
  <div style={{ fontFamily: MONO, fontSize: size, color, ...style }}>{children}</div>
);
