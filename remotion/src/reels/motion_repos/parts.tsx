import React from "react";
import { DarkBg } from "../../theme/kit";
import { C, DISPLAY, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../theme/lib";
import { Bar, Card, Cursor, Play, RepoIcon, Star, Tag, Ticks } from "../../theme/ui";

/** Anchors + word timing for one cut (v1/v2 share theirs; v3 has its own). */
export type Anchors = {
  but: number; four: number; one: number; hf: number; stars: number; claude: number; plain: number; video: number;
  no: number; keyframes: number; two: number; gsap: number; official: number; green: number; they: number; proper: number;
  robotic: number; three: number; blender: number; drives: number; ask: number; scene: number; fourShot: number;
  shot: number; promos: number; codex: number; edit: number; shotEnd: number; cta: number; slam: number; send: number;
  last: number; end: number;
};
export type Timing = { ws: (i: number) => number; we: (i: number) => number; A: Anchors; DURATION: number };
export type P = { t: number; T: Timing };

const REPOS = [
  "HyperFrames", "GSAP skills", "Blender MCP", "Video Shotcraft", "OpenMontage", "brag", "Figma Context MCP", "html-video",
  "Blender Skills", "Animated Shorts", "MG Styles 15", "Figma Console", "Motion Skills", "Motionmaxxing", "Motion Video Kit",
  "Remotion Skill", "motion2code", "three.js", "Manim", "Remotion",
];
const TILE = { w: 236, h: 146, gx: 20, gy: 16 };
const TILE0 = { x: 32 + TILE.w / 2, y: 706 + TILE.h / 2 };
const tilePos = (i: number) => ({ x: 32 + (i % 4) * (TILE.w + TILE.gx), y: 706 + Math.floor(i / 4) * (TILE.h + TILE.gy) });

/* ================================================================ 1 · hook (0 → but) */
const RepoWall: React.FC<P> = ({ t, T }) => {
  if (t > T.A.but + 0.05) return null;
  const push = eIn(ramp(t, T.A.but - 0.34, T.A.but + 0.02));
  const dim = ramp(t, T.A.but - 0.34, T.A.but - 0.08);
  const stamp = pop(t, T.ws(10) - 0.06, 0.3);
  return (
    <div style={{ ...fill, transformOrigin: `${TILE0.x}px ${TILE0.y}px`, transform: `scale(${1 + push * 3})` }}>
      {REPOS.map((name, i) => {
        const p = 1; // the wall is the first frame; it must be full at t=0
        const pick = i < 4;
        const pos = tilePos(i);
        return (
          <div key={name} style={{ ...abs({ left: pos.x, top: pos.y, width: TILE.w, height: TILE.h }), borderRadius: 20, background: pick ? C.card : "rgba(255,255,255,.55)", border: `2px solid ${pick ? C.peachLn : C.cardLine}`, padding: "14px 16px", opacity: clamp(p * 3) * (1 - dim * (pick ? 0 : 0.85)), transform: `translateY(${(1 - eOut(p)) * 40}px) scale(${pick ? 1 + dim * 0.05 : 1 - dim * 0.1})`, boxShadow: pick ? "0 14px 26px -16px rgba(151,83,60,.5)" : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <RepoIcon size={22} />
              <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{String(i + 1).padStart(2, "0")}</span>
              {pick ? <span style={{ marginLeft: "auto" }}><Tag text="pick" kind="salmon" size={15} /></span> : null}
            </div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 27, letterSpacing: "-0.02em", marginTop: 8, lineHeight: 1.1 }}>{name}</div>
            <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 4 }}>free · github</div>
          </div>
        );
      })}
      <div style={{ ...abs({ left: 0, right: 0, top: 1530 }), textAlign: "center", transform: `scale(${lerp(1.7, 1, eOut(stamp))}) rotate(${lerp(-6, -2, eOut(stamp))}deg)`, opacity: clamp(stamp * 3) }}>
        <span style={{ display: "inline-block", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 16, padding: "14px 30px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, letterSpacing: "-0.03em", boxShadow: "0 20px 40px -18px rgba(151,83,60,.5)" }}>
          20 repos → 1 studio
        </span>
      </div>
    </div>
  );
};

/** The 20-repo marquee: two drifting rows, the four picks highlighted, a 20 → 4 card. */
const MARQUEE = [
  ["HyperFrames", "87.6K"], ["GSAP skills", "18.8K"], ["Blender MCP", "35.2K"], ["Video Shotcraft", "21.9K"],
  ["OpenMontage", "82K"], ["brag", "22.1K"], ["Figma Context MCP", "16.3K"], ["html-video", "4.9K"],
  ["Blender Skills", "4.5K"], ["Animated Shorts", "4.4K"], ["MG Styles 15", "3.8K"], ["Figma Console MCP", "3.4K"],
  ["Motion Skills", "2K"], ["Motionmaxxing", "1.7K"], ["Motion Video Kit", "1.4K"], ["Remotion Skill", "1.2K"],
  ["motion2code", "0.4K"], ["three.js", "119K"], ["Manim", "96.7K"], ["Remotion", "74.6K"],
] as const;
const Marquee: React.FC<P> = ({ t, T }) => {
  if (t > T.A.but + 0.05) return null;
  const push = eIn(ramp(t, T.A.but - 0.36, T.A.but + 0.02));
  const drift = (t * 42) % 300;
  const rows = [MARQUEE.slice(0, 10), MARQUEE.slice(10)];
  return (
    <div style={{ ...fill, transform: `scale(${1 + push * 2.2})`, transformOrigin: "540px 1060px" }}>
      {rows.map((row, r) => (
        <div key={r} style={{ ...abs({ left: 0, right: 0, top: 690 + r * 150 }), height: 130, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: r ? -300 + drift : -drift, top: 0, display: "flex", gap: 16 }}>
            {[...row, ...row].map(([name, stars], i) => {
              const pick = r === 0 && i < 4;
              return (
                <div key={`${name}-${i}`} style={{ width: 300, height: 120, background: pick ? C.card : "rgba(255,255,255,.62)", border: `2px solid ${pick ? C.peachLn : C.cardLine}`, borderRadius: 18, padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <RepoIcon size={18} />
                    <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{stars}</span>
                    {pick ? <span style={{ marginLeft: "auto" }}><Tag text="pick" kind="salmon" size={18} /></span> : null}
                  </div>
                  <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 26, letterSpacing: "-0.02em", marginTop: 5, whiteSpace: "nowrap" }}>{name}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <div style={{ ...abs({ left: 90, right: 90, top: 1000 }), textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 22, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 26, boxShadow: "0 30px 60px -34px rgba(70,58,46,.4)", padding: "20px 34px" }}>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 76, letterSpacing: "-0.05em" }}>20</span>
          <span style={{ fontFamily: DISPLAY, fontSize: 40, color: C.lead }}>→</span>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 76, letterSpacing: "-0.05em", color: C.peachInk }}>4</span>
          <span style={{ fontFamily: MONO, fontSize: 24, color: C.sub, textAlign: "left", lineHeight: 1.3 }}>repos<br />worth your time</span>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 2 · four of them (but → one) */
const Four: React.FC<P & { grid?: boolean }> = ({ t, T, grid }) => {
  if (t < T.A.but - 0.32 || t > T.A.one + 0.05) return null;
  const enter = eOut(ramp(t, T.A.but - 0.3, T.A.but + 0.04));
  const push = eIn(ramp(t, T.A.one - 0.3, T.A.one + 0.02));
  const picks = [
    ["HyperFrames", "HTML → video", "85K+"],
    ["GSAP skills", "official", "18.8K"],
    ["Blender MCP", "3D scenes", "35.2K"],
    ["Video Shotcraft", "promos", "21.9K"],
  ];
  const box = grid ? { w: 420, h: 190, gap: 24, cols: 2 } : { w: 226, h: 250, gap: 24, cols: 4 };
  const totalW = box.cols * box.w + (box.cols - 1) * box.gap;
  const left = (1080 - totalW) / 2;
  const curtain = eOut(ramp(t, T.A.but - 0.34, T.A.but + 0.06)) * (1 - eIn(ramp(t, T.A.one - 0.34, T.A.one - 0.02)));
  return (
    <>
    {grid ? (
      <>
        <div style={{ ...abs({ inset: -300 }), background: SALMON_BG, transform: `scaleY(${curtain})`, transformOrigin: "50% 0%" }} />
        <div style={{ ...abs({ inset: -300 }), ...SALMON_GRID, opacity: curtain }} />
      </>
    ) : null}
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${60 * (1 - enter)}px) scale(${1 + push * 2.8})`, transformOrigin: `${left + box.w / 2}px ${760 + box.h / 2}px` }}>
      {picks.map(([name, sub, stars], i) => {
        const p = pop(t, T.A.but - 0.12 + i * 0.05, 0.3);
        const col = i % box.cols;
        const row = Math.floor(i / box.cols);
        return (
          <div key={name} style={{ ...abs({ left: left + col * (box.w + box.gap), top: 760 + row * (box.h + box.gap), width: box.w, height: box.h }), background: C.card, border: `3px solid ${i === 0 ? C.peachLn : C.cardLine}`, borderRadius: 26, padding: "20px 18px", transform: `scale(${p})`, opacity: clamp(p * 3), boxShadow: i === 0 ? "0 22px 44px -22px rgba(151,83,60,.5)" : "0 16px 34px -26px rgba(70,58,46,.35)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 30, height: 30, borderRadius: 8, background: i === 0 ? C.peach : C.peachLt, display: "grid", placeItems: "center", fontFamily: MONO, fontSize: 16, color: C.ink }}>{i + 1}</span>
              <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{stars}</span>
            </div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: box.cols === 2 ? 40 : 27, letterSpacing: "-0.03em", lineHeight: 1.1, marginTop: 14 }}>{name}</div>
            <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 8 }}>{sub}</div>
          </div>
        );
      })}
    </div>
    </>
  );
};

/* ================================================================ 3 · HyperFrames, full salmon (one → claude) */
const Hyper: React.FC<P> = ({ t, T }) => {
  if (t < T.A.one - 0.1 || t > T.A.claude + 0.04) return null;
  const g = eInOut(ramp(t, T.A.one - 0.08, T.A.one + 0.22));
  const c = ramp(t, T.A.claude - 0.3, T.A.claude + 0.02);
  const ce = eInOut(c);
  const w0 = lerp(226, 1080, g);
  const h0 = lerp(250, 1920, g);
  const w = lerp(w0, 300, ce);
  const h = lerp(h0, 200, ce);
  const cx = lerp(lerp(193 + 226 / 2, 540, g), 300, ce);
  const cy = lerp(lerp(760 + 125, 960, g), 880, ce);
  const k = Math.min(w / 1080, h / 1920);
  const stars = Math.round(lerp(0, 85, eOut(ramp(t, T.ws(20) - 0.04, T.ws(20) + 0.5))));
  const box = ramp(t, T.ws(19) + 0.02, T.ws(19) + 0.24);
  return (
    <div style={{ ...abs({ left: cx - w / 2, top: cy - h / 2, width: w, height: h }), borderRadius: lerp(22, 16, ce), overflow: "hidden", background: SALMON_BG, transform: `rotate(${Math.sin(c * Math.PI) * -16}deg)`, boxShadow: ce > 0 ? "0 12px 26px -10px rgba(151,83,60,.5)" : "none" }}>
      <div style={{ ...fill, ...SALMON_GRID, opacity: 1 - ce }} />
      <div style={{ ...abs({ left: (w - 1080) / 2, top: (h - 1920) / 2, width: 1080, height: 1920 }), transform: `scale(${k})`, opacity: clamp((g - 0.4) * 3) * (1 - ce) }}>
        <div style={{ ...abs({ left: 70, top: 700, width: 940, height: 560 }), border: `4px solid ${C.peachD}`, borderRadius: 18, opacity: box, transform: `scale(${lerp(1.05, 1, eOut(box))})` }}>
          <Ticks s={24} off={-14} color={C.peachD} k={eBack(box)} />
        </div>
        <div style={{ ...abs({ left: 70, top: 700, width: 940, height: 560 }), display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: MONO, fontSize: 24, letterSpacing: "0.16em", color: C.peachD }}><RepoIcon size={30} color={C.peachD} /> HEYGEN-COM / HYPERFRAMES</div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 132, letterSpacing: "-0.05em", lineHeight: 1 }}>HyperFrames</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 18 }}>
            <Star size={64} />
            <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 118, letterSpacing: "-0.05em" }}>{stars}</span>
            <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 118, color: C.peachD }}>K+</span>
            <span style={{ fontFamily: DISPLAY, fontSize: 40, color: C.peachD }}>stars</span>
          </div>
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: 1390 }), display: "flex", justifyContent: "center", gap: 14 }}>
          <Tag text="Apache-2.0" kind="grey" size={26} />
          <Tag text="HTML → video" kind="salmon" size={26} />
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: 1470 }), textAlign: "center", fontFamily: MONO, fontSize: 22, color: C.peachD }}>core free · Pro $25/mo for 2 of its 9 skills</div>
      </div>
    </div>
  );
};

/* v2: HyperFrames on paper, salmon stamp instead of the full-bleed beat */
const HyperCard: React.FC<P> = ({ t, T }) => {
  if (t < T.A.one - 0.32 || t > T.A.claude + 0.04) return null;
  const enter = eOut(ramp(t, T.A.one - 0.3, T.A.one + 0.03));
  const exit = eIn(ramp(t, T.A.claude - 0.3, T.A.claude - 0.02));
  const stars = Math.round(lerp(0, 85, eOut(ramp(t, T.ws(20) - 0.04, T.ws(20) + 0.5))));
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${900 * (1 - enter) - 1500 * exit}px)` }}>
      <div style={abs({ left: 60, top: 660 })}>
        <Card w={960}>
          <Bar title="github · heygen-com/hyperframes" />
          <div style={{ padding: "36px 50px 42px" }}>
            <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.sub }}>PICK 01 / 20</div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 88, letterSpacing: "-0.045em", lineHeight: 1, marginTop: 6 }}>HyperFrames</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 16 }}>
              <Star size={56} />
              <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 100, letterSpacing: "-0.05em" }}>{stars}K+</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 34, color: C.sub }}>stars</span>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
              <Tag text="Apache-2.0" kind="grey" size={24} />
              <Tag text="from HeyGen" size={24} />
              <Tag text="2 skills need Pro" kind="salmon" size={24} />
            </div>
          </div>
        </Card>
        <div style={{ ...abs({ right: -18, top: -30 }), transform: `rotate(7deg) scale(${pop(t, T.ws(19) - 0.04)})` }}>
          <span style={{ display: "inline-block", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 14, padding: "12px 24px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 34 }}>HTML → video</span>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 4 · how it works (claude → no) */
const HtmlVideo: React.FC<P> = ({ t, T }) => {
  if (t < T.A.claude - 0.34 || t > T.A.no + 0.05) return null;
  const enter = eOut(ramp(t, T.A.claude - 0.32, T.A.claude + 0.04));
  const push = eIn(ramp(t, T.A.no - 0.34, T.A.no + 0.02));
  const typed = Math.floor(ramp(t, T.A.claude, T.A.claude + 1.1) * 4);
  const play = ramp(t, T.A.video - 0.1, T.A.video + 0.25);
  const lines = ["<div data-hf>", "  <h1>20 free repos</h1>", "</div>", "export default scene"];
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `scale(${1 + push * 2.6})`, transformOrigin: "760px 980px" }}>
      <div style={abs({ left: 60, top: 700 })}>
        <div style={{ display: "flex", gap: 24 }}>
          <Card w={520} style={{ transform: `rotate(${lerp(-2, -0.6, enter)}deg)` }}>
            <Bar title="index.html" />
            <div style={{ padding: "22px 24px", fontFamily: MONO, fontSize: 23, lineHeight: 1.75, color: "#F2EDE6", background: C.ink, minHeight: 300 }}>
              {lines.slice(0, typed).map((l, i) => (
                <div key={i} style={{ opacity: i === lines.length - 1 ? clamp(ramp(t, T.A.video, T.A.video + 0.2) * 3) : 1 }}>{l}</div>
              ))}
              <span style={{ color: C.peachLn }}>▌</span>
            </div>
          </Card>
          <div style={{ display: "flex", alignItems: "center", fontFamily: DISPLAY, fontSize: 56, color: C.peachInk }}>→</div>
          <div style={{ width: 392 }}>
            <div style={{ background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 26, boxShadow: "0 30px 60px -30px rgba(70,58,46,.35)", overflow: "hidden" }}>
              <div style={{ height: 56, display: "flex", alignItems: "center", gap: 8, padding: "0 18px", borderBottom: `2px solid ${C.cardLine}` }}>
                <span style={{ width: 12, height: 12, borderRadius: 6, background: C.peach }} />
                <span style={{ fontFamily: MONO, fontSize: 16, color: C.sub }}>output.mp4</span>
              </div>
              <div style={{ height: 330, background: "linear-gradient(160deg,#F6C6AB,#E0875F)", display: "grid", placeItems: "center", position: "relative", overflow: "hidden" }}>
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <span key={i} style={{ ...abs({ left: 20 + i * 52, bottom: 26 }), width: 30, height: `${30 + Math.abs(Math.sin(i * 1.7)) * 110 * play}px`, borderRadius: 8, background: "rgba(255,255,255,.75)" }} />
                ))}
                <span style={{ width: 92, height: 92, borderRadius: 46, background: "rgba(255,255,255,.9)", display: "grid", placeItems: "center", transform: `scale(${play})` }}><Play size={42} color={C.ink} /></span>
              </div>
            </div>
            <div style={{ marginTop: 20, textAlign: "center", opacity: clamp(ramp(t, T.A.video - 0.05, T.A.video + 0.15) * 3) }}><Tag text="renders straight to video" kind="green" size={24} /></div>
          </div>
        </div>
        <div style={{ ...abs({ left: -6, top: -66 }), transform: `rotate(-3deg) scale(${pop(t, T.ws(27) - 0.04)})` }}>
          <span style={{ display: "inline-block", background: C.peach, borderRadius: 12, padding: "8px 18px", fontFamily: MONO, fontSize: 22, color: C.ink }}>Claude writes the animation</span>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 5 · no timeline, no keyframes (no → two) */
const NoTimeline: React.FC<P> = ({ t, T }) => {
  if (t < T.A.no - 0.32 || t > T.A.two + 0.05) return null;
  const enter = eOut(ramp(t, T.A.no - 0.3, T.A.no + 0.04));
  const exit = eIn(ramp(t, T.A.two - 0.3, T.A.two - 0.02));
  const cross = (at: number) => eOut(ramp(t, at, at + 0.24));
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${900 * (1 - enter)}px) translateX(${-1500 * exit}px)` }}>
      <div style={abs({ left: 70, top: 700 })}>
        <Card w={940} style={{ padding: "34px 40px 38px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.sub }}>THE EDIT BAY</span>
            <span style={{ marginLeft: "auto" }}><Tag text="no timeline" kind="dark" size={22} /></span>
          </div>
          <div style={{ marginTop: 24, height: 150, borderRadius: 18, background: "#2C2724", position: "relative", overflow: "hidden", padding: "20px 24px" }}>
            {[0, 1, 2].map((r) => (
              <div key={r} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: r ? 14 : 0 }}>
                <span style={{ width: 92, fontFamily: MONO, fontSize: 22, color: "#8F8A93" }}>layer {r + 1}</span>
                <div style={{ flex: 1, height: 26, borderRadius: 6, background: "rgba(255,255,255,.08)" }} />
              </div>
            ))}
            <span style={{ ...abs({ left: 0, right: 0, top: 57 }), height: 4, background: C.peachLn, transform: `scaleX(${clamp(ramp(t, T.A.no + 0.05, T.A.no + 0.4))})`, transformOrigin: "0 50%" }} />
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 26 }}>
            {["timeline", "keyframes"].map((label, i) => (
              <div key={label} style={{ flex: 1, border: `3px solid ${i === 0 ? C.cardLine : C.cardLine}`, borderRadius: 18, padding: "16px 20px", position: "relative", background: C.soft }}>
                <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, color: C.lead }}>{label}</div>
                <div style={{ fontFamily: MONO, fontSize: 20, color: C.sub }}>not needed</div>
                <div style={{ ...abs({ left: -8, right: -8, top: "50%" }), height: 8, borderRadius: 4, background: C.peachLn, transform: `scaleX(${cross(T.A.keyframes - 0.05 + i * 0.08)})`, transformOrigin: "0 50%" }} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 6 · GSAP skills (two → they) */
const Gsap: React.FC<P> = ({ t, T }) => {
  if (t < T.A.two - 0.32 || t > T.A.they + 0.05) return null;
  const enter = eOut(ramp(t, T.A.two - 0.3, T.A.two + 0.03));
  const exit = eIn(ramp(t, T.A.they - 0.3, T.A.they - 0.02));
  const badge = pop(t, T.A.official - 0.04, 0.3);
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateX(${1500 * (1 - enter)}px) translateY(${-1500 * exit}px)` }}>
      <div style={abs({ left: 60, top: 660 })}>
        <Card w={960}>
          <Bar
            title={
              <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
                <RepoIcon size={28} /> greensock/gsap-skills
              </span>
            }
          />
          <div style={{ padding: "38px 50px 44px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.sub }}>PICK 02 / 20</span>
              <span style={{ transform: `scale(${badge})`, opacity: clamp(badge * 3) }}><Tag text="official ✓ GreenSock" kind="green" size={24} /></span>
            </div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 92, letterSpacing: "-0.045em", lineHeight: 1, marginTop: 10 }}>GSAP skills</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 32, color: C.sub, marginTop: 12 }}>Eight skills that teach the agent real motion.</div>
            <div style={{ display: "flex", gap: 12, marginTop: 26 }}>
              <Tag text="MIT" kind="green" size={24} />
              <Tag text="easing" size={24} />
              <Tag text="timelines" size={24} />
              <Tag text="free, not OSI" kind="salmon" size={24} />
            </div>
            <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 22 }}>last commit 2026-04-21 · stable, not new</div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 7 · easing (they → three) */
const curve = (p: number, back = false) => {
  const x = clamp(p);
  return back ? 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2) : x;
};
const Easing: React.FC<P & { dark?: boolean }> = ({ t, T, dark }) => {
  if (t < T.A.they - 0.32 || t > T.A.three + 0.05) return null;
  const enter = eOut(ramp(t, T.A.they - 0.3, T.A.they + 0.04));
  const exit = eIn(ramp(t, T.A.three - 0.3, T.A.three - 0.02));
  const draw = eOut(ramp(t, T.A.they + 0.02, T.A.proper + 0.3));
  const run = clamp(ramp(t, T.A.proper + 0.1, T.A.robotic + 0.2));
  const judder = t > T.A.robotic - 0.35 && t < T.A.robotic ? Math.sin(t * 90) * 3 : 0;
  const W = 860;
  const H = 260;
  const path = (fn: (x: number) => number) => {
    const pts = Array.from({ length: 40 }, (_, i) => {
      const x = i / 39;
      return `${i ? "L" : "M"}${40 + x * (W - 80)} ${H - 30 - (fn(x) / 1.12) * (H - 70)}`;
    });
    return pts.join(" ");
  };
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${900 * (1 - enter) - 1600 * exit}px)` }}>
      {dark ? <DarkBg t={t} /> : null}
      <div style={abs({ left: 70, top: 690 })}>
        <Card w={940} style={{ padding: "30px 40px 34px", background: dark ? "rgba(255,255,255,.06)" : C.card, borderColor: dark ? "rgba(255,255,255,.14)" : C.cardLine, boxShadow: dark ? "none" : undefined }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: dark ? "#B9B2AA" : C.sub }}>EASE / TIMELINE</span>
            <span style={{ marginLeft: "auto" }}><Tag text="official" kind="green" size={22} /></span>
          </div>
          <svg width={W} height={H} style={{ marginTop: 6 }}>
            <path d={path((x) => x)} stroke={dark ? "#6E6B64" : "#CFCBC4"} strokeWidth={4} fill="none" strokeDasharray="8 10" />
            <path d={path((x) => curve(x, true))} stroke={C.peachLn} strokeWidth={7} fill="none" strokeDasharray={1200} strokeDashoffset={1200 * (1 - draw)} />
            {draw > 0.98 ? <circle cx={40 + run * (W - 80) + judder} cy={H - 30 - (curve(run) / 1.12) * (H - 70)} r={13} fill={C.peachLn} /> : null}
            <circle cx={40 + run * (W - 80)} cy={H - 30 - (run / 1.12) * (H - 70)} r={10} fill={dark ? "#9A948B" : C.lead} />
            <text x={44} y={H - 8} fontFamily={MONO} fontSize={22} fill={dark ? "#B9B2AA" : C.sub}>no skill</text>
            <text x={44} y={34} fontFamily={MONO} fontSize={22} fill={C.peachInk}>with GSAP skills</text>
          </svg>
          <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
            <Tag text="proper easing" kind="salmon" size={22} />
            <Tag text="timelines" size={22} />
            <Tag text="stops looking robotic" kind={dark ? "dark" : "grey"} size={22} />
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 8 · Blender MCP (three → ask) */
const Prim: React.FC<{ kind: "cube" | "torus" | "sphere"; size: number; p: number }> = ({ kind, size, p }) => (
  <span style={{ display: "inline-grid", placeItems: "center", width: size, height: size, transform: `scale(${p})`, opacity: clamp(p * 3) }}>
    {kind === "cube" ? (
      <svg width={size} height={size} viewBox="0 0 100 100"><path d="M20 34 L50 18 L80 34 L80 70 L50 86 L20 70 Z M20 34 L50 50 L80 34 M50 50 L50 86" stroke={C.peachLn} strokeWidth={4} fill="rgba(244,168,132,.14)" strokeLinejoin="round" /></svg>
    ) : kind === "torus" ? (
      <svg width={size} height={size} viewBox="0 0 100 100"><ellipse cx={50} cy={50} rx={40} ry={22} stroke={C.peachLn} strokeWidth={10} fill="none" /><ellipse cx={50} cy={50} rx={24} ry={10} stroke={C.peach} strokeWidth={3} fill="none" /></svg>
    ) : (
      <svg width={size} height={size} viewBox="0 0 100 100"><circle cx={50} cy={50} r={36} fill="rgba(244,168,132,.2)" stroke={C.peachLn} strokeWidth={4} /><ellipse cx={50} cy={50} rx={36} ry={13} stroke={C.peachLn} strokeWidth={3} fill="none" /></svg>
    )}
  </span>
);
const Blender: React.FC<P> = ({ t, T }) => {
  if (t < T.A.three - 0.32 || t > T.A.ask + 0.04) return null;
  const enter = eOut(ramp(t, T.A.three - 0.3, T.A.three + 0.03));
  const push = eIn(ramp(t, T.A.ask - 0.36, T.A.ask + 0.02));
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${900 * (1 - enter)}px) scale(${1 + push * 3})`, transformOrigin: "540px 1030px" }}>
      <div style={abs({ left: 60, top: 660 })}>
        <Card w={960}>
          <Bar title="mcp-for-blender" />
          <div style={{ padding: "34px 46px 40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.sub }}>PICK 03 / 20</span>
              <Tag text="MIT" kind="green" size={22} />
              <Tag text="unofficial" kind="grey" size={22} />
            </div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 84, letterSpacing: "-0.045em", lineHeight: 1, marginTop: 8 }}>Blender MCP</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 20, padding: "18px 20px", background: C.soft, borderRadius: 20 }}>
              {(["cube", "torus", "sphere"] as const).map((k, i) => <Prim key={k} kind={k} size={120} p={pop(t, T.A.three + 0.18 + i * 0.08)} />)}
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              <Tag text="Claude drives Blender" kind="salmon" size={24} />
              <Tag text="3D scene builder" size={24} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 9 · the 3D viewport, full dark (ask → fourShot) */
const Viewport: React.FC<P> = ({ t, T }) => {
  if (t < T.A.ask - 0.2 || t > T.A.fourShot + 0.16) return null;
  const on = ramp(t, T.A.ask - 0.16, T.A.ask + 0.04);
  const off = ramp(t, T.A.fourShot - 0.46, T.A.fourShot - 0.32);
  const prompt = "ask: a 3D scene".slice(0, Math.floor(ramp(t, T.A.ask + 0.05, T.A.scene) * 16));
  const built = ramp(t, T.A.scene + 0.24, T.A.scene + 0.44);
  return (
    <div style={{ ...fill, opacity: on * (1 - off) }}>
      <DarkBg t={t} />
      <div style={{ ...abs({ left: 70, top: 690 }), width: 940, borderRadius: 26, border: "2px solid rgba(255,255,255,.14)", background: "rgba(255,255,255,.05)", padding: "24px 26px" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <span style={{ fontFamily: MONO, fontSize: 22, color: "#B9B2AA", letterSpacing: "0.14em" }}>3D VIEWPORT</span>
          <span style={{ marginLeft: "auto", transform: `scale(${built})` }}><Tag text="built ✓" kind="green" size={22} /></span>
        </div>
        <div style={{ position: "relative", height: 380, marginTop: 16, borderRadius: 20, background: "radial-gradient(60% 60% at 50% 45%,#3B332E,#221E1B 70%)", overflow: "hidden" }}>
          <div style={{ ...abs({ inset: -200 }), backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)", backgroundSize: "48px 48px", transform: "rotateX(0deg)" }} />
          <span style={{ ...abs({ left: 120, top: 130 }) }}><Prim kind="cube" size={150} p={pop(t, T.A.ask + 0.12)} /></span>
          <span style={{ ...abs({ left: 380, top: 90 }) }}><Prim kind="torus" size={190} p={pop(t, T.A.ask + 0.18)} /></span>
          <span style={{ ...abs({ left: 660, top: 180 }) }}><Prim kind="sphere" size={140} p={pop(t, T.A.ask + 0.24)} /></span>
        </div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 14, background: "rgba(0,0,0,.35)", border: "2px solid rgba(255,255,255,.12)", borderRadius: 16, padding: "14px 20px" }}>
          <span style={{ fontFamily: MONO, fontSize: 24, color: C.peach }}>&gt;</span>
          <span style={{ fontFamily: MONO, fontSize: 26, color: "#F2EDE6" }}>{prompt}</span>
          <span style={{ fontFamily: MONO, fontSize: 26, color: C.peachLn, opacity: Math.floor(t * 4) % 2 ? 1 : 0.2 }}>▌</span>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 10 · Video Shotcraft (fourShot → edit) */
const SHOTS = ["hero", "detail", "packshot"];
const Shotcraft: React.FC<P> = ({ t, T }) => {
  if (t < T.A.fourShot - 0.36 || t > T.A.edit + 0.05) return null;
  const enter = eOut(ramp(t, T.A.fourShot - 0.34, T.A.fourShot + 0.02));
  const exit = eIn(ramp(t, T.A.edit - 0.32, T.A.edit - 0.02));
  const cards = ramp(t, T.A.promos - 0.06, T.A.promos + 0.4);
  const shotIn = (i: number) => eOut(ramp(t, T.A.fourShot + 0.02 + i * 0.08, T.A.fourShot + 0.28 + i * 0.08));
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${40 * (1 - enter)}px) scale(${1 - 0.04 * exit})` }}>
      <div style={abs({ left: 60, top: 660 })}>
        <Card w={960}>
          <Bar title="video-shotcraft" />
          <div style={{ padding: "32px 46px 38px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.sub }}>PICK 04 / 20</span>
              <Tag text="Apache-2.0" kind="green" size={22} />
            </div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 82, letterSpacing: "-0.045em", lineHeight: 1, marginTop: 8 }}>Video Shotcraft</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 30, color: C.sub, marginTop: 10, opacity: clamp(ramp(t, T.A.shot + 0.05, T.A.shot + 0.25) * 3) }}>Product promos from Claude Code or Codex.</div>
            <div style={{ display: "flex", gap: 14, marginTop: 24 }}>
              {SHOTS.map((s, i) => (
                <div key={s} style={{ flex: 1, borderRadius: 18, overflow: "hidden", border: `2px solid ${cards > 0.4 ? C.peachLn : C.cardLine}`, opacity: clamp(shotIn(i) * 2), transform: `scale(${lerp(0.92, 1, shotIn(i))})` }}>
                  <div style={{ height: 190, background: ["linear-gradient(160deg,#F7E3D6,#E8B08F)", "linear-gradient(160deg,#DCD8D2,#A8A29A)", "linear-gradient(160deg,#F4A884,#C8693F)"][i], display: "grid", placeItems: "center" }}>
                    <span style={{ width: 92, height: 92, borderRadius: 46, background: "rgba(255,255,255,.75)", display: "grid", placeItems: "center" }}><Play size={36} color={C.ink} /></span>
                  </div>
                  <div style={{ padding: "10px 12px", fontFamily: MONO, fontSize: 22, color: C.sub }}>{s}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 11 · editable (edit → cta) */
const EditShot: React.FC<P> = ({ t, T }) => {
  if (t < T.A.edit - 0.32 || t > T.A.cta + 0.1) return null;
  const enter = eOut(ramp(t, T.A.edit - 0.3, T.A.edit + 0.04));
  const out = eIn(ramp(t, T.A.cta - 0.46, T.A.cta - 0.2));
  const grab = eInOut(ramp(t, T.A.shotEnd - 0.6, T.A.shotEnd - 0.1));
  const tracks = ["hero.mp4", "detail.mp4", "packshot.mp4"];
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2) * (1 - out), transform: `translateY(${500 * (1 - enter)}px)` }}>
      <div style={abs({ left: 60, top: 700 })}>
        <Card w={960} style={{ padding: "30px 40px 36px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.sub }}>TIMELINE</span>
            <span style={{ marginLeft: "auto" }}><Tag text="every shot editable ✓" kind="green" size={22} /></span>
          </div>
          {tracks.map((track, i) => {
            const clip: React.CSSProperties = {
              left: `${8 + i * 8}%`,
              top: 4,
              width: `${46 + i * 9}%`,
              bottom: 4,
              borderRadius: 8,
              background: i === 0 ? C.peach : i === 1 ? "#E8B08F" : "#DCD8D2",
              border: `2px solid ${i === 0 ? C.peachLn : "transparent"}`,
              transform: `translateX(${i === 0 ? grab * 70 : 0}px)`,
            };
            const handle: React.CSSProperties = { top: 0, bottom: 0, width: 10, borderRadius: 4, background: i === 0 ? C.peachLn : "rgba(0,0,0,.15)" };
            return (
              <div key={track} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: i ? 14 : 20 }}>
                <span style={{ width: 140, fontFamily: MONO, fontSize: 22, color: C.sub }}>{track}</span>
                <div style={{ flex: 1, height: 52, borderRadius: 10, background: C.soft, position: "relative", overflow: "hidden" }}>
                  <div style={{ ...abs(clip) }}>
                    <span style={{ ...abs({ left: 4 }), ...handle }} />
                    <span style={{ ...abs({ right: 4 }), ...handle }} />
                  </div>
                </div>
              </div>
            );
          })}
          <div style={{ marginTop: 22, display: "flex", gap: 12 }}>
            <Tag text="1080×1920" size={22} />
            <Tag text="full Remotion project" kind="salmon" size={22} />
          </div>
        </Card>
        {t < T.A.shotEnd + 0.2 ? (
          <div style={{ ...abs({ left: lerp(700, 620, grab), top: lerp(260, 236, grab) }) }}><Cursor size={54} /></div>
        ) : null}
      </div>
    </div>
  );
};

export const Hook = RepoWall;
export { Marquee };
export const HookB = Marquee;
export { Four, Hyper, HyperCard, HtmlVideo, NoTimeline, Gsap, Easing, Blender, Viewport, Shotcraft, EditShot };
