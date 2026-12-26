import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, PGRAD, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, mix, pop, ramp } from "../../theme/lib";
import { Bar, Card, ClaudeMark, Tag, Ticks } from "../../theme/ui";
import { A, BED_A, CHROME_A, HB, KEY, MARKS, VOICE, WORDS, WORDS_D, cuesA, darkW, salmonW } from "./script";

/**
 * PHONEBOX · A "DESK" — the product film. 9 scenes, one voice take (24.8 s).
 *
 * The arc: a spare Android on a desk → docked beside a monitor → the name → the widgets it shows → the dark beat (the
 * phone buzzes) → quotas → dozens of widgets / USB or Wi-Fi / no cloud → three OSes → Comment PHONE.
 * Every scene exits with a move that becomes the next: push into the phone, salmon bursting out of the monitor screen,
 * the salmon frame collapsing into the first widget tile, a push out of the phone's screen, and a salmon diagonal wipe.
 */

/* ================================================================ scene plumbing */
const OUT = 1500;
type Mv = "whipL" | "whipR" | "rise" | "drop" | "push" | "pull" | "none";

const motion = (mv: Mv, p: number, q: number): React.CSSProperties => {
  const e = 1 - p;
  switch (mv) {
    case "whipL":
      return { transform: `translateX(${e * OUT - q * OUT}px)` };
    case "whipR":
      return { transform: `translateX(${-e * OUT + q * OUT}px)` };
    case "rise":
      return { transform: `translateY(${e * OUT - q * OUT}px)` };
    case "drop":
      return { transform: `translateY(${-e * OUT + q * OUT}px)` };
    case "push":
      return { transform: `scale(${lerp(1.3, 1, p)})` };
    case "pull":
      return { transform: `scale(${lerp(1.16, 1, p)})` };
    case "none":
      return {};
  }
};

/** An opaque paper slab (matching the Stage's paper, grid and glow) so a moving scene covers the one behind it. */
const Slab: React.FC<{ t: number }> = ({ t }) => (
  <>
    <div style={{ ...fill, background: `linear-gradient(176deg,${C.paper},${C.paper2})` }} />
    <div style={{ ...abs({ inset: -400 }), backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`, backgroundSize: "64px 64px", transform: `translateY(${-t * 8}px)` }} />
    <div style={{ ...abs({ left: -200, top: 500, width: 1480, height: 1200 }), background: "radial-gradient(closest-side,rgba(240,190,160,.38),rgba(240,190,160,0))" }} />
  </>
);

/** A scene window: arrives 0.34 s early (easing out), leaves 0.34 s before the next beat (easing in). */
const Scene: React.FC<{ t: number; a: number; b: number; mv?: Mv; children: React.ReactNode }> = ({ t, a, b, mv = "push", children }) => {
  if (t < a - 0.4 || t > b + 0.08) return null;
  const p = eOut(ramp(t, a - 0.34, a + 0.02));
  const q = eIn(ramp(t, b - 0.34, b - 0.02));
  return (
    <div style={{ ...fill, ...motion(mv, p, q) }}>
      <Slab t={t} />
      {children}
    </div>
  );
};

/** The white demo card most beats use. */
const CardBox: React.FC<{ title: React.ReactNode; rot?: number; top?: number; h?: number; children: React.ReactNode }> = ({ title, rot = -1, top = 660, h = 760, children }) => (
  <div style={{ ...abs({ left: 70, top }), transform: `rotate(${rot}deg)` }}>
    <Card w={940} h={h}>
      <Bar title={title} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 84, bottom: 0 }}>{children}</div>
    </Card>
  </div>
);

/* ================================================================ shared art */
const Phone: React.FC<{ w?: number; h?: number; rot?: number; screen?: React.ReactNode; cracked?: boolean; busy?: boolean; style?: React.CSSProperties }> = ({ w = 250, h = 470, rot = 0, screen, cracked, busy, style }) => (
  <div style={{ width: w, height: h, borderRadius: w * 0.155, background: C.ink, padding: w * 0.035, boxShadow: "0 34px 60px -26px rgba(20,20,22,.55), inset 0 2px 0 rgba(255,255,255,.14)", transform: `rotate(${rot}deg)`, position: "relative", ...style }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.12, overflow: "hidden", background: C.paper }}>
      {screen}
      {cracked ? (
        <svg width="100%" height="100%" viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={`M${w * 0.1} ${h * 0.06} L${w * 0.46} ${h * 0.42} L${w * 0.36} ${h * 0.72} L${w * 0.52} ${h * 0.98}`} stroke="rgba(255,255,255,.9)" strokeWidth={2.4} fill="none" />
          <path d={`M${w * 0.46} ${h * 0.42} L${w * 0.88} ${h * 0.3} M${w * 0.46} ${h * 0.42} L${w * 0.2} ${h * 0.5} M${w * 0.36} ${h * 0.72} L${w * 0.82} ${h * 0.8}`} stroke="rgba(255,255,255,.75)" strokeWidth={1.8} fill="none" />
        </svg>
      ) : null}
    </div>
    <div style={{ position: "absolute", left: "50%", top: w * 0.018, width: w * 0.26, height: w * 0.035, borderRadius: 20, background: "#000", transform: "translateX(-50%)" }} />
    {busy ? <div style={{ position: "absolute", left: "50%", bottom: w * 0.05, width: w * 0.14, height: w * 0.14, borderRadius: "50%", border: `2px solid rgba(255,255,255,.5)`, transform: "translateX(-50%)" }} /> : null}
  </div>
);

/** Old Android home screen: clock, grey app grid, 12% battery. */
const OldScreen: React.FC<{ t: number; fade?: number }> = ({ t }) => (
  <div style={{ ...fill, background: "linear-gradient(170deg,#3A3632,#242020)", padding: 18, opacity: 1 }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 14, color: "rgba(255,255,255,.6)" }}>
      <span>09:41</span>
      <span style={{ color: C.peach }}>12%</span>
    </div>
    <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, letterSpacing: "-0.05em", color: "#F5EFEA", marginTop: 18 }}>09:41</div>
    <div style={{ fontFamily: MONO, fontSize: 12, color: "rgba(255,255,255,.45)", marginTop: 2 }}>Tue 12 Nov · 2016</div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginTop: 26 }}>
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ height: 34, borderRadius: 9, background: "rgba(255,255,255,.13)", border: i === 4 ? `1.5px solid ${C.peach}` : "1.5px solid rgba(255,255,255,.06)" }} />
      ))}
    </div>
    <div style={{ position: "absolute", left: 18, right: 18, bottom: 22, height: 8, borderRadius: 4, background: "rgba(255,255,255,.14)" }}>
      <div style={{ height: "100%", width: "12%", borderRadius: 4, background: C.peach, opacity: 0.5 + Math.sin(t * 3) * 0.3 }} />
    </div>
  </div>
);

/** Sparks for the CPU widget. */
const SPARK = [18, 26, 22, 38, 30, 46, 40, 58, 52, 66, 61, 74, 68, 84];
const Spark: React.FC<{ t: number; w: number; h: number; grow?: number; stroke?: string; live?: boolean }> = ({ t, w, h, grow = 1, stroke = C.peachLn, live }) => {
  const sh = live ? Math.sin(t * 2.2) * 6 : 0;
  const pts = SPARK.map((v, i) => [i * (w / (SPARK.length - 1)), h - (v / 100 + (live ? Math.sin(t * 3 + i) * 0.05 : 0)) * h * grow - 4 + sh]);
  const path = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <defs>
        <linearGradient id="spk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.peach} stopOpacity={0.42} />
          <stop offset="1" stopColor={C.peach} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={`${path} L${w} ${h} L0 ${h}Z`} fill="url(#spk)" />
      <path d={path} fill="none" stroke={stroke} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={5} fill={C.peachLn} />
    </svg>
  );
};

/** A mini widget tile: label + art. Used at two sizes. */
const Tile: React.FC<{ t: number; x: number; y: number; w: number; h: number; label: string; hi: number; children: React.ReactNode }> = ({ x, y, w, h, label, hi, children }) => (
  <div style={{ ...abs({ left: x, top: y, width: w, height: h }), background: hi > 0.02 ? "#FFFDFB" : "#F7F4EF", border: `2px solid ${hi > 0.4 ? C.peachLn : "#ECE8E2"}`, borderRadius: 22, transform: `scale(${1 + 0.045 * hi})`, boxShadow: hi > 0.4 ? `0 26px 44px -22px rgba(151,83,60,${0.3 + 0.3 * hi})` : "none", overflow: "hidden", opacity: 0.66 + 0.34 * hi }}>
    <div style={{ ...abs({ left: 18, top: 14, right: 18 }), display: "flex", alignItems: "center", gap: 8, fontFamily: MONO, fontSize: 15, letterSpacing: "0.1em", color: hi > 0.4 ? C.ink : C.sub }}>
      <span style={{ width: 8, height: 8, background: hi > 0.4 ? C.peachLn : "#CFCBC4" }} />
      {label}
      <span style={{ marginLeft: "auto", color: hi > 0.4 ? C.peachD : "#B6B1AA" }}>{hi > 0.4 ? "●" : "○"}</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 44, bottom: 0 }}>{children}</div>
  </div>
);

/* ================================================================ 1 · hook — the spare phone on the desk */
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.desk + 0.06) return null;
  const p = eIn(ramp(t, A.desk - 0.34, A.desk - 0.02));
  const ap = eOut(ramp(t, 0.1, 0.44));
  const phoneUp = eOut(ramp(t, 0.16, 0.56));
  return (
    <div style={{ ...fill, transform: `scale(${lerp(1, 1.75, p)})`, transformOrigin: "485px 1015px", opacity: 1 - p * 0.85 }}>
      <div style={{ ...abs({ left: 60, top: 640 }), width: 960, height: 900, borderRadius: 30, background: C.card, border: `2px solid ${C.cardLine}`, boxShadow: "0 34px 70px -24px rgba(70,58,46,.30)", overflow: "hidden", transform: `translateY(${(1 - ap) * 60}px)`, opacity: 1 }}>
        {/* desk surface */}
        <div style={{ ...fill, background: "linear-gradient(180deg,#FCFAF7,#F4F0EA)" }} />
        <div style={{ ...abs({ inset: 0 }), backgroundImage: `linear-gradient(rgba(20,20,22,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(20,20,22,.045) 1px,transparent 1px)`, backgroundSize: "48px 48px" }} />
        <div style={{ ...abs({ left: 46, top: 40, right: 46 }), display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 22, letterSpacing: "0.12em", color: C.sub }}>
          <span>DESK · 21:17</span>
          <span>1 SPARE PHONE</span>
        </div>
        {/* bin, mono line work */}
        <svg width={200} height={260} viewBox="0 0 200 260" style={{ position: "absolute", right: 74, top: 300, opacity: 0.55 }}>
          <path d="M34 62h132l-14 176a16 16 0 0 1-16 14H64a16 16 0 0 1-16-14z" fill="none" stroke={C.ink} strokeWidth={4} />
          <path d="M24 62h152M74 40h52l10 22H64z" fill="none" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
          <path d="M76 100l6 120M100 100v120M124 100l-6 120" stroke={C.ink} strokeWidth={3} opacity={0.5} />
        </svg>
        <div style={{ ...abs({ right: 40, top: 566 }), width: 210, textAlign: "center", fontFamily: MONO, fontSize: 20, color: C.lead, letterSpacing: "0.08em" }}>waste bin</div>
        {/* the phone, lifted onto the desk */}
        <div style={{ ...abs({ left: 286, top: 128 + (1 - phoneUp) * 120 }), opacity: clamp(phoneUp * 2) }}>
          <Phone w={300} h={566} rot={-9} cracked screen={<OldScreen t={t} />} />
          <div style={{ position: "absolute", left: -18, bottom: -26, width: 306, height: 34, borderRadius: "50%", background: "rgba(70,58,46,.16)", filter: "blur(6px)" }} />
        </div>
        {/* battery + annotation */}
        <div style={{ ...abs({ left: 46, top: 104 }), opacity: clamp(ramp(t, 0.3, 0.5) * 3), transform: `translateX(${(1 - eOut(ramp(t, 0.3, 0.56))) * -20}px)` }}>
          <Tag text="battery 12%" kind="salmon" size={26} />
        </div>
        <div style={{ ...abs({ left: 46, top: 176 }), width: 190, fontFamily: MONO, fontSize: 21, lineHeight: 1.5, color: C.sub, opacity: clamp(ramp(t, 0.42, 0.62) * 3) }}>
          2016
          <br />
          cracked
          <br />
          but alive
        </div>
        <div style={{ ...abs({ left: 40, right: 40, bottom: 34 }), display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: MONO, fontSize: 22, color: C.lead }}>
          <span>0 apps opened this year</span>
          <span style={{ color: C.peachD }}>still works</span>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 2 · desk panel — docked beside the monitor */
const MON_S = { x: 140, y: 760, w: 600, h: 360 }; // monitor screen in page coords (the salmon burst starts here)
const DeskScene: React.FC<{ t: number }> = ({ t }) => {
  const cable = eOut(ramp(t, A.desk + 0.16, A.desk + 0.62));
  const plug = pop(t, A.desk + 0.5, 0.3);
  const screen = eOut(ramp(t, A.desk + 0.04, A.desk + 0.4));
  const rows = ["cpu 23%", "music", "24°", "claude 2"];
  return (
    <>
      <CardBox title={<>PhoneBox · <b style={{ color: C.peachInk }}>desk panel</b></>} rot={-0.8} h={706}>
        <div style={{ position: "relative", height: "100%" }}>
          {/* monitor */}
          <div style={{ ...abs({ left: 70, top: 78 }), width: 620, height: 396, borderRadius: 18, background: C.ink, padding: 14, boxShadow: "0 26px 50px -24px rgba(0,0,0,.55)" }}>
            <div style={{ position: "relative", height: "100%", borderRadius: 10, overflow: "hidden", background: "linear-gradient(170deg,#26221F,#1B1816)" }}>
              <div style={{ ...abs({ left: 18, top: 12, right: 18 }), display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 18, color: "rgba(245,239,234,.6)" }}>
                <span>21:17 · tue</span>
                <span style={{ color: C.peach }}>phonebox</span>
              </div>
              <div style={{ ...abs({ left: 18, top: 48, width: 280, height: 150 }), borderRadius: 12, background: "rgba(255,255,255,.055)", border: "1px solid rgba(255,255,255,.08)", overflow: "hidden" }}>
                <div style={{ ...abs({ left: 14, top: 10 }), fontFamily: MONO, fontSize: 14, color: "rgba(245,239,234,.55)", letterSpacing: "0.1em" }}>CPU</div>
                <div style={{ ...abs({ left: 14, top: 26 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, color: C.cream, letterSpacing: "-0.04em" }}>{Math.round(23 + Math.sin((t - A.desk) * 3.1) * 4)}%</div>
                <div style={{ ...abs({ left: 0, right: 0, bottom: 0 }), opacity: screen }}><Spark t={t} w={280} h={70} live /></div>
              </div>
              <div style={{ ...abs({ left: 312, top: 48, width: 258, height: 150 }), borderRadius: 12, background: "rgba(255,255,255,.055)", border: "1px solid rgba(255,255,255,.08)", padding: 14 }}>
                <div style={{ fontFamily: MONO, fontSize: 14, color: "rgba(245,239,234,.55)", letterSpacing: "0.1em" }}>NOW PLAYING</div>
                <div style={{ display: "flex", gap: 12, marginTop: 12, alignItems: "center" }}>
                  <div style={{ width: 52, height: 52, borderRadius: 10, background: "linear-gradient(150deg,#F6C6AB,#E48F69)" }} />
                  <div>
                    <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 20, color: C.cream }}>Night Shift</div>
                    <div style={{ fontFamily: MONO, fontSize: 14, color: "rgba(245,239,234,.5)" }}>2:41 / 3:58</div>
                  </div>
                </div>
              </div>
              <div style={{ ...abs({ left: 18, bottom: 16, right: 18, height: 44, borderRadius: 10, background: "rgba(255,255,255,.05)", display: "flex", alignItems: "center", gap: 14, padding: "0 14px", fontFamily: MONO, fontSize: 15, color: "rgba(245,239,234,.6)" }) }}>
                {rows.map((r, i) => (
                  <span key={r} style={{ opacity: clamp(ramp(t, A.desk + 0.3 + i * 0.05, A.desk + 0.45 + i * 0.05) * 3), color: i === 3 ? C.peach : undefined }}>{r}</span>
                ))}
                <span style={{ marginLeft: "auto", color: C.green }}>● live</span>
              </div>
            </div>
          </div>
          <div style={{ ...abs({ left: 320, top: 474, width: 120, height: 70 }), borderLeft: "16px solid transparent", borderRight: "16px solid transparent", borderTop: `46px solid ${C.ink}`, marginLeft: -40 }} />
          <div style={{ ...abs({ left: 220, top: 540, width: 320, height: 14, borderRadius: 7, background: C.ink, opacity: 0.9 }) }} />
          {/* docked phone */}
          <div style={{ ...abs({ left: 690, top: 96 }), transform: `rotate(3deg)` }}>
            <Phone w={186} h={352} screen={
              <div style={{ ...fill, background: "linear-gradient(170deg,#FCFAF7,#EFEBE4)", padding: 10 }}>
                <div style={{ fontFamily: MONO, fontSize: 9, color: C.sub, letterSpacing: "0.1em" }}>PHONEBOX</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
                  {[C.peach, "#EDE9E2", "#EDE9E2", C.ink].map((c, i) => (
                    <div key={i} style={{ height: 54, borderRadius: 7, background: c, opacity: i === 3 ? 0.9 : 0.85, boxShadow: i === 0 ? `0 0 0 2px rgba(224,135,95,${0.3 + 0.3 * Math.sin(t * 4)})` : "none" }} />
                  ))}
                </div>
                <div style={{ marginTop: 8, height: 6, borderRadius: 3, background: C.peachLn, width: "46%" }} />
                <div style={{ marginTop: 6, height: 6, borderRadius: 3, background: "#DDD8D0", width: "70%" }} />
              </div>
            } />
            <div style={{ ...abs({ left: 60, bottom: -14 }), width: 70, height: 10, borderRadius: 5, background: C.ink, opacity: 0.55 }} />
          </div>
          {/* the cable, drawn */}
          <svg width={960} height={760} viewBox="0 0 960 760" style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
            <path d="M783 452 C 783 520 700 546 600 548 C 570 549 552 548 540 546" fill="none" stroke={C.peachLn} strokeWidth={9} strokeLinecap="round" strokeDasharray={300} strokeDashoffset={300 * (1 - cable)} />
            <g opacity={clamp(plug * 2)} transform={`translate(526 526) scale(${0.7 + 0.3 * plug})`}>
              <rect x={0} y={0} width={34} height={46} rx={8} fill={C.peach} stroke={C.peachLn} strokeWidth={3} />
              <rect x={9} y={46} width={16} height={10} rx={3} fill={C.peachLn} />
            </g>
          </svg>
          <div style={{ ...abs({ left: 598, top: 488 }), transform: `scale(${pop(t, A.desk + 0.62, 0.3)})`, transformOrigin: "0 50%" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: C.greenBg, border: "2px solid #BFE3C6", color: C.greenT, borderRadius: 30, padding: "8px 20px", fontFamily: MONO, fontSize: 20 }}>docked ✓ · 21:17</span>
          </div>
          <div style={{ ...abs({ left: 70, top: 590 }), width: 520, fontFamily: MONO, fontSize: 22, lineHeight: 1.45, color: C.lead }}>
            one USB-C cable · power + data
            <br />
            <span style={{ color: C.peachD }}>the phone runs the panel</span>
          </div>
        </div>
      </CardBox>
    </>
  );
};

/* ================================================================ 3 · the name (full salmon) */
const NameScene: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.name - 0.4 || t > A.show + 0.08) return null;
  const burst = eInOut(ramp(t, A.name - 0.34, A.name + 0.04));
  const out = eIn(ramp(t, A.show - 0.3, A.show + 0.02));
  const box = eOut(ramp(t, A.name + 0.12, A.name + 0.44));
  const icons = eOut(ramp(t, A.name + 0.12, A.name + 0.4));
  const chips = pop(t, A.free - 0.06, 0.34);
  const push = lerp(1, 1.035, ramp(t, A.name, A.free + 0.5));
  return (
    <div style={{ ...fill, transformOrigin: "290px 825px", transform: `scale(${lerp(1, 0.34, out) * push})`, opacity: clamp(burst * 2) * (1 - out) }}>
      {/* the salmon burst: starts exactly on the monitor's screen rect */}
      <div style={{ position: "absolute", left: lerp(MON_S.x, 0, burst), top: lerp(MON_S.y - 0, 0, burst), width: lerp(MON_S.w, 1080, burst), height: lerp(MON_S.h, 1920, burst), borderRadius: lerp(10, 0, burst), background: SALMON_BG, boxShadow: "0 0 0 3px rgba(120,50,20,.14)" }} />
      <div style={{ ...fill, ...SALMON_GRID, opacity: 0.85 * burst }} />
      {/* icon grid behind the name */}
      <div style={{ ...abs({ left: 0, right: 0, top: 700 }), display: "flex", justifyContent: "center", gap: 24, transform: `translateX(${lerp(-70, 70, ramp(t, A.name, A.show))}px)`, opacity: icons }}>
        {[0, 1, 2, 3, 4].map((k) => (
          <div key={k} style={{ width: 104, height: 104, borderRadius: 26, background: k === 2 ? "rgba(255,255,255,.72)" : "rgba(255,255,255,.30)", border: "3px solid rgba(120,50,20,.30)", transform: `translateY(${(1 - icons) * 30}px) scale(${0.7 + 0.3 * eBack(ramp(t, A.name + 0.2 + k * 0.07, A.name + 0.5 + k * 0.07))})`, display: "grid", placeItems: "center", fontFamily: MONO, fontSize: 38, color: "rgba(60,26,12,.72)", boxShadow: "0 12px 24px -14px rgba(120,50,20,.4)" }}>{["▤", "◔", "◍", "▦", "◎"][k]}</div>
        ))}
      </div>
      {/* the name */}
      <div style={{ ...abs({ left: 40, right: 40, top: 872 }), textAlign: "center" }}>
        <div style={{ position: "relative", display: "inline-block", padding: "10px 30px 18px", transform: `scale(${lerp(0.96, 1.015, ramp(t, A.name, A.show))}) rotate(${lerp(-0.6, 0.4, ramp(t, A.name, A.show))}deg)` }}>
          <div style={{ ...fill, inset: -6, border: `5px solid ${C.ink}`, background: "rgba(255,255,255,.16)", opacity: box, transform: `scaleX(${eOut(box)})`, transformOrigin: "50% 50%" }} />
          <Ticks s={26} off={-16} color={C.ink} k={eBack(box)} />
          <span style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 800, fontSize: 186, letterSpacing: "-0.06em", lineHeight: 1, color: C.ink }}>PhoneBox</span>
        </div>
        <div style={{ marginTop: 34, fontFamily: MONO, fontSize: 26, letterSpacing: "0.18em", color: "#7D4430", opacity: clamp(ramp(t, A.name + 0.3, A.name + 0.5) * 3) }}>
          OLD PHONE → DESK PANEL
        </div>
      </div>
      {/* the two facts */}
      <div style={{ ...abs({ left: 0, right: 0, top: 1218 }), display: "flex", justifyContent: "center", gap: 16, transform: `scale(${chips})` }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: C.ink, color: C.cream, borderRadius: 40, padding: "12px 26px", fontFamily: MONO, fontSize: 26 }}>MIT · free</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,.72)", color: "#5A2C19", borderRadius: 40, padding: "12px 26px", fontFamily: MONO, fontSize: 26 }}>open source</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,.72)", color: "#5A2C19", borderRadius: 40, padding: "12px 26px", fontFamily: MONO, fontSize: 26 }}>4,472 ★</span>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1312 }), textAlign: "center", fontFamily: MONO, fontSize: 22, color: "#8C4A2C", opacity: clamp(ramp(t, A.free - 0.1, A.free + 0.1) * 3) }}>
        rev 0.9.25 · github.com/ersinkoc/phonebox
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1450 }), textAlign: "center", fontFamily: MONO, fontSize: 20, letterSpacing: "0.14em", color: "rgba(80,36,18,.62)", opacity: clamp(ramp(t, A.free + 0.06, A.free + 0.26) * 3) }}>
        ONE SPARE PHONE · ONE CABLE · NO ACCOUNT
      </div>
    </div>
  );
};

/* ================================================================ 4 · live widgets */
const W1 = { x: 34, y: 112, w: 420, h: 300 };
const WidgetScene: React.FC<{ t: number }> = ({ t }) => {
  const nx = W1.x + 28 + 420, ny = W1.y + 18 + 300; // second column / row origins inside the card
  const SUB = [A.cpu, A.music, A.weather, A.sessions];
  /** 1 while a tile owns the frame, easing out once the next sub-beat arrives. */
  const hiAt = (i: number) => {
    const a = SUB[i];
    const b = i + 1 < SUB.length ? SUB[i + 1] : 1e9;
    return ramp(t, a - 0.1, a + 0.14) * (1 - ramp(t, b + 0.04, b + 0.3));
  };
  const H = SUB.map((_, i) => hiAt(i));
  const wave = (i: number) => 0.3 + 0.7 * Math.abs(Math.sin(t * 7 + i * 1.7)) * (t > A.music ? 1 : 0);
  return (
    <CardBox title={<>desk panel · <b style={{ color: C.peachInk }}>live widgets</b></>} rot={-0.7} h={780}>
      <div style={{ position: "relative", height: "100%" }}>
        {/* CPU */}
        <Tile t={t} x={W1.x} y={W1.y} w={W1.w} h={W1.h} label="CPU" hi={H[0]}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, padding: "0 22px" }}>
            <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 78, letterSpacing: "-0.055em", lineHeight: 1 }}>{Math.round(23 * eOut(ramp(t, A.cpu - 0.1, A.cpu + 0.4)))}%</span>
            <span style={{ fontFamily: MONO, fontSize: 18, color: C.sub, paddingBottom: 12 }}>4 cores</span>
          </div>
          <div style={{ padding: "6px 16px 0" }}><Spark t={t} w={W1.w - 32} h={110} grow={eOut(ramp(t, A.cpu - 0.1, A.cpu + 0.5))} /></div>
        </Tile>
        {/* Now playing */}
        <Tile t={t} x={nx} y={W1.y} w={W1.w} h={W1.h} label="NOW PLAYING" hi={H[1]}>
          <div style={{ display: "flex", gap: 16, padding: "0 20px", alignItems: "center" }}>
            <div style={{ width: 96, height: 96, borderRadius: 14, background: "linear-gradient(150deg,#F6C6AB,#E48F69)", display: "grid", placeItems: "center" }}>
              <svg width={34} height={34} viewBox="0 0 24 24" fill={C.ink}><path d="M8 5v14l11-7z" /></svg>
            </div>
            <div>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 26, letterSpacing: "-0.02em" }}>Night Shift</div>
              <div style={{ fontFamily: MONO, fontSize: 16, color: C.sub, marginTop: 4 }}>2:41 / 3:58</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 96, padding: "0 20px", marginTop: 10 }}>
            {Array.from({ length: 22 }, (_, i) => (
              <div key={i} style={{ flex: 1, height: `${18 + 78 * wave(i)}%`, borderRadius: 3, background: i / 22 < 0.62 ? C.peachLn : "#DDD8D0" }} />
            ))}
          </div>
        </Tile>
        {/* Weather */}
        <Tile t={t} x={W1.x} y={ny} w={W1.w} h={W1.h} label="WEATHER" hi={H[2]}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "0 22px" }}>
            <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 96, letterSpacing: "-0.06em", lineHeight: 1 }}>24°</span>
            <div style={{ paddingTop: 12 }}>
              <div style={{ fontFamily: MONO, fontSize: 17, color: C.sub }}>clear</div>
              <div style={{ fontFamily: MONO, fontSize: 17, color: C.lead, marginTop: 4 }}>Berlin</div>
            </div>
            <svg width={72} height={72} viewBox="0 0 24 24" style={{ marginLeft: "auto" }} fill="none" stroke={C.peachInk} strokeWidth={1.8}>
              <circle cx="12" cy="12" r="4.6" />
              <path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7" />
            </svg>
          </div>
          <div style={{ display: "flex", gap: 10, padding: "16px 22px 0" }}>
            {["wed 25°", "thu 22°", "fri 19°", "sat 21°"].map((d, i) => (
              <span key={d} style={{ fontFamily: MONO, fontSize: 15, color: C.sub, background: "#F1EDE7", borderRadius: 8, padding: "7px 10px", opacity: clamp(ramp(t, A.weather + 0.06 + i * 0.04, A.weather + 0.2 + i * 0.04) * 3) }}>{d}</span>
            ))}
          </div>
        </Tile>
        {/* Claude sessions */}
        <Tile t={t} x={nx} y={ny} w={W1.w} h={W1.h} label="CLAUDE CODE" hi={H[3]}>
          <div style={{ padding: "0 20px" }}>
            {[
              ["phonebox-web", "running", C.peach],
              ["reel-editor", "waiting", C.green],
            ].map(([name, state, dot], i) => (
              <div key={name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: i === 0 ? "2px solid #EFEBE4" : "none", opacity: clamp(ramp(t, A.show + 0.34 + i * 0.08, A.show + 0.5 + i * 0.08) * 3) }}>
                <span style={{ width: 34, height: 34, borderRadius: 10, background: "#F7F3EE", display: "grid", placeItems: "center" }}><ClaudeMark size={20} /></span>
                <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 24 }}>{name}</span>
                <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 7, fontFamily: MONO, fontSize: 15, color: state === "waiting" ? C.greenT : C.sub }}>
                  <span style={{ width: 9, height: 9, borderRadius: 5, background: dot }} />
                  {state}
                </span>
              </div>
            ))}
            <div style={{ marginTop: 12, fontFamily: MONO, fontSize: 15, color: C.lead }}>+ codex · cursor · opencode</div>
          </div>
        </Tile>
        <div style={{ ...abs({ left: 34, right: 34, bottom: 6 }), display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 18, color: C.lead }}>
          <span>one panel · everything at a glance</span>
          <span style={{ color: C.peachD }}>21:17</span>
        </div>
      </div>
    </CardBox>
  );
};

/** The widget grid grows out of the first tile's position — the salmon frame collapses into it. */
const GrowFromTile: React.FC<{ t: number; a: number; b: number; children: React.ReactNode }> = ({ t, a, b, children }) => {
  if (t < a - 0.4 || t > b + 0.08) return null;
  const p = eOut(ramp(t, a - 0.34, a + 0.04));
  const q = eIn(ramp(t, b - 0.34, b - 0.02));
  return (
    <div style={{ ...fill, transformOrigin: "290px 825px", transform: `scale(${lerp(0.3, 1, p) * lerp(1, 0.9, q * 0.5)}) translateY(${-260 * q}px)` }}>
      <Slab t={t} />
      {children}
    </div>
  );
};

/* ================================================================ 5 · the buzz (full dark) */
const BuzzScene: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.buzz - 0.4 || t > A.quota + 0.1) return null;
  const enter = eOut(ramp(t, A.buzz - 0.34, A.buzz + 0.02));
  const out = eIn(ramp(t, A.quota - 0.34, A.quota - 0.02));
  const buzz = clamp(ramp(t, A.buzz + 0.3, A.buzz + 0.5) * (1 - ramp(t, A.quota - 0.5, A.quota - 0.3)));
  const shake = Math.sin(t * 46) * 3.2 * buzz;
  const ring = (k: number) => {
    const p = ((t - A.buzz - 0.36 + k * 0.22) / 0.9) % 1;
    return buzz > 0 ? Math.max(0, p) : 0;
  };
  return (
    <div style={{ ...fill, transform: `translateY(${(1 - enter) * -1400}px) scale(${lerp(1, 2.05, out)})`, transformOrigin: "540px 1010px" }}>
      <DarkBg t={t} />
      <div style={{ ...abs({ left: 0, right: 0, top: 694 }), display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", transform: `translateX(${shake}px)` }}>
          {[0, 1, 2, 3].map((k) => {
            const p = ring(k);
            return (
              <div key={k} style={{ position: "absolute", left: "50%", top: "50%", width: 470 + p * 520, height: 470 + p * 520, marginLeft: -(470 + p * 520) / 2, marginTop: -(470 + p * 520) / 2, borderRadius: "50%", border: `4px solid rgba(244,168,132,${0.55 * (1 - p)})`, opacity: buzz }} />
            );
          })}
          <Phone w={380} h={700} screen={
            <div style={{ ...fill, background: "linear-gradient(170deg,#2A2522,#1B1816)", padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 12, color: "rgba(245,239,234,.45)", letterSpacing: "0.12em" }}>
                <span>PHONEBOX · 21:17</span>
                <span style={{ color: C.peach }}>●</span>
              </div>
              <div style={{ marginTop: 26, borderRadius: 18, background: "rgba(255,255,255,.075)", border: "1px solid rgba(244,168,132,.40)", padding: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <ClaudeMark size={24} color={C.peach} />
                  <span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.1em", color: "rgba(245,239,234,.65)" }}>CLAUDE CODE</span>
                  <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 12, color: C.peach }}>now</span>
                </div>
                <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, color: C.cream, marginTop: 12, lineHeight: 1.1 }}>Needs your input</div>
                <div style={{ fontFamily: MONO, fontSize: 12, color: "rgba(245,239,234,.55)", marginTop: 7 }}>phonebox-web · waiting</div>
                <div style={{ display: "flex", gap: 9, marginTop: 14 }}>
                  <span style={{ flex: 1, textAlign: "center", background: C.peach, color: C.ink, borderRadius: 9, padding: "9px 0", fontSize: 14, fontFamily: DISPLAY, fontWeight: 800 }}>open session</span>
                  <span style={{ flex: 1, textAlign: "center", border: "1px solid rgba(255,255,255,.28)", color: "rgba(245,239,234,.75)", borderRadius: 9, padding: "9px 0", fontSize: 14, fontFamily: DISPLAY, fontWeight: 700 }}>later</span>
                </div>
              </div>
              <div style={{ marginTop: 22, fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", color: "rgba(245,239,234,.42)" }}>SESSIONS</div>
              {[
                ["phonebox-web", "waiting", true],
                ["reel-editor", "working", false],
                ["caption-bot", "done", false],
              ].map(([name, state, hot], i) => (
                <div key={name as string} style={{ display: "flex", alignItems: "center", gap: 11, padding: "13px 0", borderBottom: i < 2 ? "1px solid rgba(255,255,255,.08)" : "none", opacity: clamp(ramp(t, A.buzz + 0.2 + i * 0.07, A.buzz + 0.36 + i * 0.07) * 3) }}>
                  <span style={{ width: 30, height: 30, borderRadius: 9, background: "rgba(255,255,255,.08)", display: "grid", placeItems: "center" }}><ClaudeMark size={17} color="rgba(245,239,234,.7)" /></span>
                  <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 21, color: C.cream }}>{name as string}</span>
                  <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 6, fontFamily: MONO, fontSize: 12, color: hot ? C.peach : "rgba(245,239,234,.5)" }}>
                    <span style={{ width: 8, height: 8, borderRadius: 4, background: hot ? C.peach : state === "done" ? C.green : "rgba(255,255,255,.35)" }} />
                    {state as string}
                  </span>
                </div>
              ))}
              {buzz > 0.3 ? (
                <div style={{ ...abs({ left: 18, right: 18, bottom: 16 }), fontFamily: MONO, fontSize: 11, letterSpacing: "0.18em", color: C.peach, textAlign: "center" }}>BUZZ · BUZZ · BUZZ</div>
              ) : null}
            </div>
          } />
        </div>
      </div>
      <div style={{ ...abs({ left: 786, top: 1004 }), fontFamily: MONO, fontSize: 21, lineHeight: 1.5, color: "#B3A79F", opacity: buzz, textAlign: "left" }}>
        <span style={{ color: C.peach }}>waiting</span>
        <br />
        <span style={{ fontSize: 16, color: "#8C8078" }}>state → buzz</span>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1490 }), textAlign: "center", fontFamily: MONO, fontSize: 26, letterSpacing: "0.16em", color: "#9A8D85", opacity: clamp(ramp(t, A.buzz + 0.5, A.buzz + 0.7) * 3) }}>
        the desk tells you
      </div>
    </div>
  );
};

/* ================================================================ 6 · quotas + burn rate */
const Ring: React.FC<{ t: number; at: number; pct: number; label: string; x: number; y: number; r?: number; note: string }> = ({ t, at, pct, label, x, y, r = 78, note }) => {
  const p = eOut(ramp(t, at + 0.05, at + 0.6));
  const len = 2 * Math.PI * r;
  const val = Math.round(pct * p);
  const size = (r + 20) * 2;
  return (
    <div style={{ ...abs({ left: x - size / 2, top: y - size / 2 }), width: size, textAlign: "center" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EDE9E3" strokeWidth={16} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={pct > 40 ? C.peach : C.peachLn} strokeWidth={16} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - (pct / 100) * p)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: size / 2 - 34, fontFamily: DISPLAY, fontWeight: 800, fontSize: 50, letterSpacing: "-0.04em", lineHeight: 1 }}>{val}%</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: size + 6, fontFamily: MONO, fontSize: 19, color: C.ink, letterSpacing: "0.1em" }}>{label}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: size + 34, fontFamily: MONO, fontSize: 15, color: C.lead }}>{note}</div>
    </div>
  );
};

const QuotaScene: React.FC<{ t: number }> = ({ t }) => {
  const prog = eOut(ramp(t, A.quota + 0.3, A.quota + 1.0));
  const stamp = pop(t, A.quota + 0.62, 0.34);
  const pts = [[0, 96], [90, 84], [180, 88], [270, 66], [360, 58], [450, 40], [540, 30], [630, 12]];
  const path = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <CardBox title={<>Claude limits · <b style={{ color: C.peachInk }}>burn rate</b></>} rot={0.9} h={800}>
      <div style={{ position: "relative", height: "100%" }}>
        <Ring t={t} at={A.quota + 0.02} pct={32} label="SESSION" note="5-hour" x={190} y={218} />
        <Ring t={t} at={A.quota + 0.1} pct={42} label="WEEKLY" note="resets mon" x={470} y={218} />
        <Ring t={t} at={A.quota + 0.18} pct={5} label="CODEX" note="today" x={750} y={218} />
        <div style={{ ...abs({ left: 40, right: 40, top: 366 }), height: 2, background: "#EFEBE4" }} />
        <div style={{ ...abs({ left: 44, top: 386 }) }}>
          <div style={{ fontFamily: MONO, fontSize: 19, letterSpacing: "0.1em", color: C.sub }}>BURN RATE · NEXT 6 H</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 6 }}>
            <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, letterSpacing: "-0.045em", lineHeight: 1.05 }}>session full in 1d 5h</span>
            <span style={{ transform: `scale(${stamp})`, transformOrigin: "0 50%" }}><Tag text="on track" kind="green" size={21} /></span>
          </div>
        </div>
        {/* chart */}
        <div style={{ ...abs({ left: 44, top: 486 }), width: 852, height: 150 }}>
          <svg width={852} height={150} viewBox="0 0 852 150">
            {[0, 1, 2, 3].map((k) => (
              <line key={k} x1={0} y1={k * 38 + 10} x2={852} y2={k * 38 + 10} stroke="#EFEBE4" strokeWidth={2} />
            ))}
            <path d={path} fill="none" stroke={C.peachLn} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={900} strokeDashoffset={900 * (1 - prog)} />
            <path d="M630 12 L790 -34" fill="none" stroke="#B9B3AA" strokeWidth={4} strokeDasharray="10 10" opacity={prog} />
            <circle cx={630} cy={12} r={8} fill={C.peach} opacity={prog} />
            <text x={20} y={142} fontFamily="Geist Mono" fontSize={16} fill="#9C978F">limit 100%</text>
            <text x={740} y={46} fontFamily="Geist Mono" fontSize={16} fill="#9C978F">+6h</text>
          </svg>
        </div>
        <div style={{ ...abs({ left: 44, right: 44, bottom: 14 }), display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 17, color: C.lead }}>
          <span style={{ width: 9, height: 9, background: C.peach }} />
          read from your own account · local
          <span style={{ marginLeft: "auto" }}><Tag text="example data" kind="grey" size={18} /></span>
        </div>
      </div>
    </CardBox>
  );
};

/* ================================================================ 7 · widgets / usb / cloud */
const WIDGETS = [
  { k: "cpu", g: "▤" }, { k: "music", g: "♪" }, { k: "weather", g: "☀" }, { k: "quota", g: "◍" }, { k: "sessions", g: "◎" }, { k: "net", g: "⇄" },
  { k: "clock", g: "◷" }, { k: "battery", g: "▮" }, { k: "disk", g: "▦" }, { k: "gpu", g: "◈" }, { k: "ram", g: "▥" }, { k: "uptime", g: "∞" },
  { k: "calendar", g: "▣" }, { k: "notes", g: "≣" }, { k: "timer", g: "◔" }, { k: "git", g: "⑂" }, { k: "ci", g: "◉" }, { k: "logs", g: "≣" },
  { k: "volume", g: "◀" }, { k: "bright", g: "◐" }, { k: "rules", g: "⟐" }, { k: "stack", g: "▤" }, { k: "dock", g: "▭" }, { k: "more", g: "+" },
];
const WidgetsScene: React.FC<{ t: number }> = ({ t }) => {
  const fillT = (i: number) => A.widgets - 0.42 + i * 0.014;
  const usbOn = ramp(t, A.usb - 0.06, A.usb + 0.18);
  const cloudOn = ramp(t, A.cloud - 0.06, A.cloud + 0.2);
  const struck = eOut(ramp(t, A.cloud + 0.12, A.cloud + 0.44));
  return (
    <CardBox title={<>widgets/ · <b style={{ color: C.peachInk }}>dozens of them</b></>} rot={-0.9} h={860}>
      <div style={{ position: "relative", height: "100%", padding: "0 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,100px)", gridAutoRows: "100px", gap: 16, justifyContent: "center", marginTop: 24 }}>
          {WIDGETS.map((w, i) => {
            const p = eOut(ramp(t, fillT(i), fillT(i) + 0.22));
            return (
              <div key={w.k + i} style={{ borderRadius: 18, background: i === 21 ? C.peach : i % 5 === 0 ? "#FBF7F2" : "#F4F0EA", border: `2px solid ${i === 21 ? C.peachLn : "#E9E4DC"}`, display: "grid", placeItems: "center", transform: `scale(${0.6 + 0.4 * p})`, opacity: clamp(p * 1.4) }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: DISPLAY, fontSize: 28, lineHeight: 1, color: C.ink, opacity: i === 21 ? 0.9 : 0.72 }}>{w.g}</div>
                  <div style={{ fontFamily: MONO, fontSize: 12, color: i === 21 ? "#6B3218" : "#7A756D", marginTop: 4, letterSpacing: "0.04em" }}>{w.k}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ ...abs({ left: 40, right: 40, top: 496 }), height: 2, background: "#EFEBE4", opacity: usbOn }} />
        {/* USB / Wi-Fi */}
        <div style={{ ...abs({ left: 40, top: 514 }), right: 40, display: "flex", alignItems: "center", gap: 14, opacity: clamp(usbOn * 3), transform: `translateY(${(1 - usbOn) * 18}px)` }}>
          <span style={{ fontFamily: MONO, fontSize: 18, letterSpacing: "0.1em", color: C.sub }}>CONNECT</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: C.ink, color: C.cream, borderRadius: 30, padding: "9px 20px", fontFamily: MONO, fontSize: 22 }}>USB-C</span>
          <span style={{ fontFamily: MONO, fontSize: 18, color: C.lead }}>or</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#F1EDE7", color: C.ink, border: "2px solid #E2DDD4", borderRadius: 30, padding: "9px 20px", fontFamily: MONO, fontSize: 22 }}>WI-FI</span>
          <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 15, color: C.lead }}>one-time pairing</span>
        </div>
        {/* no cloud */}
        <div style={{ ...abs({ left: 40, right: 40, top: 552 }), display: "flex", alignItems: "center", gap: 22, opacity: clamp(cloudOn * 3), transform: `translateY(${(1 - cloudOn) * 20}px)` }}>
          <div style={{ position: "relative", width: 170, height: 120, flex: "none" }}>
            <svg width={170} height={120} viewBox="0 0 170 120">
              <path d="M46 92h82a28 28 0 0 0 0-56 38 38 0 0 0-70-9 24 24 0 0 0-12 65z" fill="none" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" opacity={0.55} />
              <path d="M20 22 L152 100" stroke={C.peach} strokeWidth={11} strokeLinecap="round" strokeDasharray={180} strokeDashoffset={180 * (1 - struck)} />
            </svg>
            <div style={{ ...abs({ left: 0, right: 0, bottom: -2 }), textAlign: "center", fontFamily: MONO, fontSize: 15, color: C.lead }}>no cloud</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 38, letterSpacing: "-0.035em", lineHeight: 1.1 }}>no account. no PhoneBox cloud.</div>
            <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
              <Tag text="local only" kind="green" size={20} />
              <Tag text="USB or Wi-Fi" kind="grey" size={20} />
            </div>
          </div>
        </div>
        <div style={{ ...abs({ left: 40, right: 40, bottom: 22 }), display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 16, color: C.lead }}>
          <span>dozens of widgets · control deck · smart stack</span>
          <span style={{ color: C.peachD }}>all in the app</span>
        </div>
      </div>
    </CardBox>
  );
};

/* ================================================================ 8 · any desk */
const OS = [
  { name: "Windows", note: "agent · .exe", g: "M3 4h8v8H3zM13 4h8v8h-8zM3 14h8v8H3zM13 14h8v8h-8z" },
  { name: "Mac", note: "agent · .dmg", g: "M4 5.5h16v13H4zM4 9.5h16" },
  { name: "Linux", note: "agent · .AppImage", g: "M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10" },
];
const OsScene: React.FC<{ t: number }> = ({ t }) => {
  const ap = (i: number) => pop(t, A.os - 0.34 + i * 0.1, 0.34);
  const tick = (i: number) => pop(t, A.os - 0.04 + i * 0.12, 0.3);
  return (
    <CardBox title={<>any desk · <b style={{ color: C.peachInk }}>three platforms</b></>} rot={0.8} h={780}>
      <div style={{ position: "relative", height: "100%", padding: "30px 34px 0", display: "flex", gap: 22, alignItems: "flex-start" }}>
        {OS.map((o, i) => (
          <div key={o.name} style={{ flex: 1, height: 396, borderRadius: 24, border: "2px solid #E9E4DC", background: "#FBF9F6", padding: 20, transform: `translateY(${(1 - ap(i)) * 90}px) scale(${0.9 + 0.1 * ap(i)})`, opacity: clamp(ap(i) * 2) }}>
            <svg width={64} height={64} viewBox="0 0 24 24" fill={C.ink} opacity={0.85}><path d={o.g} /></svg>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, letterSpacing: "-0.03em", marginTop: 16 }}>{o.name}</div>
            <div style={{ fontFamily: MONO, fontSize: 16, color: C.sub, marginTop: 6 }}>{o.note}</div>
            <div style={{ marginTop: 16, transform: `scale(${tick(i)})`, transformOrigin: "0 50%" }}>
              <Tag text="agent ✓" kind="green" size={19} />
            </div>
            <div style={{ marginTop: 16, height: 2, background: "#EDE8E1" }} />
            <div style={{ marginTop: 12, fontFamily: MONO, fontSize: 15, color: C.lead, lineHeight: 1.6 }}>
              + Android 5+
              <br />
              USB · Wi-Fi
              <br />
              ticks at 60 fps
            </div>
            <div style={{ marginTop: 14, height: 8, borderRadius: 4, background: "#EDE8E1", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${100 * eOut(ramp(t, A.os - 0.1 + i * 0.1, A.os + 0.5 + i * 0.1))}%`, background: PGRAD }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ ...abs({ left: 34, right: 34, bottom: 22 }), display: "flex", alignItems: "center", gap: 12 }}>
        <Tag text="USB or Wi-Fi" kind="grey" size={20} />
        <span style={{ fontFamily: MONO, fontSize: 19, color: C.lead }}>one agent · one panel · any desk</span>
        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 17, color: C.peachD }}>MIT · free</span>
      </div>
    </CardBox>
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
  const size = Math.round(Math.min(98, Math.max(64, 3240 / Math.max(1, len))));
  const markOf = (i: number) => MARKS.find((m) => i >= m.a && i <= m.b);
  const runs: number[][] = [];
  for (let i = a; i < b; i++) {
    const m = markOf(i);
    if (m && i > m.a && runs.length) runs[runs.length - 1].push(i);
    else runs.push([i]);
  }
  const word = (i: number) => {
    const w = words[i];
    const p = w.start < 0.06 ? 1 : ramp(t, w.start - 0.06, w.start + 0.05);
    const mk0 = markOf(i);
    const strong = !!mk0 || KEY.has(i);
    const onChip = !!mk0 && mk0.k === "chip" && sal > 0.5;
    return (
      <span key={i} style={{ display: "inline-block", fontWeight: strong ? 800 : 600, color: onChip ? C.cream : strong ? ink : lead, opacity: clamp(p * 1.8), filter: `blur(${(1 - eOut(p)) * 12}px)`, transform: `translateY(${(1 - eOut(p)) * 12}px)`, visibility: p > 0.004 ? "visible" : "hidden" }}>
        {w.w}
      </span>
    );
  };
  return (
    <div style={{ ...abs({ left: 60, right: 60, top: 246 }), height: 240, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${(1 - eOut(ramp(t, words[a].start - 0.06, words[a].start + 0.04))) * 10}px)` }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", columnGap: size * 0.24, rowGap: size * 0.1, fontFamily: DISPLAY, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.035em", textAlign: "center" }}>
        {runs.map((r) => {
          const m = markOf(r[0]);
          if (!m) return word(r[0]);
          const mk = ramp(t, words[m.b].start - 0.02, words[m.b].start + 0.16);
          const onSal = sal > 0.5;
          return (
            <span key={r[0]} style={{ position: "relative", display: "inline-flex", gap: size * 0.24, padding: m.k === "chip" ? `0 ${size * 0.12}px` : `0 ${size * 0.06}px` }}>
              <span style={{ ...fill, background: onSal ? C.ink : C.peach, borderRadius: size * 0.2, transformOrigin: "0 50%", transform: `scaleX(${eOut(mk)})` }} />
              <span style={{ position: "relative", display: "inline-flex", gap: size * 0.24, color: onSal ? C.cream : undefined }}>{r.map(word)}</span>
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
  [A.desk, 1.0, 0, -4],
  [A.name, 1.02, 0, 0],
  [A.show, 1.0, 0, 4],
  [A.buzz, 1.03, 0, 0],
  [A.quota, 1.0, 0, 2],
  [A.widgets, 1.02, 0, 0],
  [A.os, 1.0, 0, 0],
  [A.cta, 1.0, 0, 0],
  [A.end, 1.045, 0, -8],
];

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME_A} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta - 0.1, text: "● recreated demo · not affiliated with PhoneBox" }} />
          <Title t={t} />
          <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.12} />
        </>
      }
    >
      <Hook t={t} />
      <Scene t={t} a={A.desk} b={A.name} mv="rise"><DeskScene t={t} /></Scene>
      <NameScene t={t} />
      <GrowFromTile t={t} a={A.show} b={A.buzz}><WidgetScene t={t} /></GrowFromTile>
      <BuzzScene t={t} />
      <Scene t={t} a={A.quota} b={A.widgets} mv="whipR"><QuotaScene t={t} /></Scene>
      <Scene t={t} a={A.widgets} b={A.os} mv="rise"><WidgetsScene t={t} /></Scene>
      <Scene t={t} a={A.os} b={A.cta} mv="whipL"><OsScene t={t} /></Scene>
      {t >= A.cta - 0.56 ? <KeywordCta t={t} keyword="PHONE" a={A.cta - 0.52} slam={A.slam} send={A.send} end={A.end} link="free · MIT" /> : null}
    </Stage>
  );
};

export const PhoneBoxA: React.FC = () => (
  <AbsoluteFill>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={BED_A} cues={cuesA()} />
  </AbsoluteFill>
);
