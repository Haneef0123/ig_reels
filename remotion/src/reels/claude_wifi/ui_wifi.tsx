import React from "react";
import { C, DISPLAY, MONO, clamp, eOut, lerp, mix } from "../../theme/lib";
import { Card } from "../../theme/ui";

/**
 * Shared drawing primitives for claude_wifi. Pure functions of props (t in seconds). Everything reads as recreated UI,
 * never a screenshot: white cards, ink type, one salmon accent, green only for ✓.
 */

/* ---------------------------------------------------------------- glyphs */
export const WifiGlyph: React.FC<{ size: number; color?: string; dim?: boolean }> = ({ size, color = C.peachInk, dim }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" opacity={dim ? 0.35 : 1}>
    <path d="M2.5 8.5a15 15 0 0 1 19 0" />
    <path d="M5.5 12a10.5 10.5 0 0 1 13 0" />
    <path d="M8.6 15.5a6 6 0 0 1 6.8 0" />
    <circle cx="12" cy="19" r="1.4" fill={color} stroke="none" />
  </svg>
);

export const RouterGlyph: React.FC<{ w: number }> = ({ w }) => {
  const h = w * 0.52;
  return (
    <svg width={w} height={h} viewBox="0 0 200 104">
      <g stroke={C.peachLn} strokeWidth={4} strokeLinecap="round" fill="none">
        <path d="M52 46 L30 12" />
        <path d="M100 40 L100 6" />
        <path d="M148 46 L170 12" />
      </g>
      <g fill={C.peach} stroke={C.peachLn} strokeWidth={3}>
        <circle cx="30" cy="10" r="6" />
        <circle cx="100" cy="4" r="6" />
        <circle cx="170" cy="10" r="6" />
      </g>
      <rect x="18" y="46" width="164" height="50" rx="18" fill="#FBF8F5" stroke={C.cardLine} strokeWidth={3} />
      <rect x="34" y="62" width="96" height="8" rx="4" fill={C.cardLine} />
      <circle cx="154" cy="66" r="5" fill={C.green} />
      <circle cx="170" cy="66" r="5" fill={C.green} />
      <circle cx="138" cy="66" r="5" fill={C.peach} />
    </svg>
  );
};

/** Device glyphs: laptop, phone, tv, printer, console, plug. Stroke style matches the house icons. */
export const DeviceGlyph: React.FC<{ kind: "laptop" | "phone" | "tv" | "printer" | "console" | "plug" | "tablet"; size: number; color?: string }> = ({ kind, size, color = C.ink }) => {
  const p: Record<string, React.ReactNode> = {
    laptop: <><rect x="4" y="5" width="16" height="10" rx="1.6" /><path d="M2.5 18h19l-1.5 2H4z" /></>,
    phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.4" /><path d="M10.5 18.5h3" /></>,
    tablet: <><rect x="4.5" y="3" width="15" height="18" rx="2" /><path d="M10.5 18h3" /></>,
    tv: <><rect x="3" y="5" width="18" height="12" rx="1.6" /><path d="M8.5 20h7M12 17v3" /></>,
    printer: <><rect x="5" y="3.5" width="14" height="6" rx="1.2" /><rect x="2.5" y="9" width="19" height="8" rx="2" /><rect x="6" y="15" width="12" height="6" rx="1" /></>,
    console: <><rect x="2.5" y="7" width="19" height="10" rx="5" /><circle cx="8" cy="12" r="2.2" /><path d="M15.5 10.5v3M14 12h3" /></>,
    plug: <><path d="M8 3v5M16 3v5" /><rect x="5" y="8" width="14" height="7" rx="3" /><path d="M12 15v6" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">{p[kind]}</svg>;
};

export const Check: React.FC<{ size: number; color?: string }> = ({ size, color = C.green }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12.5l5 5L20 6" />
  </svg>
);

export const Bolt: React.FC<{ size: number; color?: string }> = ({ size, color = C.peachInk }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M13 2L4.5 13.5H11l-1 8.5 8.5-12H12z" />
  </svg>
);

/* ---------------------------------------------------------------- gauge */
/** A 240° speed dial. value in Mbps, max in Mbps; needle sweeps from `from` to `value` between t0 and t1. */
export const Gauge: React.FC<{ size: number; value: number; max: number; t: number; t0: number; t1: number; label?: string; unit?: string; color?: string; ticks?: number }> = ({ size, value, max, t, t0, t1, label = "Mbps", unit, color = C.ink, ticks = 44 }) => {
  const r = size / 2;
  const start = -210;
  const sweep = 240;
  const p = eOut(clamp((t - t0) / Math.max(0.01, t1 - t0)));
  const v = lerp(0, value, p);
  const ang = (v / max) * sweep;
  const tick = (i: number) => {
    const a = ((start + (i / (ticks - 1)) * sweep) * Math.PI) / 180;
    const on = (i / (ticks - 1)) * max <= v + 0.001;
    const r1 = r - 12;
    const r2 = r - (i % 5 === 0 ? 40 : 28);
    return <line key={i} x1={r + Math.cos(a) * r1} y1={r + Math.sin(a) * r1} x2={r + Math.cos(a) * r2} y2={r + Math.sin(a) * r2} stroke={on ? C.peach : "#DCD8D1"} strokeWidth={i % 5 === 0 ? 7 : 4} strokeLinecap="round" />;
  };
  const a = ((start + ang) * Math.PI) / 180;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: ticks }, (_, i) => tick(i))}
        <line x1={r} y1={r} x2={r + Math.cos(a) * (r - 52)} y2={r + Math.sin(a) * (r - 52)} stroke={C.peachLn} strokeWidth={9} strokeLinecap="round" />
        <circle cx={r} cy={r} r={16} fill={C.card} stroke={C.peachLn} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", alignContent: "center", paddingTop: size * 0.16 }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: size * 0.24, letterSpacing: "-0.05em", color, lineHeight: 1 }}>
          {Math.round(v)}
          {unit ? <span style={{ fontSize: size * 0.1, marginLeft: 4 }}>{unit}</span> : null}
        </div>
        <div style={{ fontFamily: MONO, fontSize: size * 0.052, letterSpacing: "0.16em", color: C.sub, marginTop: size * 0.02, textTransform: "uppercase" }}>{label}</div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- dashed ring counter */
export const DashRing: React.FC<{ size: number; p: number; color?: string; width?: number; segments?: number; children?: React.ReactNode }> = ({ size, p, color = C.peach, width = 22, segments = 30, children }) => {
  const r = size / 2 - width;
  const gap = 0.011;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: segments }, (_, i) => {
          const on = i / segments < p;
          const a0 = (i / segments) * Math.PI * 2 - Math.PI / 2 + gap;
          const a1 = ((i + 1) / segments) * Math.PI * 2 - Math.PI / 2 - gap;
          const x = size / 2;
          const large = a1 - a0 > Math.PI ? 1 : 0;
          return <path key={i} d={`M ${x + Math.cos(a0) * r} ${x + Math.sin(a0) * r} A ${r} ${r} 0 ${large} 1 ${x + Math.cos(a1) * r} ${x + Math.sin(a1) * r}`} stroke={on ? color : "#DDD9D2"} strokeWidth={width} fill="none" strokeLinecap="butt" />;
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{children}</div>
    </div>
  );
};

/* ---------------------------------------------------------------- prompt card */
/** Claude Code prompt: mono text types in over [t0,t1]; `plain` tag + send button. `start` = characters already typed. */
export const PromptCard: React.FC<{
  w: number; t: number; t0: number; t1: number; text: string; start?: number; title?: string; tag?: string;
  done?: boolean; dark?: boolean; style?: React.CSSProperties;
}> = ({ w, t, t0, t1, text, start = 0, title = "Claude Code", tag, done, dark, style }) => {
  const p = clamp((t - t0) / Math.max(0.01, t1 - t0));
  const n = Math.round(lerp(start, text.length, p));
  const shown = text.slice(0, n);
  const caret = !done && t >= t0 && t <= t1 + 0.2 && Math.floor(t * 2.6) % 2 === 0;
  const bg = dark ? "#332E2A" : C.card;
  const fg = dark ? C.cream : C.ink;
  return (
    <Card w={w} style={{ background: bg, borderColor: dark ? "#453E38" : C.cardLine, padding: 0, ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "26px 34px 20px" }}>
        <span style={{ width: 40, height: 40, borderRadius: 12, background: C.peach, display: "grid", placeItems: "center", flex: "none" }}>
          <svg width="22" height="22" viewBox="-50 -50 100 100">
            {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-6} y={-46} width={12} height={k % 2 ? 32 : 42} rx={6} fill={C.ink} transform={`rotate(${k * 30})`} />)}
          </svg>
        </span>
        <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 32, color: fg }}>{title}</span>
        {tag ? <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 24, color: dark ? "#BDB4AB" : C.sub, background: dark ? "#3E3833" : C.soft, border: `2px solid ${dark ? "#4B443D" : C.cardLine}`, borderRadius: 26, padding: "6px 18px", whiteSpace: "nowrap" }}>{tag}</span> : null}
      </div>
      <div style={{ padding: "10px 34px 30px", fontFamily: MONO, fontSize: 39, lineHeight: 1.42, color: dark ? "#EDE6DE" : C.ink, minHeight: w * 0.2 }}>
        {shown}
        {caret ? <span style={{ display: "inline-block", width: 4, height: 42, background: C.peach, verticalAlign: "-7px", marginLeft: 2 }} /> : null}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px 30px" }}>
        <span style={{ fontFamily: MONO, fontSize: 23, color: dark ? "#A79E95" : C.sub }}>recreated · not a real chat</span>
        <span style={{ width: 74, height: 74, borderRadius: 37, background: done ? C.greenBg : C.peach, border: `2px solid ${done ? "#BFE3C6" : C.peachLn}`, display: "grid", placeItems: "center" }}>
          {done ? <Check size={38} /> : (
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="2.8" strokeLinecap="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          )}
        </span>
      </div>
    </Card>
  );
};

/* ---------------------------------------------------------------- meters */
export const MeterBar: React.FC<{ p: number; w: number; h?: number; color?: string; track?: string }> = ({ p, w, h = 14, color = C.peach, track = "#EFECE7" }) => (
  <div style={{ width: w, height: h, borderRadius: h, background: track, overflow: "hidden" }}>
    <div style={{ width: w * clamp(p), height: h, borderRadius: h, background: color }} />
  </div>
);

/* ---------------------------------------------------------------- stamp */
/** Rotated salmon sticker with corner ticks — used for "using my Wi-Fi for free", "2 blocked", "10×". */
export const Stamp: React.FC<{ text: React.ReactNode; p: number; size?: number; rotate?: number; color?: string }> = ({ text, p, size = 40, rotate = -4, color = C.peach }) => (
  <div style={{ display: "inline-flex", alignItems: "center", background: color, border: `3px solid ${C.peachLn}`, borderRadius: 18, padding: `${size * 0.34}px ${size * 0.6}px`, boxShadow: "0 22px 40px -18px rgba(151,83,60,.5)", transform: `scale(${lerp(1.7, 1, p)}) rotate(${rotate}deg)`, opacity: clamp(p * 3), fontFamily: DISPLAY, fontWeight: 800, fontSize: size, color: C.ink, letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>{text}</div>
);

/* ---------------------------------------------------------------- device row */
export type DevState = "known" | "unknown" | "blocked";
export const DeviceRow: React.FC<{ kind: "laptop" | "phone" | "tv" | "printer" | "console" | "plug" | "tablet"; name: string; meta: string; state?: DevState; p?: number; highlight?: boolean; checked?: boolean }> = ({ kind, name, meta, state = "known", p = 1, highlight, checked = true }) => {
  const unknown = state === "unknown";
  const blocked = state === "blocked";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "14px 22px", borderRadius: 18, background: unknown ? C.peachLt : blocked ? "#F4F2EE" : C.card, border: `2px solid ${unknown ? "#F2C9B4" : C.cardLine}`, opacity: lerp(1, 0.62, blocked ? 1 : 0) * clamp(p * 3), transform: `translateX(${(1 - eOut(clamp(p))) * 26}px)` }}>
      <span style={{ width: 58, height: 58, borderRadius: 14, background: unknown ? C.peach : blocked ? "#E3DFD8" : C.soft, display: "grid", placeItems: "center", flex: "none" }}>
        <DeviceGlyph kind={kind} size={32} color={unknown ? C.ink : blocked ? "#8A8780" : C.peachInk} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 31, color: blocked ? C.lead : C.ink, textDecoration: blocked ? "line-through" : "none", textDecorationColor: C.lead }}>{name}</div>
        <div style={{ fontFamily: MONO, fontSize: 23, color: C.sub, marginTop: 2 }}>{meta}</div>
      </div>
      {unknown ? <span style={{ fontFamily: MONO, fontSize: 22, color: C.peachD, background: "#FBE3D5", border: "2px solid #F2C9B4", borderRadius: 22, padding: "6px 14px" }}>unknown</span>
        : blocked ? <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub, background: "#E9E5DE", borderRadius: 22, padding: "6px 14px" }}>blocked</span>
          : checked ? <span style={{ width: 34, height: 34, borderRadius: 17, background: C.greenBg, display: "grid", placeItems: "center" }}><Check size={20} /></span> : <span style={{ width: 34, height: 34 }} />}
    </div>
  );
};

/* ---------------------------------------------------------------- small helpers */
export const MonoLabel: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ children, size = 22, style }) => (
  <div style={{ fontFamily: MONO, fontSize: size, letterSpacing: "0.14em", textTransform: "uppercase", color: C.sub, ...style }}>{children}</div>
);

export const BigNumber: React.FC<{ children: React.ReactNode; size: number; color?: string; style?: React.CSSProperties }> = ({ children, size, color = C.ink, style }) => (
  <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: size, letterSpacing: "-0.055em", lineHeight: 0.95, color, ...style }}>{children}</div>
);

export const salmonInk = (dark: number) => mix(C.ink, C.cream, dark);
