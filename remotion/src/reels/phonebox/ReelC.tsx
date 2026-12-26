import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, mix, pop, ramp } from "../../theme/lib";
import { Card, Tag, Ticks } from "../../theme/ui";
import { A, B, BED_C, CHROME_C, HB, KEY, LINK, MARKS, VOICE, WORDS, WORDS_D, cuesC, darkW, salmonW, ws } from "./script";

/**
 * PHONEBOX · C "BLUEPRINT" — the reel as an annotated spec sheet. 9 scenes, one voice take.
 *
 * Everything is measured: thin ink line work on a 32 px drawing grid, salmon leader lines, dimension ticks, arrows
 * drawing on, needles sweeping, a compatibility matrix. The salmon beat is a product plate that lifts off the table
 * like a page and becomes the parts list. Every scene exits with a move the next one continues: push into the phone,
 * push into the monitor, page lift, whip, whip, needle sweep, rise, whip + the salmon wipe.
 *
 * Pure function of t. Every time comes from ws(i) / A.*, never a hard-coded second.
 */

/* ================================================================ beat plumbing */
const OUT = 760; // px of travel in a 0.44 s move → keeps the motion-blur smear short
type Move = "push" | "whipL" | "whipR" | "rise" | "sweep";

const dirOf = (m: Move): [number, number] =>
  m === "whipL" ? [-1, 0] : m === "whipR" ? [1, 0] : m === "rise" ? [0, -1] : m === "sweep" ? [0.72, -0.7] : [0, 0];

/** How each scene arrives / leaves. ENTER[i + 1] === EXIT[i], so one move becomes the next. */
const ENTER: Move[] = ["push", "push", "push", "rise", "whipL", "whipR", "sweep", "rise"];
const EXIT: Move[] = ["push", "push", "push", "whipL", "whipR", "sweep", "rise", "whipL"];

/** Opaque paper slab: a moving page has to cover the one behind it (no double exposure, no crossfade). */
const Slab: React.FC<{ t: number }> = ({ t }) => (
  <>
    <div style={{ ...fill, background: `linear-gradient(176deg,${C.paper},${C.paper2})` }} />
    <div style={{ ...abs({ inset: -400 }), backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`, backgroundSize: "64px 64px", transform: `translateY(${-t * 8}px)` }} />
  </>
);

const Beat: React.FC<{ t: number; i: number; origin?: string; children: React.ReactNode }> = ({ t, i, origin = "50% 52%", children }) => {
  const e = B[i];
  const x = B[i + 1];
  if (t < e - 0.48 || t > x + 0.08) return null;
  const p = eOut(ramp(t, e - 0.42, e + 0.02));
  const q = eIn(ramp(t, x - 0.44, x - 0.02));
  const [nx, ny] = dirOf(ENTER[i]);
  const [ex, ey] = dirOf(EXIT[i]);
  const dx = -nx * OUT * (1 - p) + ex * OUT * q;
  const dy = -ny * OUT * (1 - p) + ey * OUT * q;
  const sc = (ENTER[i] === "push" ? lerp(0.94, 1, p) : 1) * (EXIT[i] === "push" ? lerp(1, 2.0, q) : 1);
  const op = (ENTER[i] === "push" ? clamp(p * 3) : 1) * (EXIT[i] === "push" ? 1 - q * 0.8 : 1);
  return (
    <div style={{ ...fill, opacity: op, transform: `translate(${dx}px, ${dy}px) scale(${sc})`, transformOrigin: origin }}>
      <Slab t={t} />
      {children}
    </div>
  );
};

/* ================================================================ drawing kit */
const LN = "rgba(26,26,30,.60)";
const LN2 = "rgba(26,26,30,.24)";

/** Mono lettering: the spec sheet's voice. */
const mono = (size = 24, color: string = C.sub, extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: MONO,
  fontSize: size,
  lineHeight: 1.2,
  letterSpacing: "0.06em",
  color,
  ...extra,
});
const cap = (size = 22, color: string = C.lead, extra: React.CSSProperties = {}): React.CSSProperties =>
  mono(size, color, { letterSpacing: "0.16em", textTransform: "uppercase", ...extra });

/** A stroke that draws on between 0 and 1. */
const Ink: React.FC<{ d: string; len: number; p: number; color?: string; w?: number; op?: number; dash?: string }> = ({ d, len, p, color = LN, w = 2.5, op = 1, dash }) => (
  <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ?? len} strokeDashoffset={dash ? 0 : len * (1 - p)} opacity={dash ? op * clamp(p * 2) : op} />
);

/** Arrowhead at the moving end of a leader. */
const Head: React.FC<{ x: number; y: number; ang: number; p: number; color?: string; s?: number }> = ({ x, y, ang, p, color = C.peachLn, s = 13 }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={clamp((p - 0.84) / 0.16)}>
    <path d={`M${-s},${-s * 0.6} L0,0 L${-s},${s * 0.6}`} fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Salmon dimension line: end ticks both sides, arrowhead at the drawing end. */
const Dim: React.FC<{ x1: number; x2: number; y: number; p: number; color?: string }> = ({ x1, x2, y, p, color = C.peachLn }) => {
  const d = (x2 - x1) * p;
  return (
    <g>
      <line x1={x1} y1={y} x2={x1 + d} y2={y} stroke={color} strokeWidth={2.2} />
      <line x1={x1} y1={y - 15} x2={x1} y2={y + 15} stroke={color} strokeWidth={2.2} opacity={clamp(p * 6)} />
      {p > 0.94 ? <line x1={x2} y1={y - 15} x2={x2} y2={y + 15} stroke={color} strokeWidth={2.2} /> : null}
      <Head x={x1 + d} y={y} ang={0} p={p} color={color} s={11} />
    </g>
  );
};

/** The white drawing sheet: 32 px minor grid, 160 px major grid, mono title strip, optional example-data tag. */
const Sheet: React.FC<{ x?: number; y?: number; w?: number; h?: number; rot?: number; title: string; right: string; tag?: boolean; children: React.ReactNode }> = ({
  x = 70,
  y = 616,
  w = 940,
  h = 830,
  rot = -1,
  title,
  right,
  tag,
  children,
}) => (
  <div style={{ ...abs({ left: x, top: y }), transform: `rotate(${rot}deg)` }}>
    <Card w={w} h={h}>
      <div style={{ ...fill, backgroundImage: "linear-gradient(rgba(20,20,22,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(20,20,22,.08) 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
      <div style={{ ...fill, backgroundImage: "linear-gradient(rgba(20,20,22,.11) 1px,transparent 1px),linear-gradient(90deg,rgba(20,20,22,.11) 1px,transparent 1px)", backgroundSize: "160px 160px" }} />
      <div style={{ ...abs({ left: 0, right: 0, top: 0, height: 76 }), borderBottom: `2px solid ${C.ink}`, background: "rgba(255,255,255,.88)", display: "flex", alignItems: "center", padding: "0 28px" }}>
        <span style={mono(23, C.ink, { letterSpacing: "0.14em" })}>{title}</span>
        <span style={{ marginLeft: "auto", ...mono(22, C.sub, { letterSpacing: "0.04em" }) }}>{right}</span>
      </div>
      {children}
      {tag ? (
        <div style={{ ...abs({ right: 24, bottom: 12 }), display: "flex", alignItems: "center", gap: 8, ...mono(22, "#A9A5A0") }}>
          <span style={{ width: 9, height: 9, background: C.peach, display: "block" }} />
          example data
        </div>
      ) : null}
    </Card>
  </div>
);

/** Phone drawn in outline: body, screen, speaker, home dot. Draws on with p. */
const PhoneLine: React.FC<{ x: number; y: number; w: number; h: number; p: number; color?: string; w2?: number }> = ({ x, y, w, h, p, color = C.ink, w2 = 3 }) => {
  const len = 2 * (w + h) + 40;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w * 0.14} fill="none" stroke={color} strokeWidth={w2} strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      <rect x={x + w * 0.07} y={y + h * 0.05} width={w * 0.86} height={h * 0.83} rx={w * 0.1} fill="none" stroke={color} strokeWidth={w2 * 0.6} opacity={0.45 * p} />
      <rect x={x + w * 0.36} y={y + h * 0.022} width={w * 0.28} height={7} rx={4} fill={color} opacity={0.75 * p} />
      <circle cx={x + w / 2} cy={y + h * 0.93} r={7} fill="none" stroke={color} strokeWidth={w2 * 0.7} opacity={0.65 * p} />
    </g>
  );
};

/* ================================================================ 0 · hook — the old phone, measured */
const HookScene: React.FC<{ t: number }> = ({ t }) => {
  const body = eOut(ramp(t, -0.3, 0.22));
  const crack = eOut(ramp(t, 0.04, 0.42));
  const call = (i: number) => eOut(ramp(t, 0.3 + i * 0.1, 0.58 + i * 0.1));
  const dim = eOut(ramp(t, -0.5, -0.12));
  const hdim = eOut(ramp(t, -0.42, -0.06));
  const arrow = eOut(ramp(t, 0.44, 0.86));
  const note = eOut(ramp(t, 0.62, 0.92));
  const pan = lerp(-13, 11, eInOut(ramp(t, 0.18, B[1] - 0.16)));
  const P = { x: 212, y: 150, w: 236, h: 430 };
  const CALLS: { ay: number; ly: number; text: string }[] = [
    { ay: 214, ly: 186, text: "model 2016" },
    { ay: 350, ly: 316, text: "4 cores idle" },
    { ay: 499, ly: 466, text: "battery 12%" },
  ];
  return (
    <div style={{ ...abs({ left: 70 + pan, top: 616 }), width: 940 }}>
      <Sheet x={0} y={0} title="FIG 1 · OLD ANDROID" right="1 : 1 · salvage" tag>
        <svg width={940} height={830} style={{ position: "absolute", left: 0, top: 0 }}>
          <PhoneLine x={P.x} y={P.y} w={P.w} h={P.h} p={body} />
          <Ink d="M262,168 L302,236 L282,276 L330,338 L300,404" len={310} p={crack} color="rgba(26,26,30,.5)" w={2.4} />
          <path d="M302,236 L354,214 M330,338 L378,318" stroke="rgba(26,26,30,.32)" strokeWidth={2} fill="none" opacity={crack} />
          <g opacity={body}>
            <rect x={246} y={486} width={56} height={26} rx={5} fill="none" stroke={LN} strokeWidth={2} />
            <rect x={302} y={494} width={5} height={10} rx={2} fill={LN} />
            <rect x={250} y={490} width={8} height={18} rx={2} fill={C.peachLn} />
          </g>
          {/* vertical dimension: the height */}
          <line x1={150} y1={150} x2={150} y2={150 + 430 * dim} stroke={C.peachLn} strokeWidth={2.2} />
          <line x1={136} y1={150} x2={164} y2={150} stroke={C.peachLn} strokeWidth={2.2} />
          <line x1={136} y1={580} x2={164} y2={580} stroke={C.peachLn} strokeWidth={2.2} opacity={clamp(dim * 2 - 1)} />
          <Head x={150} y={150 + 430 * dim} ang={90} p={dim} s={11} />
          {/* horizontal dimension: the width */}
          <Dim x1={P.x} x2={P.x + P.w} y={650} p={hdim} />
          {/* callout leaders */}
          {CALLS.map((c, i) => {
            const p = call(i);
            return (
              <g key={c.text}>
                <Ink d={`M448,${c.ay} L512,${c.ay} L556,${c.ly} L580,${c.ly}`} len={230} p={p} color={C.peachLn} w={2} />
                <Head x={580} y={c.ly} ang={0} p={p} s={10} />
                <circle cx={448} cy={c.ay} r={5} fill={C.peachLn} opacity={clamp(p * 3)} />
              </g>
            );
          })}
          {/* the one salmon instruction: REUSE */}
          <Ink d="M148,792 C 150,720 172,676 216,622" len={230} p={arrow} color={C.peachLn} w={3} />
          <Head x={216} y={622} ang={-58} p={arrow} s={14} />
          {/* still works */}
          <Ink d="M452,566 L540,690 L584,690" len={300} p={note} color={LN} w={2} />
          <circle cx={452} cy={566} r={5} fill={LN} opacity={clamp(note * 3)} />
        </svg>
        <div style={{ ...abs({ left: 34, top: 350 }), transform: "rotate(-90deg)", transformOrigin: "0 0", ...cap(22, C.sub), opacity: clamp(dim * 1.5) }}>146 mm</div>
        <div style={{ ...abs({ left: 256, top: 606 }), ...cap(22, C.sub), opacity: clamp(hdim * 1.5) }}>72 mm</div>
        {CALLS.map((c, i) => (
          <div key={c.text} style={{ ...abs({ left: 592, top: c.ly - 15 }), ...mono(25, C.ink), opacity: clamp(call(i) * 1.6), transform: `translateX(${(1 - call(i)) * 12}px)`, whiteSpace: "nowrap" }}>
            {c.text}
          </div>
        ))}
        <div style={{ ...abs({ left: 596, top: 676 }), ...mono(25, C.greenT), opacity: clamp(note * 1.6), whiteSpace: "nowrap" }}>
          still works <span style={{ color: C.green }}>✓</span>
        </div>
        <div style={{ ...abs({ left: 150, top: 772 }), ...mono(34, C.peachInk, { fontWeight: 600, letterSpacing: "0.2em" }), opacity: clamp(arrow * 1.6) }}>REUSE</div>
      </Sheet>
    </div>
  );
};

/* ================================================================ 1 · desk — exploded diagram: phone → dock → monitor */
const DeskScene: React.FC<{ t: number }> = ({ t }) => {
  const draw = eOut(ramp(t, A.desk - 0.3, A.desk + 0.12));
  const c1 = eOut(ramp(t, A.desk - 0.06, A.desk + 0.28));
  const c2 = eOut(ramp(t, A.desk + 0.1, A.desk + 0.42));
  const led = ramp(t, A.desk + 0.34, A.desk + 0.5);
  const chips = ramp(t, A.desk + 0.34, A.desk + 0.56);
  return (
    <Sheet title="FIG 2 · ASSEMBLY" right="exploded · 3 parts" tag>
      <svg width={940} height={830} style={{ position: "absolute", left: 0, top: 0 }}>
        {/* the two links */}
        <Ink d="M232,352 L376,360" len={150} p={c1} color={C.peachLn} w={3} />
        <Head x={376} y={360} ang={3} p={c1} s={12} />
        <Ink d="M522,368 L616,302" len={120} p={c2} color={C.peachLn} w={3} />
        <Head x={616} y={302} ang={-35} p={c2} s={12} />
      </svg>

      {/* 01 · the old phone */}
      <div style={{ ...abs({ left: 80, top: 200 }) }}>
        <div style={{ width: 150, height: 300, border: `3px solid ${C.ink}`, borderRadius: 22, background: "#fff", padding: 11, opacity: draw }}>
          <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 12, background: "#F4F1EC", border: `1.5px solid ${C.cardLine}`, overflow: "hidden" }}>
            <div style={{ ...abs({ left: 8, top: 8, right: 8 }), display: "flex", justifyContent: "space-between", ...mono(11, C.sub) }}>
              <span>2016</span>
            </div>
            <div style={{ ...abs({ left: 8, top: 30, right: 8 }), display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 5 }}>
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <div key={k} style={{ height: 17, borderRadius: 4, background: "#E6E1D9" }} />
              ))}
            </div>
            <div style={{ ...abs({ left: 8, bottom: 8 }), height: 6, width: "34%", borderRadius: 3, background: C.peachLn }} />
          </div>
        </div>
      </div>

      {/* 02 · the dock */}
      <div style={{ ...abs({ left: 380, top: 335 }) }}>
        <div style={{ width: 140, height: 70, border: `3px solid ${C.ink}`, borderRadius: 14, background: "#fff", opacity: draw, position: "relative" }}>
          <div style={{ ...abs({ left: 14, top: 24 }), width: 26, height: 9, borderRadius: 4, background: "#E6E1D9", border: `1.5px solid ${LN2}` }} />
          <div style={{ ...abs({ left: 50, top: 24 }), width: 18, height: 9, borderRadius: 4, background: "#E6E1D9", border: `1.5px solid ${LN2}` }} />
          <div style={{ ...abs({ right: 16, top: 30 }), width: 12, height: 12, borderRadius: 6, background: C.peach, opacity: led }} />
        </div>
      </div>

      {/* 03 · the monitor */}
      <div style={{ ...abs({ left: 620, top: 170 }) }}>
        <div style={{ width: 280, height: 260, background: C.ink, borderRadius: 16, padding: 13, opacity: draw }}>
          <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 9, overflow: "hidden", background: "linear-gradient(170deg,#312B27,#1D1A18)" }}>
            <div style={{ ...abs({ left: 14, top: 10, right: 14 }), display: "flex", justifyContent: "space-between", ...mono(14, "rgba(245,239,234,.55)") }}>
              <span>tue</span>
              <span style={{ color: C.peach }}>panel</span>
            </div>
            <div style={{ ...abs({ left: 0, right: 0, top: 36 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 58, letterSpacing: "-0.04em", color: C.cream }}>21:17</div>
            <div style={{ ...abs({ left: 0, right: 0, top: 104 }), textAlign: "center", ...mono(18, "rgba(245,239,234,.6)") }}>desk panel</div>
            <div style={{ ...abs({ left: 16, right: 16, top: 140 }), height: 34, borderRadius: 8, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.09)" }} />
            <div style={{ ...abs({ left: 16, right: 16, top: 182 }), height: 34, borderRadius: 8, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.09)" }} />
            <div style={{ ...abs({ left: 24, top: 150 }), width: 62, height: 12, borderRadius: 4, background: C.peach, opacity: 0.85 }} />
            <div style={{ ...abs({ left: 96, top: 152 }), width: 110, height: 9, borderRadius: 4, background: "rgba(245,239,234,.35)" }} />
            <div style={{ ...abs({ left: 24, top: 192 }), width: 40, height: 12, borderRadius: 4, background: "rgba(245,239,234,.3)" }} />
            <div style={{ ...abs({ left: 96, top: 194 }), width: 96, height: 9, borderRadius: 4, background: "rgba(245,239,234,.2)" }} />
          </div>
        </div>
        <div style={{ ...abs({ left: 115, top: 260 }), width: 30, height: 60, background: C.ink, opacity: draw }} />
        <div style={{ ...abs({ left: 50, top: 318 }), width: 160, height: 12, borderRadius: 6, background: C.ink, opacity: draw }} />
      </div>

      {/* part labels */}
      {[
        { x: 155, n: "01", t: "PHONE", s: "android 5+" },
        { x: 450, n: "02", t: "DOCK", s: "usb-c" },
        { x: 760, n: "03", t: "MONITOR", s: "your screen" },
      ].map((p) => (
        <div key={p.t} style={{ ...abs({ left: p.x - 80, top: 528 }), width: 160, textAlign: "center", opacity: draw }}>
          <div style={mono(22, C.peachInk, { letterSpacing: "0.18em" })}>{p.n}</div>
          <div style={cap(24, C.ink, { marginTop: 4 })}>{p.t}</div>
          <div style={{ ...mono(22, C.lead), marginTop: 4 }}>{p.s}</div>
        </div>
      ))}

      {/* connector labels */}
      <div style={{ ...abs({ left: 240, top: 296 }), ...mono(24, C.peachInk), opacity: clamp(c1 * 1.5) }}>USB-C</div>
      <div style={{ ...abs({ left: 240, top: 322 }), ...mono(22, C.sub), opacity: clamp(c1 * 1.5) }}>5 V · 1 A</div>
      <div style={{ ...abs({ left: 526, top: 292 }), ...mono(22, C.sub), opacity: clamp(c2 * 1.5) }}>paired</div>

      <div style={{ ...abs({ left: 80, top: 660 }), display: "flex", gap: 12, opacity: clamp(chips * 1.6), transform: `translateY(${(1 - chips) * 14}px)` }}>
        <Tag text="Android 5+" kind="grey" size={24} />
        <Tag text="no account" kind="grey" size={24} />
        <Tag text="local" kind="salmon" size={24} />
      </div>
    </Sheet>
  );
};

/* ================================================================ 2 · the name — product plate on full salmon */
const NameBeat: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.name - 0.4 || t > B[3] + 0.08) return null;
  const enter = eOut(ramp(t, A.name - 0.34, A.name + 0.02));
  const lift = eInOut(ramp(t, A.free + 0.5, B[3] - 0.02));
  const sal = clamp(salmonW(t) * 1.1);
  const plate = eOut(ramp(t, A.name - 0.26, A.name + 0.12));
  const rows = [
    { k: "NAME", v: "PhoneBox" },
    { k: "LICENCE", v: "MIT · free" },
    { k: "STARS", v: "4,472 ★" },
    { k: "AGENT", v: "Windows · macOS · Linux" },
    { k: "PHONE", v: "Android 5+" },
    { k: "LINK", v: "USB-C · paired Wi-Fi" },
  ];
  const bars = Array.from({ length: 44 }, (_, i) => 2 + (Math.round(Math.abs(Math.sin(i * 1.7 + 0.4)) * 5) + (i % 7 === 0 ? 3 : 0)));
  return (
    <div style={{ ...fill, opacity: clamp(enter * 3) * (1 - clamp((lift - 0.5) / 0.5)), transformOrigin: "50% 0%", transform: `translateY(${-lift * 640}px) scale(${lerp(0.94, 1, enter) * lerp(1, 0.86, lift)})` }}>
      <div style={{ ...fill, background: SALMON_BG, opacity: sal }} />
      <div style={{ ...fill, ...SALMON_GRID, opacity: 0.88 * sal }} />
      <div style={{ ...abs({ left: 100, top: 666 }), transform: `rotate(-0.8deg) translateY(${(1 - plate) * 26}px)`, opacity: clamp(plate * 1.5) }}>
        <Card w={880} h={720}>
          <div style={{ ...fill, backgroundImage: "linear-gradient(rgba(20,20,22,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(20,20,22,.05) 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
          <div style={{ ...abs({ left: 0, right: 0, top: 0, height: 74 }), borderBottom: `2px solid ${C.ink}`, display: "flex", alignItems: "center", padding: "0 28px", background: "rgba(255,255,255,.9)" }}>
            <span style={mono(23, C.ink, { letterSpacing: "0.14em" })}>PRODUCT PLATE</span>
            <span style={{ marginLeft: "auto", ...mono(22, C.sub, { letterSpacing: "0.04em" }) }}>rev 0.9.25 · MIT</span>
          </div>
          <svg width={880} height={720} style={{ position: "absolute", left: 0, top: 0 }}>
            {rows.map((_, i) => (
              <line key={i} x1={40} y1={110 + i * 58} x2={840} y2={110 + i * 58} stroke={i === 0 ? C.ink : LN2} strokeWidth={i === 0 ? 2.4 : 1.6} opacity={clamp(plate * 1.4)} />
            ))}
            {bars.map((b, i) => (
              <rect key={i} x={40 + i * 13} y={556 - b * 4} width={b} height={68 + b * 4} fill={C.ink} opacity={0.86 * clamp(plate * 1.4)} />
            ))}
          </svg>
          {rows.map((r, i) => (
            <React.Fragment key={r.k}>
              <div style={{ ...abs({ left: 40, top: 124 + i * 58 }), ...cap(22, C.lead) }}>{r.k}</div>
              <div style={{ ...abs({ left: 250, top: 118 + i * 58 }), ...mono(28, C.ink, { fontWeight: 500, letterSpacing: "0.02em" }), whiteSpace: "nowrap" }}>{r.v}</div>
            </React.Fragment>
          ))}
          <div style={{ ...abs({ left: 40, top: 646 }), ...mono(22, C.sub) }}>github.com/ersinkoc/phonebox · verified 2026-11-21</div>
          {/* the seal */}
          <div style={{ ...abs({ left: 690, top: 452 }), width: 160, height: 160, transform: `rotate(-9deg) scale(${pop(t, A.free - 0.1, 0.34)})`, opacity: clamp(ramp(t, A.free - 0.12, A.free + 0.06) * 2) }}>
            <svg width={160} height={160} viewBox="0 0 160 160">
              <circle cx={80} cy={80} r={74} fill="none" stroke={C.peachD} strokeWidth={4} />
              <circle cx={80} cy={80} r={64} fill="none" stroke={C.peachD} strokeWidth={1.8} />
              <path d="M20,80 L34,80 M126,80 L140,80" stroke={C.peachD} strokeWidth={3} />
            </svg>
            <div style={{ ...abs({ left: 0, right: 0, top: 44 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, letterSpacing: "-0.02em", color: C.peachD }}>MIT</div>
            <div style={{ ...abs({ left: 0, right: 0, top: 90 }), textAlign: "center", ...mono(22, C.peachD, { letterSpacing: "0.16em" }) }}>FREE</div>
          </div>
        </Card>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1432 }), textAlign: "center", ...mono(26, "rgba(60,26,12,.72)"), letterSpacing: "0.16em", opacity: clamp(ramp(t, A.name + 0.3, A.name + 0.54) * 1.4) * sal }}>
        open source · no account · one spare phone
      </div>
    </div>
  );
};

/* ================================================================ 3 · parts list — four rows, four drawn widgets */
const PARTS = [
  { n: "01", t: "CPU", s: "per-core load", w: "cpu" },
  { n: "02", t: "NOW PLAYING", s: "album · artist", w: "music" },
  { n: "03", t: "WEATHER", s: "now · 7 days", w: "weather" },
  { n: "04", t: "CLAUDE SESSIONS", s: "code · waiting", w: "sessions" },
];

const PartArt: React.FC<{ t: number; kind: string; at: number; p: number }> = ({ t, kind, at, p }) => {
  if (kind === "cpu") {
    return (
      <svg width={380} height={150} style={{ display: "block" }}>
        <Ink d="M16,112 L60,112 L60,66 L96,66 L96,98 L132,98 L132,40 L168,40 L168,86 L204,86 L204,52 L240,52 L240,74 L276,74 L276,34 L312,34 L312,66 L352,66" len={560} p={p} color={C.peachLn} w={3} />
        <line x1={16} y1={126} x2={352} y2={126} stroke={LN2} strokeWidth={1.6} />
        <circle cx={312} cy={34} r={5} fill={C.peachLn} opacity={clamp(p * 1.4)} />
      </svg>
    );
  }
  if (kind === "music") {
    const bars = [42, 62, 30, 74, 50, 66, 36, 58];
    return (
      <div style={{ position: "absolute", inset: 0 }}>
        <div style={{ ...abs({ left: 16, top: 30 }), width: 90, height: 90, borderRadius: 12, background: "linear-gradient(150deg,#F6C6AB,#E48F69)", display: "grid", placeItems: "center", opacity: clamp(p * 1.4) }}>
          <svg width={30} height={30} viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" fill={C.ink} />
          </svg>
        </div>
        <div style={{ ...abs({ left: 124, top: 34, right: 16 }), height: 12, borderRadius: 6, background: C.cardLine, opacity: clamp(p * 1.4) }} />
        <div style={{ ...abs({ left: 124, top: 54, right: 96 }), height: 10, borderRadius: 5, background: "rgba(26,26,30,.10)", opacity: clamp(p * 1.4) }} />
        <div style={{ ...abs({ left: 124, top: 82 }), display: "flex", alignItems: "flex-end", gap: 8, height: 50 }}>
          {bars.map((h, i) => (
            <div key={i} style={{ width: 12, height: h * eOut(ramp(t, at + i * 0.03, at + 0.24 + i * 0.03)), borderRadius: 3, background: i < 5 ? C.peachLn : C.cardLine }} />
          ))}
        </div>
      </div>
    );
  }
  if (kind === "weather") {
    return (
      <div style={{ position: "absolute", inset: 0 }}>
        <svg width={380} height={150} style={{ position: "absolute", left: 0, top: 0 }}>
          <g opacity={clamp(p * 1.4)} stroke={C.peachInk} strokeWidth={2.4} fill="none">
            <circle cx={66} cy={78} r={26} />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
              const x1 = 66 + 34 * Math.cos((a * Math.PI) / 180);
              const y1 = 78 + 34 * Math.sin((a * Math.PI) / 180);
              const x2 = 66 + 44 * Math.cos((a * Math.PI) / 180);
              const y2 = 78 + 44 * Math.sin((a * Math.PI) / 180);
              return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
          <Ink d="M136,128 q10,-20 32,-16 q6,-22 30,-15 q24,2 20,22 q20,2 15,19" len={220} p={p} color={LN} w={2.4} />
        </svg>
        <div style={{ ...abs({ left: 140, top: 22 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 56, letterSpacing: "-0.05em", color: C.ink, opacity: clamp(p * 1.4) }}>24°</div>
        <div style={{ ...abs({ left: 252, top: 46 }), ...mono(22, C.sub), opacity: clamp(p * 1.4) }}>clear</div>
        <div style={{ ...abs({ left: 252, top: 70 }), ...mono(22, C.lead), opacity: clamp(p * 1.4) }}>berlin</div>
      </div>
    );
  }
  const SES = [
    { s: "running", c: C.peach },
    { s: "waiting", c: C.peachD },
    { s: "done ✓", c: C.green },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, padding: "12px 16px 0" }}>
      {SES.map((r, i) => (
        <div key={r.s} style={{ display: "flex", alignItems: "center", gap: 12, height: 36, borderBottom: i < 2 ? `1.6px solid ${C.cardLine}` : "none", opacity: clamp(ramp(t, at + i * 0.06, at + 0.2 + i * 0.06) * 2) }}>
          <span style={{ width: 9, height: 9, background: r.c, display: "block" }} />
          <span style={mono(22, C.ink)}>claude-code {i + 1}</span>
          <span style={{ marginLeft: "auto", ...mono(22, i === 2 ? C.greenT : C.sub) }}>{r.s}</span>
        </div>
      ))}
    </div>
  );
};

const ShowScene: React.FC<{ t: number }> = ({ t }) => {
  const beats = [A.cpu, A.music, A.weather, A.sessions];
  const sheet = eOut(ramp(t, B[3] - 0.46, B[3] - 0.32));
  return (
    <Sheet title="FIG 4 · PARTS LIST" right="sheet 04 · live" tag>
      <div style={{ ...abs({ left: 44, top: 96 }), ...cap(22, C.lead) }}>#</div>
      <div style={{ ...abs({ left: 100, top: 96 }), ...cap(22, C.lead) }}>part</div>
      <div style={{ ...abs({ left: 520, top: 96 }), ...cap(22, C.lead) }}>drawn detail</div>
      {PARTS.map((p, i) => {
        const at = beats[i];
        const on = eOut(ramp(t, at - 0.06, at + 0.22));
        const draw = eOut(ramp(t, at + 0.02, at + 0.32));
        const y = 150 + i * 170;
        return (
          <React.Fragment key={p.n}>
            <div style={{ ...abs({ left: 0, top: y }), width: 940, height: 150, borderTop: `1.6px solid ${LN2}`, background: on > 0.5 ? "rgba(255,255,255,.9)" : "transparent", opacity: clamp(sheet * 1.4) }} />
            <div style={{ ...abs({ left: 44, top: y + 44 }), ...mono(34, mix("#B6B1AA", C.peachInk, on), { letterSpacing: "0.04em" }), opacity: clamp(sheet * 1.4) }}>{p.n}</div>
            <div style={{ ...abs({ left: 100, top: y + 30 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 32, letterSpacing: "-0.02em", color: mix("#8A8780", C.ink, on), opacity: clamp(sheet * 1.4), whiteSpace: "nowrap" }}>{p.t}</div>
            <div style={{ ...abs({ left: 100, top: y + 82 }), ...mono(22, mix("#B6B1AA", C.sub, on)), opacity: clamp(sheet * 1.4) }}>{p.s}</div>
            <svg width={940} height={150} style={{ position: "absolute", left: 0, top: y }}>
              <rect x={520} y={12} width={380} height={126} rx={16} fill="none" stroke={LN2} strokeWidth={2} strokeDasharray="10 9" opacity={clamp(sheet * 1.4) * (1 - draw)} />
              <Ink d="M430,75 L516,75" len={90} p={draw} color={C.peachLn} w={2} />
              <Head x={516} y={75} ang={0} p={draw} s={10} />
              <circle cx={430} cy={75} r={4.5} fill={C.peachLn} opacity={clamp(draw * 3)} />
              <rect x={520} y={0} width={380} height={150} rx={16} fill="#FFFFFF" stroke={draw > 0.02 ? C.cardLine : "transparent"} strokeWidth={2} opacity={clamp(draw * 1.4)} />
            </svg>
            <div style={{ ...abs({ left: 520, top: y }), width: 380, height: 150, overflow: "hidden", opacity: clamp(draw * 1.4) }}>
              <PartArt t={t} kind={p.w} at={at} p={draw} />
            </div>
          </React.Fragment>
        );
      })}
    </Sheet>
  );
};

/* ================================================================ 4 · buzz — signal trace on dark */
const TRACE = "M24,212 L120,212 L140,206 L160,214 L300,210 L320,206 L340,214 L360,210 L380,212 L396,150 L404,250 L412,120 L420,268 L428,96 L436,286 L444,140 L452,250 L460,180 L468,232 L476,196 L484,222 L500,210 L560,212 L680,212 L800,210 L876,212";

const BuzzScene: React.FC<{ t: number }> = ({ t }) => {
  const on = darkW(t);
  const trace = eOut(ramp(t, A.buzz + 0.14, ws(43) - 0.04));
  const spike = eOut(ramp(t, ws(43) - 0.04, ws(43) + 0.2));
  const notif = eOut(ramp(t, A.buzz + 0.1, A.buzz + 0.34));
  const buzzing = ramp(t, ws(43) - 0.02, ws(43) + 0.14);
  const shake = Math.sin(t * 44) * 2.6 * buzzing;
  const pulse = 0.5 + 0.5 * Math.sin(t * 8.4);
  const rings = [0, 1, 2];
  return (
    <div style={{ ...fill, background: C.dark, opacity: on }}>
      <DarkBg t={t} />
      <div style={{ ...abs({ left: 170, top: 596 }), transform: `translateX(${shake}px)` }}>
        <svg width={210} height={380} style={{ display: "block", overflow: "visible" }}>
          <PhoneLine x={2} y={2} w={206} h={376} p={1} color="rgba(245,239,234,.85)" w2={3} />
          {rings.map((k) => (
            <g key={k} opacity={(0.16 + 0.4 * pulse) * (1 - k * 0.28)}>
              <path d={`M-6,152 Q ${-34 - k * 32},195 -6,238`} fill="none" stroke={C.peach} strokeWidth={3} strokeLinecap="round" />
              <path d={`M216,152 Q ${244 + k * 32},195 216,238`} fill="none" stroke={C.peach} strokeWidth={3} strokeLinecap="round" />
            </g>
          ))}
        </svg>
      </div>

      {/* the notification, readable */}
      <div style={{ ...abs({ left: 440, top: 636 }), width: 470, borderRadius: 18, background: "rgba(255,255,255,.07)", border: "2px solid rgba(244,168,132,.42)", padding: "20px 24px 22px", opacity: notif, transform: `translateY(${(1 - notif) * 20}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 10, height: 10, background: C.peach, display: "block" }} />
          <span style={mono(22, "rgba(245,239,234,.72)", { letterSpacing: "0.14em" })}>CLAUDE CODE</span>
          <span style={{ marginLeft: "auto", ...mono(22, C.peach, { letterSpacing: "0.1em" }) }}>now</span>
        </div>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, color: C.cream, marginTop: 14, lineHeight: 1.1 }}>Needs your input</div>
        <div style={{ ...mono(22, "rgba(245,239,234,.5)"), marginTop: 12 }}>phonebox-web · waiting</div>
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <span style={{ background: C.peach, color: C.ink, borderRadius: 10, padding: "7px 16px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 22 }}>open</span>
          <span style={{ border: "1.6px solid rgba(245,239,234,.28)", color: "rgba(245,239,234,.72)", borderRadius: 10, padding: "7px 16px", fontFamily: DISPLAY, fontWeight: 700, fontSize: 22 }}>later</span>
        </div>
      </div>

      {/* state */}
      <div style={{ ...abs({ left: 170, top: 1000 }), display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 10, height: 10, display: "block", background: buzzing > 0.5 ? C.peach : "rgba(245,239,234,.4)", opacity: 0.4 + 0.6 * pulse }} />
        <span style={mono(28, buzzing > 0.5 ? C.peach : "rgba(245,239,234,.62)", { letterSpacing: "0.22em" })}>{buzzing > 0.5 ? "BUZZING" : "WAITING"}</span>
      </div>
      <div style={{ ...abs({ right: 90, top: 1004 }), ...mono(24, "rgba(245,239,234,.4)", { letterSpacing: "0.14em" }) }}>CH1 · claude → phone</div>

      {/* oscilloscope */}
      <div style={{ ...abs({ left: 90, top: 1060, width: 900, height: 410 }), borderRadius: 24, border: "2px solid rgba(245,239,234,.16)", background: "rgba(255,255,255,.035)", overflow: "hidden" }}>
        <div style={{ ...fill, backgroundImage: "linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px)", backgroundSize: "38px 38px" }} />
        <div style={{ ...abs({ left: 24, top: 16 }), ...mono(22, "rgba(245,239,234,.45)", { letterSpacing: "0.16em" }) }}>SIGNAL · 2.4 s</div>
        <div style={{ ...abs({ right: 24, top: 16 }), ...mono(22, "rgba(245,239,234,.32)", { letterSpacing: "0.08em" }) }}>example data</div>
        <svg width={900} height={410} style={{ position: "absolute", left: 0, top: 80 }}>
          <path d="M24,212 L876,212" stroke="rgba(245,239,234,.12)" strokeWidth={2} />
          <path d={TRACE} fill="none" stroke="rgba(245,239,234,.80)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - trace)} />
          <path d="M396,150 L404,250 L412,120 L420,268 L428,96 L436,286 L444,140 L452,250 L460,180 L468,232 L476,196 L484,222" fill="none" stroke={C.peach} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - spike)} />
          <circle cx={484} cy={222} r={6} fill={C.peach} opacity={clamp(spike * 3)} />
        </svg>
        <div style={{ ...abs({ left: 24, bottom: 18 }), ...mono(22, "rgba(245,239,234,.35)") }}>t 0</div>
        <div style={{ ...abs({ right: 24, bottom: 18 }), ...mono(22, "rgba(245,239,234,.35)") }}>claude needs you</div>
      </div>
    </div>
  );
};

/* ================================================================ 5 · quota — three gauges, burn-rate forecast */
const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
const Gauge: React.FC<{ t: number; at: number; pct: number; r: number; cx: number; cy: number }> = ({ t, at, pct, r, cx, cy }) => {
  const sweep = eOut(ramp(t, at, at + 0.9));
  const val = pct * sweep;
  const A0 = 150;
  const A1 = 390;
  const ang = (v: number) => A0 + (A1 - A0) * (v / 100);
  const arc = (a: number, b: number) => {
    const [x0, y0] = polar(cx, cy, r, a);
    const [x1, y1] = polar(cx, cy, r, b);
    return `M${x0},${y0} A${r},${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x1},${y1}`;
  };
  const [nx, ny] = polar(cx, cy, r - 24, ang(val));
  const [tx, ty] = polar(cx, cy, r + 4, ang(val));
  return (
    <g>
      <path d={arc(A0, A1)} fill="none" stroke={LN2} strokeWidth={2} />
      {Array.from({ length: 13 }, (_, i) => A0 + i * 20).map((a) => {
        const [x1, y1] = polar(cx, cy, r - 12, a);
        const [x2, y2] = polar(cx, cy, r + 10, a);
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={a <= ang(val) + 0.1 ? C.peachLn : LN2} strokeWidth={2.2} />;
      })}
      <path d={arc(A0, Math.max(A0 + 0.4, ang(val)))} fill="none" stroke={C.peachLn} strokeWidth={6} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={tx} y2={ty} stroke={C.ink} strokeWidth={2} opacity={0.4} />
      <circle cx={cx} cy={cy} r={9} fill={C.ink} />
      <circle cx={cx} cy={cy} r={4} fill="#fff" />
    </g>
  );
};

const QuotaScene: React.FC<{ t: number }> = ({ t }) => {
  const used = eOut(ramp(t, A.quota - 0.12, A.quota + 0.62));
  const proj = eOut(ramp(t, ws(52) - 0.12, ws(54) + 0.16));
  const hit = pop(t, ws(54) + 0.14, 0.3);
  const read = eOut(ramp(t, ws(54) + 0.16, ws(54) + 0.4));
  const G = [
    { pct: 32, label: "SESSION", at: A.quota - 0.18 },
    { pct: 42, label: "WEEKLY", at: A.quota - 0.08 },
    { pct: 5, label: "OPUS", at: A.quota + 0.02 },
  ];
  return (
    <Sheet y={606} h={860} rot={1} title="FIG 6 · QUOTA GAUGES" right="read locally" tag>
      {G.map((g, i) => {
        const cx = 200 + i * 270;
        return (
          <React.Fragment key={g.label}>
            <div style={{ ...abs({ left: cx - 100, top: 112 }), width: 200, textAlign: "center", ...cap(22, C.lead) }}>{g.label}</div>
            <div style={{ ...abs({ left: cx - 100, top: 344 }), width: 200, textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, letterSpacing: "-0.045em", color: C.ink }}>
              {Math.round(g.pct * eOut(ramp(t, g.at, g.at + 0.9)))}%
            </div>
          </React.Fragment>
        );
      })}
      <svg width={940} height={860} style={{ position: "absolute", left: 0, top: 0 }}>
        {G.map((g, i) => (
          <Gauge key={g.label} t={t} at={g.at} pct={g.pct} r={92} cx={200 + i * 270} cy={250} />
        ))}
        <line x1={40} y1={430} x2={900} y2={430} stroke={LN2} strokeWidth={1.6} />
        {/* burn-rate plot */}
        {[480, 536, 592, 648, 704].map((y, k) => (
          <line key={y} x1={100} y1={y} x2={660} y2={y} stroke={k === 0 ? C.peachLn : LN2} strokeWidth={k === 0 ? 2 : 1.4} opacity={k === 0 ? 0.55 : 1} strokeDasharray={k === 0 ? "14 10" : undefined} />
        ))}
        <Ink d="M100,700 L430,592" len={350} p={used} color={C.ink} w={4} />
        <Ink d="M430,592 L600,480" len={210} p={proj} color={C.peachInk} w={4} dash="13 11" />
        <circle cx={430} cy={592} r={7} fill={C.ink} opacity={clamp(used * 1.6)} />
        <circle cx={600} cy={480} r={10 * hit} fill={C.peach} stroke={C.peachD} strokeWidth={2.5} />
        <line x1={600} y1={480} x2={600} y2={470} stroke={C.peachD} strokeWidth={2} opacity={clamp(proj - 0.8)} />
      </svg>
      {/* axis labels */}
      {[
        { y: 480, t: "100" },
        { y: 536, t: "75" },
        { y: 592, t: "50" },
        { y: 648, t: "25" },
        { y: 704, t: "0" },
      ].map((l) => (
        <div key={l.y} style={{ ...abs({ left: 30, top: l.y - 14 }), width: 58, textAlign: "right", ...mono(22, C.lead) }}>{l.t}</div>
      ))}
      <div style={{ ...abs({ left: 100, top: 714 }), ...mono(22, C.lead) }}>now</div>
      <div style={{ ...abs({ left: 400, top: 714 }), ...mono(22, C.lead) }}>+24 h</div>
      <div style={{ ...abs({ left: 570, top: 714 }), ...mono(22, C.lead) }}>+48 h</div>
      <div style={{ ...abs({ left: 100, top: 754 }), display: "flex", gap: 26 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, ...mono(22, C.sub) }}>
          <span style={{ width: 26, height: 3, background: C.ink, display: "block" }} />
          used
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, ...mono(22, C.sub) }}>
          <span style={{ width: 26, height: 3, background: C.peachInk, display: "block" }} />
          projected
        </span>
      </div>
      {/* the forecast readout */}
      <div style={{ ...abs({ left: 690, top: 486 }), ...cap(22, C.lead), opacity: clamp(read * 1.4) }}>forecast</div>
      <div style={{ ...abs({ left: 690, top: 514 }), ...mono(26, C.sub), opacity: clamp(read * 1.4) }}>full in</div>
      <div style={{ ...abs({ left: 690, top: 544 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 68, letterSpacing: "-0.05em", color: C.ink, opacity: clamp(read * 1.4), whiteSpace: "nowrap" }}>1d 5h</div>
      <div style={{ ...abs({ left: 690, top: 634 }), ...mono(22, C.lead), opacity: clamp(read * 1.4) }}>at this burn</div>
    </Sheet>
  );
};

/* ================================================================ 6 · data path — phone ⇄ agent ⇄ os, no cloud, dozens */
const TILE_GLYPHS: string[] = [
  "M8,30 V18 M18,30 V10 M28,30 V22",
  "M18,10 a8,8 0 1,0 0.1,0",
  "M13,10 L27,18 L13,26 Z",
  "M8,20 q5,-12 10,0 q5,12 10,0",
  "M9,9 h8 v8 h-8 z M21,9 h8 v8 h-8 z M9,21 h8 v8 h-8 z",
  "M18,10 v16 M10,18 h16",
  "M10,26 v-8 M18,26 v-16 M26,26 v-11",
  "M9,26 a9,9 0 0,1 18,0",
  "M10,10 h16 v6 h-16 z M10,20 h10 M10,26 h16",
  "M18,8 L20,15 L27,15 L21,19 L23,26 L18,22 L13,26 L15,19 L9,15 L16,15 Z",
  "M9,18 h18 M18,9 v18 M9,9 h18 v18 h-18 z",
  "M11,25 L17,14 L21,20 L25,11",
];

const WidgetsScene: React.FC<{ t: number }> = ({ t }) => {
  const path = eOut(ramp(t, A.widgets - 0.42, A.widgets + 0.18));
  const path2 = eOut(ramp(t, A.widgets - 0.32, A.widgets + 0.28));
  const usb = pop(t, A.usb - 0.04, 0.32);
  const cloudLine = eOut(ramp(t, A.widgets - 0.1, A.widgets + 0.3));
  const strike = eOut(ramp(t, A.cloud - 0.02, A.cloud + 0.26));
  const zero = eOut(ramp(t, A.cloud + 0.04, A.cloud + 0.32));
  const NODES = [
    { x: 60, label: "PHONE", sub: "android 5+" },
    { x: 400, label: "AGENT", sub: "this computer" },
    { x: 740, label: "OS", sub: "win · mac · linux" },
  ];
  return (
    <Sheet y={596} h={880} rot={-0.9} title="FIG 7 · DATA PATH" right="phone ⇄ agent">
      <svg width={940} height={880} style={{ position: "absolute", left: 0, top: 0 }}>
        {NODES.map((n, i) => (
          <g key={n.label}>
            <rect x={n.x} y={140} width={140} height={150} rx={18} fill="#FFFFFF" stroke={path > 0.02 ? C.cardLine : "transparent"} strokeWidth={2} />
            {i === 0 ? <rect x={n.x + 48} y={158} width={44} height={78} rx={9} fill="none" stroke={LN} strokeWidth={2.4} /> : null}
            {i === 0 ? <line x1={n.x + 60} y1={224} x2={n.x + 80} y2={224} stroke={LN} strokeWidth={2} /> : null}
            {i === 1 ? <g stroke={LN} strokeWidth={2.4} fill="none"><rect x={n.x + 38} y={162} width={64} height={48} rx={6} /><line x1={n.x + 70} y1={210} x2={n.x + 70} y2={226} /><line x1={n.x + 54} y1={226} x2={n.x + 86} y2={226} /></g> : null}
            {i === 2 ? <g stroke={LN} strokeWidth={2.4} fill="none"><rect x={n.x + 40} y={160} width={60} height={44} rx={5} /><rect x={n.x + 40} y={212} width={60} height={24} rx={5} /><path d="M52,172 h10 M52,182 h22" transform={`translate(${n.x - 12} 0)`} /></g> : null}
          </g>
        ))}
        {/* the two links */}
        <Ink d="M204,215 L396,215" len={200} p={path} color={C.peachLn} w={3} />
        <Head x={396} y={215} ang={0} p={path} s={12} />
        <Head x={204} y={215} ang={180} p={clamp((path - 0.7) / 0.3)} s={12} />
        <Ink d="M544,215 L736,215" len={200} p={path2} color={C.peachLn} w={3} />
        <Head x={736} y={215} ang={0} p={path2} s={12} />
        <Head x={544} y={215} ang={180} p={clamp((path2 - 0.7) / 0.3)} s={12} />
        {/* agent → cloud, then struck through */}
        <Ink d="M470,294 L470,398" len={110} p={cloudLine} color={LN} w={2.4} dash="10 9" />
        <g opacity={clamp(cloudLine * 1.5)}>
          <path d="M404,486 H512 A20,20 0 0,0 512,446 A28,28 0 0,0 456,440 A18,18 0 0,0 404,486 Z" fill="none" stroke={LN} strokeWidth={2.6} />
        </g>
        <Ink d="M396,404 L544,498" len={210} p={strike} color={C.peachLn} w={7} />
        <Ink d="M544,404 L396,498" len={210} p={strike} color={C.peachLn} w={7} />
      </svg>

      {/* node labels */}
      {NODES.map((n) => (
        <React.Fragment key={n.label}>
          <div style={{ ...abs({ left: n.x, top: 262, width: 140 }), textAlign: "center", ...cap(24, C.ink) }}>{n.label}</div>
          <div style={{ ...abs({ left: n.x - 80, top: 302, width: 300 }), textAlign: "center", ...mono(22, C.lead) }}>{n.sub}</div>
        </React.Fragment>
      ))}
      <div style={{ ...abs({ left: 400, top: 500, width: 140 }), textAlign: "center", ...cap(22, C.lead), opacity: clamp(cloudLine * 1.5) }}>cloud</div>
      <div style={{ ...abs({ left: 580, top: 428 }), ...mono(26, C.peachInk), opacity: clamp(zero * 1.6) }}>0 cloud calls</div>
      <div style={{ ...abs({ left: 580, top: 466 }), ...mono(22, C.sub), opacity: clamp(zero * 1.6) }}>no account · no server</div>

      {/* usb / wi-fi chips, on the first link */}
      <div style={{ ...abs({ left: 178, top: 78 }), display: "flex", gap: 10, transform: `scale(${usb})`, transformOrigin: "0 50%", opacity: clamp(usb * 1.4) }}>
        <Tag text="USB-C" kind="dark" size={26} />
        <Tag text="WI-FI" kind="grey" size={26} />
      </div>

      {/* dozens of widgets, filling row by row */}
      <div style={{ ...abs({ left: 40, top: 578 }), ...cap(22, C.lead) }}>widgets · dozens</div>
      {Array.from({ length: 33 }, (_, k) => {
        const c = k % 11;
        const r = Math.floor(k / 11);
        const ap = eOut(ramp(t, A.widgets - 0.26 + k * 0.021, A.widgets - 0.12 + k * 0.021));
        return (
          <div key={k} style={{ ...abs({ left: 30 + c * 90, top: 612 + r * 90 }), width: 80, height: 80, borderRadius: 14, background: "#fff", border: `2px solid ${C.cardLine}`, display: "grid", placeItems: "center", transform: `scale(${0.62 + 0.38 * ap})`, opacity: clamp(ap * 1.4) }}>
            <svg width={36} height={36} viewBox="0 0 36 36" fill="none" stroke={C.peachInk} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
              <path d={TILE_GLYPHS[k % TILE_GLYPHS.length]} />
            </svg>
          </div>
        );
      })}
    </Sheet>
  );
};

/* ================================================================ 7 · os — compatibility matrix */
const ROWS = [
  { name: "WINDOWS", sub: "agent · .exe", at: 0 },
  { name: "macOS", sub: "agent · .dmg", at: 1 },
  { name: "LINUX", sub: "agent · .AppImage", at: 2 },
];
const COLS = [
  { label: "AGENT", x: 390 },
  { label: "ANDROID", x: 520 },
  { label: "USB", x: 650 },
  { label: "WI-FI", x: 780 },
];

const OsScene: React.FC<{ t: number }> = ({ t }) => {
  const words = [ws(65) - 0.02, ws(66) - 0.02, ws(68) - 0.02]; // windows · mac · linux
  const sheet = eOut(ramp(t, B[7] - 0.46, B[7] - 0.32));
  const dim = eOut(ramp(t, A.os + 0.16, A.os + 0.6));
  const tags = pop(t, A.os + 0.52, 0.3);
  return (
    <Sheet y={620} h={760} rot={1} title="FIG 8 · MATRIX" right="3 / 3 · agent">
      <div style={{ ...abs({ left: 44, top: 100 }), ...cap(22, C.lead), opacity: clamp(sheet * 1.4) }}>target</div>
      {COLS.map((c) => (
        <div key={c.label} style={{ ...abs({ left: c.x - 70, top: 100 }), width: 140, textAlign: "center", ...cap(22, C.lead), opacity: clamp(sheet * 1.4) }}>{c.label}</div>
      ))}
      {ROWS.map((r, i) => {
        const at = words[i];
        const on = eOut(ramp(t, at - 0.1, at + 0.16));
        const y = 152 + i * 112;
        return (
          <React.Fragment key={r.name}>
            <div style={{ ...abs({ left: 44, top: y }), width: 852, height: 100, borderRadius: 14, background: i % 2 === 0 ? "rgba(26,26,30,.045)" : "#FFFFFF", border: `1.6px solid ${C.cardLine}`, opacity: clamp(sheet * 1.4) }} />
            <div style={{ ...abs({ left: 44, top: y }), width: 8, height: 100, background: C.peach, opacity: clamp(sheet * 1.4) * clamp(on * 1.6) }} />
            <div style={{ ...abs({ left: 74, top: y + 10 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, letterSpacing: "-0.025em", color: mix("#B6B1AA", C.ink, on), opacity: clamp(sheet * 1.4), whiteSpace: "nowrap" }}>{r.name}</div>
            <div style={{ ...abs({ left: 76, top: y + 64 }), ...mono(22, mix("#C9C4BC", C.sub, on)), opacity: clamp(sheet * 1.4), whiteSpace: "nowrap" }}>{r.sub}</div>
            {COLS.map((c, k) => {
              const tk = clamp(ramp(t, at + 0.1 + k * 0.06, at + 0.24 + k * 0.06));
              return (
                <div key={c.label} style={{ ...abs({ left: c.x - 30, top: y + 18 }), width: 60, textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, color: C.green, opacity: tk, transform: `scale(${eBack(tk)})` }}>
                  ✓
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
      <svg width={940} height={760} style={{ position: "absolute", left: 0, top: 0 }}>
        <Dim x1={44} x2={896} y={512} p={dim} />
      </svg>
      <div style={{ ...abs({ left: 290, top: 498 }), padding: "0 12px", background: "#fff", ...mono(24, C.peachInk, { letterSpacing: "0.14em" }), opacity: clamp(dim * 1.5) }}>one agent · three desktops</div>
      <div style={{ ...abs({ left: 44, top: 566 }), display: "flex", gap: 12, transform: `scale(${0.72 + 0.28 * tags})`, transformOrigin: "0 50%" }}>
        <Tag text="Android 5+" kind="grey" size={24} />
        <Tag text="USB or Wi-Fi" kind="grey" size={24} />
        <Tag text="no account" kind="salmon" size={24} />
        <Tag text="free · MIT" kind="green" size={24} />
      </div>
      <div style={{ ...abs({ left: 44, top: 656 }), ...mono(22, C.lead), opacity: clamp(tags * 1.2) }}>same widget set on all three · one phone, any desk</div>
    </Sheet>
  );
};

/* ================================================================ headline (one block at a time) */
const Title: React.FC<{ t: number }> = ({ t }) => {
  const words = WORDS_D;
  let k = -1;
  for (let i = 0; i < HB.length; i++) if (t >= words[HB[i]].start - 0.06) k = i;
  if (k < 0) return null;
  const a = HB[k];
  const b = k + 1 < HB.length ? HB[k + 1] : words.length;
  const sal = salmonW(t);
  const drk = darkW(t);
  const lead = drk > 0 ? mix(C.lead, "#9A948B", drk) : mix(C.lead, C.peachD, sal);
  const ink = mix(C.ink, C.cream, drk);
  const len = words.slice(a, b).map((w) => w.w).join(" ").length;
  const size = Math.round(clamp(3240 / Math.max(1, len), 64, 98));
  const markOf = (i: number) => MARKS.find((m) => i >= m.a && i <= m.b);
  const runs: number[][] = [];
  for (let i = a; i < b; i++) {
    const m = markOf(i);
    if (m && i > m.a && runs.length) runs[runs.length - 1].push(i);
    else runs.push([i]);
  }
  const word = (i: number, col?: string) => {
    const w = words[i];
    const p = w.start < 0.06 ? 1 : ramp(t, w.start - 0.06, w.start + 0.05);
    const strong = !!markOf(i) || KEY.has(i);
    return (
      <span key={i} style={{ display: "inline-block", fontWeight: strong ? 800 : 600, color: col ?? (strong ? ink : lead), opacity: clamp(p * 1.8), filter: `blur(${(1 - eOut(p)) * 12}px)`, transform: `translateY(${(1 - eOut(p)) * 12}px)` }}>
        {w.w}
      </span>
    );
  };
  const box = eOut(ramp(t, words[a].start - 0.06, words[a].start + 0.06));
  return (
    <div style={{ ...abs({ left: 66, right: 66, top: 246 }), height: 240, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${(1 - box) * 8}px)` }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", columnGap: size * 0.24, rowGap: size * 0.1, fontFamily: DISPLAY, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.035em", textAlign: "center" }}>
        {runs.map((r) => {
          const m = markOf(r[0]);
          if (!m) return word(r[0]);
          const mk = ramp(t, words[m.b].start - 0.02, words[m.b].start + 0.16);
          const line = sal > 0.5 ? C.peachD : C.peachLn;
          const onSal = sal > 0.5 && m.k === "chip";
          return (
            <span key={r[0]} style={{ position: "relative", display: "inline-flex", gap: size * 0.24, padding: m.k === "chip" ? `0 ${size * 0.12}px` : `0 ${size * 0.06}px` }}>
              {m.k === "chip" ? (
                <span style={{ ...fill, background: onSal ? C.ink : C.peach, borderRadius: size * 0.2, transformOrigin: "0 50%", transform: `scaleX(${eOut(mk)})` }} />
              ) : (
                <span style={{ ...fill, inset: -5, border: `3px solid ${line}`, background: sal > 0.5 ? "transparent" : "rgba(244,168,132,.10)", opacity: mk }}>
                  <Ticks s={13} off={-9} color={line} k={eBack(mk)} />
                </span>
              )}
              <span style={{ position: "relative", display: "inline-flex", gap: size * 0.24 }}>{r.map((i) => word(i, onSal ? C.cream : undefined))}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ================================================================ camera + assemble */
const CAM: CamKey[] = [
  [0, 1.05, 0, 10],
  [B[1], 1.0, 0, -4],
  [B[2], 1.03, 0, 0],
  [B[3], 1.0, 0, 4],
  [B[4], 1.045, 0, 0],
  [B[5], 1.0, 0, -4],
  [B[6], 1.03, 0, 2],
  [B[7], 1.0, 0, 0],
  [A.cta, 1.0, 0, 0],
  [A.end, 1.05, 0, -10],
];

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME_C} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta - 0.1, text: "● recreated demo · not affiliated with PhoneBox" }} />
          <Title t={t} />
        </>
      }
    >
      <Beat t={t} i={0}>
        <HookScene t={t} />
      </Beat>
      <Beat t={t} i={1} origin="830px 916px">
        <DeskScene t={t} />
      </Beat>
      <NameBeat t={t} />
      <Beat t={t} i={3}>
        <ShowScene t={t} />
      </Beat>
      <Beat t={t} i={4}>
        <BuzzScene t={t} />
      </Beat>
      <Beat t={t} i={5}>
        <QuotaScene t={t} />
      </Beat>
      <Beat t={t} i={6}>
        <WidgetsScene t={t} />
      </Beat>
      <Beat t={t} i={7}>
        <OsScene t={t} />
      </Beat>
      <Wipe t={t} a={A.cta - 0.34} b={A.cta - 0.02} />
      <KeywordCta t={t} keyword="PHONE" a={A.cta - 0.34} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </Stage>
  );
};

export const PhoneBoxC: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={{ file: BED_C.file, vol: BED_C.vol }} cues={cuesC()} />
  </AbsoluteFill>
);
