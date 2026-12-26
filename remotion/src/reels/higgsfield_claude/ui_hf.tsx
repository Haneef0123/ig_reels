import React from "react";
import { C, DISPLAY, MONO } from "../../theme/lib";
import { Bar, Card, ClaudeMark } from "../../theme/ui";

/** Shared pieces for the higgsfield_claude reel (style frames: reels/higgsfield_claude/style_frames/frames.html). */

/** Our own neutral Higgsfield glyph (no brand logo): dark rounded square with "hf" in salmon mono. */
export const Hf: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <span style={{ display: "inline-grid", placeItems: "center", width: size, height: size, borderRadius: size * 0.28, background: C.ink, color: C.peach, fontFamily: MONO, fontWeight: 700, fontSize: size * 0.42, flex: "none" }}>hf</span>
);

/** A Claude window: browser bar with the Claude mark + title, white card. */
export const ClaudeCard: React.FC<{ w: number; title?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ w, title = "Claude", style, children }) => (
  <Card w={w} style={style}>
    <Bar title={<><ClaudeMark size={34} />{title}</>} />
    {children}
  </Card>
);

/** User message bubble, right-aligned. */
export const UserMsg: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 34 }) => (
  <div style={{ display: "flex", justifyContent: "flex-end" }}>
    <div style={{ maxWidth: 760, background: "#F2EEE8", borderRadius: 26, padding: "22px 28px", fontFamily: DISPLAY, fontSize: size, lineHeight: 1.35, color: "#2A2824" }}>{children}</div>
  </div>
);

/** Salmon-outlined mono prompt box (typed text goes inside). */
export const PromptBox: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ children, size = 40, style }) => (
  <div style={{ border: `3px solid ${C.peachLn}`, borderRadius: 22, padding: "26px 30px", fontFamily: MONO, fontSize: size, lineHeight: 1.5, background: "#FBF8F4", boxShadow: "0 0 0 8px rgba(244,168,132,.18)", color: C.ink, ...style }}>{children}</div>
);

/** Blinking salmon caret (pure function of t). */
export const Caret: React.FC<{ t: number }> = ({ t }) => (
  <span style={{ display: "inline-block", width: 4, height: "1.02em", background: C.peachLn, verticalAlign: "-0.16em", margin: "0 2px", opacity: Math.sin(t * 9) > -0.2 ? 1 : 0 }} />
);

/** Typed prefix of `s`: p in 0..1. */
export const typed = (s: string, p: number) => s.slice(0, Math.round(s.length * Math.max(0, Math.min(1, p))));

/* ---------------------------------------------------------------- flat "generated" art (ours, no real outputs) */

export const ArtSunset: React.FC<{ w: number; h: number; id: string }> = ({ w, h, id }) => (
  <svg width={w} height={h} viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
    <defs>
      <linearGradient id={`sk${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5B4A7A" />
        <stop offset=".55" stopColor="#E9926E" />
        <stop offset="1" stopColor="#F6C48E" />
      </linearGradient>
    </defs>
    <rect width="160" height="100" fill={`url(#sk${id})`} />
    <circle cx="80" cy="66" r="20" fill="#FBE0B0" />
    <rect y="70" width="160" height="30" fill="#3A2E3E" />
    {[[20, 48], [136, 44]].map(([x, y]) => (
      <path key={x} d={`M${x} 70 L${x} ${y} M${x} ${y} q-10 -2 -14 4 M${x} ${y} q10 -3 14 3 M${x} ${y} q-6 -8 -12 -6 M${x} ${y} q6 -9 13 -5`} stroke="#2A2230" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    ))}
  </svg>
);

export const ArtBottle: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 100 120" style={{ display: "block" }}>
    <rect x="40" y="10" width="20" height="16" rx="3" fill="#C99A3C" />
    <rect x="44" y="26" width="12" height="8" fill="#B8862E" />
    <rect x="22" y="34" width="56" height="74" rx="10" fill="#F2B04A" stroke="#C98A26" strokeWidth="2.5" />
    <rect x="28" y="40" width="10" height="60" rx="5" fill="#FFF3D6" opacity=".55" />
    <circle cx="50" cy="70" r="11" fill="none" stroke="#9A6A1E" strokeWidth="2.5" />
    <path d="M50 55v30M35 70h30M40 60l20 20M60 60L40 80" stroke="#9A6A1E" strokeWidth="1.6" />
  </svg>
);

/** Film still: two duelling silhouettes, sunrise, temple. `strike` 0..1 swings the blades together. */
export const ArtDuel: React.FC<{ w: number; h: number; strike?: number; sun?: number }> = ({ w, h, strike = 1, sun = 0 }) => (
  <svg width={w} height={h} viewBox="0 0 240 100" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
    <defs>
      <linearGradient id="dk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2B2A3A" />
        <stop offset=".6" stopColor="#B9705A" />
        <stop offset="1" stopColor="#E7A77E" />
      </linearGradient>
    </defs>
    <rect width="240" height="100" fill="url(#dk)" />
    <circle cx="120" cy={62 - sun * 6} r="18" fill="#F6CFA0" opacity=".95" />
    <path d="M0 74 h240 v26 h-240z" fill="#1E1A20" />
    <path d="M150 74 v-22 h-6 l12 -10 l12 10 h-6 v22z M146 52 h20 M141 44 h30" fill="#1E1A20" stroke="#1E1A20" strokeWidth="2" />
    <g fill="#141116">
      <path d="M78 74 l4 -18 l-5 -10 l7 -6 l6 6 l-2 12 l6 16z" />
      <path d="M104 74 l-3 -16 l4 -11 l-6 -6 l-7 5 l3 12 l-5 16z" />
    </g>
    <path d={`M84 42 L${112 - (1 - strike) * 10} ${30 - (1 - strike) * 8}`} stroke="#FBE6CF" strokeWidth="1.6" />
    <path d={`M96 40 L${70 + (1 - strike) * 10} ${28 - (1 - strike) * 8}`} stroke="#FBE6CF" strokeWidth="1.6" />
    <g fill="#E0875F" opacity=".8">
      <circle cx="40" cy="20" r="1.4" />
      <circle cx="52" cy="30" r="1.1" />
      <circle cx="190" cy="24" r="1.3" />
      <circle cx="205" cy="40" r="1" />
    </g>
  </svg>
);

/** A small website thumbnail (one of the "5 sites you love"). i = 0..4 picks a palette. */
export const SiteThumb: React.FC<{ i: number; w?: number }> = ({ i, w = 150 }) => {
  const c = [["#1A1A1E", "#F4A884"], ["#F6F1EA", "#2B6CB0"], ["#E9F0E6", "#2F855A"], ["#FFF", "#C8693F"], ["#232027", "#F6C48E"]][i % 5];
  const k = w / 150;
  return (
    <div style={{ width: w, height: 110 * k, borderRadius: 12 * k, background: c[0], border: "2px solid #E2DFDA", padding: 12 * k, boxShadow: "0 8px 18px -10px rgba(70,58,46,.35)" }}>
      <div style={{ height: 10 * k, width: "60%", borderRadius: 5 * k, background: c[1] }} />
      <div style={{ height: 8 * k, width: "85%", borderRadius: 4 * k, background: c[1], opacity: 0.35, marginTop: 10 * k }} />
      <div style={{ display: "flex", gap: 8 * k, marginTop: 14 * k }}>
        <div style={{ flex: 1, height: 34 * k, borderRadius: 6 * k, background: c[1], opacity: 0.55 }} />
        <div style={{ flex: 1, height: 34 * k, borderRadius: 6 * k, background: c[1], opacity: 0.3 }} />
      </div>
    </div>
  );
};
