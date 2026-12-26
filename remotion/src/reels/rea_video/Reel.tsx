import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../theme/lib";
import { Bar, Pill, Play, Star, Tag, Ticks } from "../../theme/ui";
import { A, BED, CHROME, HB, KEY, MARKS, VOICE, WORDS as WORDLIST, cues, darkW, salmonW } from "./script";

/**
 * rea-video × haneefbuilds — 9:16 Instagram reel (23.9 s, 716 frames).
 *
 * Look: house theme (paper grid, one salmon accent, white cards, mono labels, two-tone headline).
 * Motion: the camera never settles and every scene leaves in a move the next one continues —
 * push into the name → salmon frame becomes the browser bar → whip → fly-up → rise → slide → fan → lights out →
 * salmon wipe → slam. Every event is keyed to a spoken word in script.tsx.
 */

/* ================================================================ shared bits */

/** Abstract 9:16 "shot" still. v: 0 live-ish, 1 AI-ish, 2 code-ish. No footage is used — these are drawings. */
const Thumb: React.FC<{ w: number; h: number; v: number; label?: string; r?: number }> = ({ w, h, v, label, r = 14 }) => {
  const base = [`linear-gradient(160deg,#4A3528,#241A14)`, `linear-gradient(160deg,#3A2A34,#201722)`, `linear-gradient(160deg,#2B2F33,#171B1E)`][v];
  return (
    <div style={{ width: w, height: h, borderRadius: r, background: base, position: "relative", overflow: "hidden", flex: "none" }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        {v === 0 ? (
          <>
            <circle cx={w * 0.5} cy={h * 0.42} r={w * 0.2} fill="#C98A63" opacity={0.55} />
            <rect x={w * 0.24} y={h * 0.62} width={w * 0.52} height={h * 0.34} rx={w * 0.1} fill="#8D5C40" opacity={0.4} />
          </>
        ) : v === 1 ? (
          <>
            <circle cx={w * 0.5} cy={h * 0.4} r={w * 0.26} fill="#F4A884" opacity={0.35} />
            <path d={`M${w * 0.18} ${h * 0.9} Q${w * 0.5} ${h * 0.52} ${w * 0.82} ${h * 0.9}`} stroke="#F4A884" strokeWidth={w * 0.05} fill="none" opacity={0.55} />
          </>
        ) : (
          <>
            <rect x={w * 0.2} y={h * 0.3} width={w * 0.6} height={h * 0.1} rx={w * 0.03} fill="#F4A884" opacity={0.5} />
            <rect x={w * 0.2} y={h * 0.46} width={w * 0.42} height={h * 0.06} rx={w * 0.02} fill="#fff" opacity={0.3} />
            <rect x={w * 0.2} y={h * 0.58} width={w * 0.52} height={h * 0.06} rx={w * 0.02} fill="#fff" opacity={0.18} />
          </>
        )}
      </svg>
      {label ? (
        <span style={{ position: "absolute", left: 10, top: 8, fontFamily: MONO, fontSize: 18, color: "rgba(255,255,255,.82)", background: "rgba(0,0,0,.45)", padding: "2px 8px", borderRadius: 6 }}>{label}</span>
      ) : null}
    </div>
  );
};

/** Dark window chrome (the tool's own screen). */
const DarkBar: React.FC<{ title: string }> = ({ title }) => (
  <div style={{ position: "relative", height: 78, display: "flex", alignItems: "center", padding: "0 28px", borderBottom: "2px solid #302823" }}>
    {["#5A4A3F", "#4A3C33", "#3D322B"].map((c) => (
      <span key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c, marginRight: 10 }} />
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, textAlign: "center", fontFamily: MONO, fontSize: 26, color: "#A89C91" }}>{title}</div>
  </div>
);

const DARK = { bg: "#191512", line: "#352D27", bar: "#302823", txt: "#A89C91" };
const DARK_CARD: React.CSSProperties = { background: DARK.bg, border: `2px solid ${DARK.line}`, borderRadius: 26, boxShadow: "0 40px 80px -30px rgba(20,12,8,.55), 0 12px 26px -10px rgba(20,12,8,.35)", overflow: "hidden" };

/* ================================================================ 1 · hook: the video being taken apart (0 → called) */
const SHOT_V = [0, 1, 2, 0];
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.called + 0.1) return null;
  const enter = eOut(ramp(t, 0, 0.5));
  const push = eIn(ramp(t, A.called - 0.42, A.called + 0.02));
  const drift = Math.sin(t * 0.8) * 0.35;
  const sel = ramp(t, A.video0 + 0.1, A.video0 + 0.4);
  return (
    <div style={{ ...fill, transformOrigin: "540px 900px", transform: `scale(${lerp(1.06, 1, enter) * (1 + 2.6 * push)}) translateY(${(1 - enter) * 40}px)`, opacity: 1 - push }}>
      <div style={{ ...abs({ left: 70, top: 640 - t * 5 }), transform: `rotate(${-1.4 + drift}deg)` }}>
        <div style={{ width: 940, ...DARK_CARD }}>
          <DarkBar title="instagram.com/reel · demo" />
          <div style={{ padding: "26px 28px 30px" }}>
            <div style={{ display: "flex", gap: 22 }}>
              <div style={{ position: "relative", width: 300, height: 430, borderRadius: 18, overflow: "hidden", background: "linear-gradient(165deg,#5A3D2C,#241A14)" }}>
                <svg width={300} height={430} viewBox="0 0 300 430">
                  <circle cx={150} cy={170} r={62} fill="#C98A63" opacity={0.5} />
                  <rect x={70} y={255} width={160} height={130} rx={34} fill="#8D5C40" opacity={0.38} />
                  <rect x={26} y={26} width={248} height={378} rx={16} fill="none" stroke={C.peach} strokeWidth={4} strokeDasharray="14 10" opacity={0.7} />
                </svg>
                <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
                  <Play size={72} />
                </div>
                <span style={{ position: "absolute", left: 14, bottom: 12, fontFamily: MONO, fontSize: 24, color: "#fff", background: "rgba(0,0,0,.5)", padding: "4px 10px", borderRadius: 8 }}>00:00 – 00:37</span>
              </div>
              <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {SHOT_V.map((v, i) => {
                  const p = pop(t, 0.14 + i * 0.07, 0.26);
                  const lab = pop(t, A.shotBy + 0.02 + i * 0.07, 0.26);
                  return (
                    <div key={i} style={{ opacity: clamp(p * 2), transform: `scale(${lerp(0.86, 1, p)})` }}>
                      <Thumb w={268} h={150} v={v} label={lab > 0.5 ? `S${i + 1}` : undefined} />
                    </div>
                  );
                })}
                <div style={{ gridColumn: "1 / 3", display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 24, color: DARK.txt, marginTop: 4 }}>
                  <span>8 SHOTS</span>
                  <span style={{ color: C.peach }}>FILMED · AI · CODE</span>
                </div>
              </div>
            </div>
          </div>
          {/* the reference's signature: a selection box with corner handles */}
          <div style={{ ...abs({ inset: -16 }), border: `3px solid ${C.peach}`, borderRadius: 26, opacity: sel }}>
            <Ticks s={14} off={-14} color={C.peach} k={eBack(sel)} />
          </div>
        </div>
      </div>
      <div style={{ ...abs({ left: 70, top: 1300 }), display: "flex", gap: 14, alignItems: "center", opacity: clamp(ramp(t, A.free - 0.04, A.free + 0.2) * 2), transform: `translateY(${(1 - eOut(ramp(t, A.free - 0.04, A.free + 0.24))) * 22}px)` }}>
        <Tag text="JuneYaooo/rea-video" size={26} style={{ background: C.card, color: "#3A3833" }} />
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Star size={30} /><Tag text="12.1k" size={26} /></span>
        <Tag text="apache-2.0" size={26} />
      </div>
      <div style={{ ...abs({ left: 72, top: 1388 }), fontFamily: MONO, fontSize: 23, color: C.lead, opacity: ramp(t, A.free + 0.1, A.free + 0.3) }}>snapshot · 22 nov 2026</div>
    </div>
  );
};

/* ================================================================ 2 · the name, full salmon (called → link) */
const Smear: React.FC<{ t: number; at: number; children: React.ReactNode; size: number }> = ({ t, at, children, size }) => {
  const p = ramp(t, at - 0.03, at + 0.16);
  return <div style={{ opacity: clamp(p * 2.5), transformOrigin: "0 50%", transform: `translateX(${(1 - eOut(p)) * size * 0.5}px) scaleX(${1 + (1 - eOut(p)) * 0.5})` }}>{children}</div>;
};
const BROW = 50; // browser bar the salmon frame becomes
const BRT = 630;
const Name: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.called - 0.14 || t > A.openCard2 + 0.2) return null;
  const g = eInOut(ramp(t, A.called - 0.14, A.called + 0.2));
  const m = eInOut(ramp(t, A.openCard - 0.06, A.openCard2 + 0.12));
  const w = lerp(1080, 980, m);
  const h = lerp(lerp(300, 1920, g), 84, m);
  const left = lerp(0, BROW, m);
  const top = lerp(960 - h / 2, BRT, m);
  const box = ramp(t, A.nameVideo + 0.06, A.nameVideo + 0.26);
  const pill = pop(t, A.name + 0.18);
  const dolly = lerp(1.1, 1, eOut(ramp(t, A.called, A.openCard)));
  return (
    <div style={{ ...abs({ left, top, width: w, height: h }), borderRadius: lerp(m > 0 ? 0 : 16, 26, m), overflow: "hidden", background: SALMON_BG, boxShadow: "0 30px 60px -30px rgba(151,83,60,.5)" }}>
      <div style={{ ...fill, ...SALMON_GRID, opacity: 1 - m }} />
      <div style={{ ...abs({ left: (w - 1080) / 2, top: (h - 1920) / 2, width: 1080, height: 1920 }), transform: `scale(${dolly})`, opacity: (1 - eIn(clamp(m * 1.5))) * clamp((g - 0.35) * 3) }}>
        <div style={{ ...abs({ left: 0, right: 0, top: 700 }), display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", display: "inline-flex", gap: 26, padding: "6px 14px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 176, lineHeight: 1, letterSpacing: "-0.055em", color: C.ink }}>
            <span style={{ ...abs({ inset: -14 }), border: `4px solid ${C.peachD}`, borderRadius: 16, opacity: box }}>
              <Ticks s={22} off={-13} color={C.peachD} k={eBack(box)} />
            </span>
            <Smear t={t} at={A.name} size={176}>REA</Smear>
            <Smear t={t} at={A.nameVideo} size={176}>video</Smear>
          </div>
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: 950 }), textAlign: "center", fontFamily: MONO, fontSize: 30, letterSpacing: "0.16em", color: "#7D4430", opacity: ramp(t, A.nameVideo + 0.1, A.nameVideo + 0.3) }}>REVERSE-ENGINEER ANY VIDEO</div>
        <div style={{ ...abs({ left: 0, right: 0, top: 1180 }), textAlign: "center", transform: `scale(${pill})` }}>
          <Pill text="install github.com/JuneYaooo/rea-video" dot={C.peachD} size={28} />
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: 1282 }), textAlign: "center", fontFamily: MONO, fontSize: 26, color: "#7D4430", opacity: ramp(t, A.name + 0.3, A.name + 0.55) }}>apache-2.0 · free tools-only · runs locally</div>
      </div>
    </div>
  );
};

/* ================================================================ 3 · give it a link (link → then) */
const FILE_TXT = "/Users/you/Movies/reel.mp4";
const Input: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.openCard - 0.08 || t > A.then + 0.1) return null;
  const open = eOut(ramp(t, A.openCard, A.openCard2 + 0.24));
  const body = ramp(t, A.openCard2 - 0.02, A.openCard2 + 0.18);
  const whip = eIn(ramp(t, A.then - 0.36, A.then - 0.02));
  const typed = FILE_TXT.slice(0, Math.floor(ramp(t, A.linkWord, A.linkAnd + 0.34) * FILE_TXT.length));
  const press = Math.sin(ramp(t, A.cuts - 0.09, A.cuts + 0.05) * Math.PI);
  const tail = ramp(t, A.cuts + 0.02, A.cuts + 0.14);
  return (
    <div style={{ ...fill, transform: `translateX(${-1500 * whip}px)` }}>
      <div style={{ ...abs({ left: BROW, top: BRT, width: 980, height: lerp(84, 760, open) }), background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, boxShadow: "0 34px 70px -24px rgba(70,58,46,.30), 0 10px 24px -8px rgba(70,58,46,.12)", overflow: "hidden" }}>
        <Bar title="rea-video" />
        <div style={{ padding: "32px 40px 36px", opacity: body }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ flex: 1, border: `3px solid ${C.cardLine}`, borderRadius: 18, padding: "18px 24px", fontFamily: MONO, fontSize: 29, color: "#3A3833", background: "#FBF8F4" }}>
              {typed || <span style={{ color: "#B4AEA4" }}>paste a video file</span>}
              <span style={{ color: C.peachLn }}>|</span>
            </div>
            <div style={{ background: press > 0.05 ? C.peachLn : C.peach, borderRadius: 18, padding: "20px 30px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, color: C.ink, transform: `scale(${1 - 0.08 * press})`, boxShadow: "0 12px 26px -12px rgba(151,83,60,.7)" }}>Break down</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "30px 0 16px", opacity: tail }}>
            <span style={{ fontFamily: MONO, fontSize: 26, color: C.sub }}>split → 8 shots</span>
            <div style={{ flex: 1, height: 2, background: "#EFECE7" }} />
            <span style={{ fontFamily: MONO, fontSize: 26, color: C.peachInk }}>00:00 → 00:37</span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {[0, 1, 2, 0, 1, 2, 0, 1].map((v, i) => {
              const p = pop(t, A.cuts + 0.06 + i * 0.07, 0.24);
              return (
                <div key={i} style={{ opacity: clamp(p * 2), transform: `scale(${lerp(0.7, 1, p)})` }}>
                  <Thumb w={104} h={186} v={v} label={`S0${i + 1}`} />
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, opacity: tail }}>
            {[1.9, 6.4, 9.1, 14.2, 18.6, 23.4, 29.1, 34.2].map((s) => (
              <span key={s} style={{ width: 104, textAlign: "center", fontFamily: MONO, fontSize: 19, color: C.lead }}>{s.toFixed(1)}s</span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24, height: 56, alignItems: "center", opacity: ramp(t, A.shots - 0.04, A.shots + 0.16) }}>
            <Tag text="✓ ffmpeg" kind="green" />
            <Tag text="python 3.10+" />
            <Tag text="runs locally" />
            <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 21, color: C.lead }}>example data</span>
          </div>
          <div style={{ height: 2, background: "#EFECE7", margin: "22px 0 18px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 14, height: 56, opacity: ramp(t, A.shots + 0.02, A.shots + 0.22) }}>
            <span style={{ fontFamily: MONO, fontSize: 24, color: C.lead }}>you get</span>
            <Tag text="report.html" />
            <Tag text="VIDEO.md" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 4 · how was each shot made (then → every) */
const Row: React.FC<{ label: string; val: string; p: number; fillW: number; hot?: boolean }> = ({ label, val, p, fillW, hot }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, background: hot ? C.peachLt : "#F7F5F1", border: `${hot ? 3 : 2}px solid ${hot ? C.peachLn : C.cardLine}`, borderRadius: 20, padding: "22px 20px", opacity: clamp(p * 2.6), transform: `translateX(${(1 - eOut(p)) * 34}px)`, transformOrigin: "0 50%" }}>
    <span style={{ width: 150, fontFamily: MONO, fontSize: 28, fontWeight: 700, letterSpacing: "0.06em", color: hot ? C.peachD : C.sub }}>{label}</span>
    <div style={{ flex: 1, height: 12, borderRadius: 6, background: hot ? "#F2D3C3" : "#EAE6DF" }}>
      <div style={{ width: `${fillW * 100}%`, height: 12, borderRadius: 6, background: hot ? C.peachLn : "#C9C2B8" }} />
    </div>
    <span style={{ width: 54, textAlign: "right", fontFamily: MONO, fontSize: 25, color: hot ? C.peachD : C.lead }}>{val}</span>
  </div>
);
const Classify: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.then - 0.34 || t > A.every + 0.4) return null;
  const inn = eOut(ramp(t, A.then - 0.32, A.then + 0.04));
  const out = eInOut(ramp(t, A.every + 0.02, A.every + 0.34));
  const f = ramp(t, A.filmed - 0.02, A.filmed + 0.34);
  const ai = ramp(t, A.ai - 0.02, A.ai + 0.3);
  const cd = ramp(t, A.code - 0.02, A.code + 0.3);
  return (
    <div style={{ ...fill, transform: `translate(${1500 * (1 - inn)}px) scale(${1 + 2.2 * out})`, transformOrigin: "24% 53%", opacity: 1 - out }}>
      <div style={{ ...abs({ left: 56, top: 630 }), width: 968, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, boxShadow: "0 34px 70px -24px rgba(70,58,46,.30), 0 10px 24px -8px rgba(70,58,46,.12)", transform: "rotate(-0.8deg)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "26px 36px 0" }}>
          <span style={{ fontFamily: MONO, fontSize: 27, color: C.sub }}>example shot · 2.4 s</span>
          <Tag text="repo holdout · 99.6%" size={23} />
        </div>
        <div style={{ display: "flex", gap: 30, padding: "24px 36px 34px" }}>
          <Thumb w={330} h={640} v={0} label="S03" r={18} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 18 }}>How was it made?</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Row label="FILMED" val=".97" p={clamp(f * 1.6)} fillW={0.97 * eOut(f)} hot />
              <Row label="AI VIDEO" val=".02" p={ai} fillW={0.03 * ai} />
              <Row label="CODE" val=".01" p={cd} fillW={0.02 * cd} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 22, alignItems: "flex-start" }}>
              {["✓ sensor noise", "✓ frame cadence", "✓ hand motion"].map((x, i) => {
                const p = pop(t, A.code + 0.1 + i * 0.07, 0.26);
                return <span key={x} style={{ transform: `scale(${p})`, opacity: clamp(p * 2) }}><Tag text={x} kind={i === 0 ? "green" : "grey"} size={24} /></span>;
              })}
            </div>
            <div style={{ height: 2, background: "#EFECE7", margin: "10px 0 16px" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontFamily: MONO, fontSize: 23, color: C.lead }}>11 labels</span>
              <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 23, color: C.sub }}>report.html · VIDEO.md</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 5 · the receipts: captions, cuts, BPM, SFX (every → prompt) */
const Receipts: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.every + 0.14 || t > A.prompt0 + 0.1) return null;
  const rise = eOut(ramp(t, A.every + 0.18, A.every + 0.54));
  const out = eIn(ramp(t, A.prompt0 - 0.36, A.prompt0 - 0.02));
  const bpm = pop(t, A.bpm - 0.04, 0.28);
  const meta = ramp(t, A.effect + 0.06, A.effect + 0.26);
  const stats = ramp(t, A.effect + 0.2, A.effect + 0.4);
  const CAPS = [46, 70, 58, 84, 64, 92, 56, 74];
  return (
    <div style={{ ...fill, transform: `scale(${lerp(1.05, 1, rise)}) translateY(${-1500 * out}px)`, opacity: clamp(rise * 1.4), transformOrigin: "50% 45%" }}>
      <div style={{ width: 960, marginLeft: 60, marginTop: 620, ...DARK_CARD }}>
        <DarkBar title="timeline · 00:00 → 00:37" />
        <div style={{ padding: "22px 26px 26px" }}>
          {/* CAPTIONS */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, height: 118 }}>
            <span style={{ width: 104, fontFamily: MONO, fontSize: 22, color: t > A.caption ? C.peach : DARK.txt }}>CAPTIONS</span>
            <div style={{ flex: 1, height: 98, background: "#221C18", borderRadius: 10, display: "flex", alignItems: "center", gap: 6, padding: "0 6px" }}>
              {CAPS.map((w, i) => {
                const p = eOut(ramp(t, A.caption + 0.02 + i * 0.09, A.caption + 0.2 + i * 0.09));
                return <div key={i} style={{ width: w * 1.05 * p, height: 52, borderRadius: 6, background: C.peach, opacity: 0.55 + ((i * 7) % 5) / 10, flex: "none" }} />;
              })}
            </div>
          </div>
          {/* CUTS */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, height: 118 }}>
            <span style={{ width: 104, fontFamily: MONO, fontSize: 22, color: t > A.cut2 ? C.peachLn : DARK.txt }}>CUTS</span>
            <div style={{ flex: 1, height: 98, background: "#221C18", borderRadius: 10, display: "flex", alignItems: "center", gap: 12, padding: "0 10px" }}>
              {Array.from({ length: 10 }, (_, i) => {
                const p = eOut(ramp(t, A.cut2 + 0.02 + i * 0.03, A.cut2 + 0.12 + i * 0.03));
                return <div key={i} style={{ width: 19, height: 56 * p, borderRadius: 4, background: C.peachLn }} />;
              })}
            </div>
          </div>
          {/* SFX */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, height: 118 }}>
            <span style={{ width: 104, fontFamily: MONO, fontSize: 22, color: t > A.sfx ? C.peach : DARK.txt }}>SFX</span>
            <div style={{ flex: 1, height: 98, position: "relative", background: "#221C18", borderRadius: 10 }}>
              {[8, 17, 29, 41, 53, 66, 78, 88, 94].map((x, i) => {
                const p = pop(t, A.sfx + 0.06 + i * 0.055, 0.24);
                return <span key={x} style={{ position: "absolute", left: `${x}%`, top: 38, width: 20, height: 20, background: C.peach, transform: `rotate(45deg) scale(${p})`, borderRadius: 3 }} />;
              })}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, paddingTop: 14, borderTop: `2px solid ${DARK.bar}` }}>
            <span style={{ fontFamily: MONO, fontSize: 25, color: DARK.txt }}>human voice · music + SFX</span>
            <span style={{ fontFamily: MONO, fontSize: 30, color: C.peach, transform: `scale(${bpm})`, opacity: clamp(bpm * 2) }}>122 BPM</span>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 14, height: 54, alignItems: "center", opacity: meta }}>
            <Tag text="✓ SRT" kind="green" size={24} />
            <Tag text="✓ ASS" kind="green" size={24} />
            {["cut ✓", "beat ✓", "sfx ✓"].map((x) => <Tag key={x} text={x} size={24} style={{ background: "#221C18", color: "#CBBFB4", border: `2px solid ${DARK.line}` }} />)}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 18, paddingTop: 16, borderTop: `2px solid ${DARK.bar}`, opacity: clamp(stats * 2), transform: `translateY(${(1 - eOut(stats)) * 14}px)` }}>
            {[["8", "shots"], ["±0.1 s", "caption timing"], ["±0.2 s", "sfx placement"], ["11", "shot labels"]].map(([a, b]) => (
              <div key={b} style={{ flex: 1 }}>
                <div style={{ fontFamily: MONO, fontSize: 38, color: C.peach, lineHeight: 1 }}>{a}</div>
                <div style={{ fontFamily: MONO, fontSize: 19, color: "#8A8078", marginTop: 4 }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 6 · a prompt per shot (prompt → end0) */
const PROMPT = "close-up, 50mm, shallow focus.\nA hand lifts the bottle into\nlow sun, dust in the light.\nslow push-in, 2.4 s";
const Prompt: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.prompt0 - 0.38 || t > A.end0 + 0.1) return null;
  const rise = eOut(ramp(t, A.prompt0 - 0.36, A.prompt0 + 0.08));
  const out = eIn(ramp(t, A.end0 - 0.36, A.end0 - 0.02));
  const typedN = Math.floor(ramp(t, A.promptW, A.recreate + 0.1) * PROMPT.length);
  const ok = pop(t, A.recreate + 0.16, 0.28);
  const md = eOut(ramp(t, A.prompt0 + 0.06, A.prompt0 + 0.34));
  return (
    <div style={{ ...fill, transform: `translateX(${-1200 * out}px) translateY(${lerp(1200, 0, rise)}px)` }}>
      <div style={{ ...abs({ left: 96, top: 1276 }), width: 900, background: "#F7F5F1", border: `2px solid ${C.cardLine}`, borderRadius: 24, padding: "24px 30px", boxShadow: "0 24px 50px -26px rgba(70,58,46,.35)", transform: `rotate(1.6deg) scale(${lerp(0.96, 1, md)})`, opacity: clamp(md * 1.4) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.lead }}>VIDEO.MD</span>
          <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 20, color: "#B4AEA4" }}>for your agent</span>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 24, color: C.sub, lineHeight: 1.6, marginTop: 10 }}>## shot 05 · how: filmed · 2.4 s<br />prompt: &quot;close-up, 50mm, low sun&quot;</div>
      </div>
      <div style={{ ...abs({ left: 60, top: 640 }), width: 960, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, boxShadow: "0 34px 70px -24px rgba(70,58,46,.30), 0 10px 24px -8px rgba(70,58,46,.12)", transform: "rotate(-1.2deg)", overflow: "hidden" }}>
        <Bar title="shot 05 · prompt" />
        <div style={{ padding: "26px 36px 32px" }}>
          <div style={{ display: "flex", gap: 12, height: 58, alignItems: "center" }}>
            {[["FILMED", "salmon"], ["50mm", "grey"], ["handheld", "grey"], ["golden hour", "grey"]].map(([x, k], i) => {
              const p = pop(t, A.prompt0 + 0.02 + i * 0.06, 0.26);
              return <span key={x} style={{ transform: `scale(${p})`, opacity: clamp(p * 2) }}><Tag text={x} kind={k as "salmon" | "grey"} /></span>;
            })}
          </div>
          <div style={{ fontFamily: MONO, border: `3px solid ${C.peachLn}`, borderRadius: 20, padding: "22px 26px", fontSize: 29, lineHeight: 1.5, background: "#FBF8F4", color: "#3A3833", boxShadow: "0 0 0 8px rgba(244,168,132,.16)", marginTop: 14, minHeight: 300, whiteSpace: "pre-wrap" }}>
            <span style={{ color: C.peachInk }}>&gt; </span>
            {PROMPT.slice(0, typedN)}
            <span style={{ color: C.peachLn, opacity: Math.floor(t * 4) % 2 ? 1 : 0.15 }}>|</span>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 22, alignItems: "center", height: 60 }}>
            <span style={{ transform: `scale(${ok})`, opacity: clamp(ok * 2) }}><Tag text="✓ copy prompt" kind="green" /></span>
            <span style={{ fontFamily: MONO, fontSize: 24, color: C.lead }}>for any video model</span>
          </div>
          <div style={{ height: 2, background: "#EFECE7", margin: "18px 0 16px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.lead }}>8 shots</span>
            <div style={{ flex: 1, height: 10, borderRadius: 5, background: "#EFECE7", display: "flex", gap: 8, overflow: "hidden" }}>
              {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ flex: 1, background: i === 4 ? C.peachLn : "#DED8D0", borderRadius: 3 }} />)}
            </div>
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.peachInk }}>+ a vision model</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 7 · the remake plan (end0 → then2) */
const COLS: [string, string, string, string][] = [
  ["FILM", "2 setups", "1 set · 2 camera positions", "handheld, 50mm"],
  ["GENERATE", "5 clips", "3.4 s average", "minimax h3"],
  ["CODE", "1 project", "remotion · 8 cards", "kinetic type"],
];
const Plan: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.end0 - 0.36 || t > A.then2 + 0.08) return null;
  const inn = eOut(ramp(t, A.end0 - 0.34, A.end0 + 0.04));
  const out = eInOut(ramp(t, A.then2 - 0.32, A.then2 - 0.02));
  const sparks = [A.film, A.generate, A.code3];
  return (
    <div style={{ ...fill, transform: `translateX(${900 * (1 - inn)}px) scale(${lerp(1, 1.12, out)})`, opacity: 1 - out * 0.9 }}>
      {COLS.map(([h, n, d, tag], i) => {
        const p = eBack(ramp(t, A.end0 - 0.3 + i * 0.09, A.end0 + 0.02 + i * 0.09));
        const lit = pop(t, sparks[i] - 0.06, 0.26);
        return (
          <div key={h} style={{ ...abs({ left: 44 + i * 326, top: 716 + (i % 2 ? 54 : 0) }), width: 306, padding: "32px 22px", background: C.card, border: `${i === 1 ? 3 : 2}px solid ${i === 1 ? C.peachLn : C.cardLine}`, borderRadius: 30, boxShadow: i === 1 ? "0 34px 70px -20px rgba(151,83,60,.45)" : "0 34px 70px -24px rgba(70,58,46,.30)", transform: `rotate(${[-1.6, 1.2, -0.9][i]}deg) scale(${lerp(0.82, 1, p)}) translateY(${(1 - p) * 50}px)`, opacity: clamp(p * 2.2), transformOrigin: "50% 100%" }}>
            <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.14em", color: lit > 0.5 ? C.peachInk : C.sub }}>{h}</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 62, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.02, marginTop: 12, transform: `scale(${lerp(0.92, 1, lit)})`, transformOrigin: "0 50%" }}>{n}</div>
            <div style={{ height: 2, background: "#EFECE7", margin: "18px 0" }} />
            <div style={{ fontFamily: DISPLAY, fontSize: 24, color: "#3A3833", lineHeight: 1.35 }}>{d}</div>
            <div style={{ fontFamily: MONO, fontSize: 21, color: C.lead, marginTop: 12 }}>{tag}</div>
            {i === 1 ? <div style={{ fontFamily: MONO, fontSize: 21, color: C.peachInk, marginTop: 14 }}>↓ batch by model limits<br />paid model calls</div> : <div style={{ height: 40 }} />}
          </div>
        );
      })}
      <div style={{ ...abs({ left: 44, top: 1300 }), width: 960, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 22, padding: "20px 26px", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 18px 40px -22px rgba(70,58,46,.35)", opacity: clamp(ramp(t, A.end0 + 0.22, A.end0 + 0.42) * 2), transform: `translateY(${(1 - eOut(ramp(t, A.end0 + 0.22, A.end0 + 0.46))) * 24}px)` }}>
        <span style={{ fontFamily: MONO, fontSize: 23, color: C.sub }}>one plan</span>
        <span style={{ fontFamily: MONO, fontSize: 23, color: C.lead }}>→</span>
        {["film", "generate", "code"].map((x, i) => {
          const lit = pop(t, sparks[i] - 0.04, 0.26);
          return <Tag key={x} text={x} kind="salmon" size={25} style={{ background: lit > 0.5 ? C.peachInk : "#B9AFA4", color: "#fff", border: `2px solid ${lit > 0.5 ? C.peachD : "#B9AFA4"}` }} />;
        })}
        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 20, color: C.lead }}>example data · counts vary</span>
      </div>
    </div>
  );
};

/* ================================================================ 8 · remade with your elements, full dark (then2 → cta) */
const Phone: React.FC<{ t: number; x: number; yours: boolean; p: number }> = ({ t, x, yours, p }) => {
  const on = ramp(t, A.swapped - 0.04, A.swapped + 0.18);
  const accent = yours ? on : 0;
  return (
    <div style={{ ...abs({ left: x, top: 1006 }), textAlign: "center", opacity: clamp(p * 2), transform: `translateY(${(1 - eOut(p)) * 90}px) rotate(${(1 - eOut(p)) * 6}deg)` }}>
      <div style={{ position: "relative", width: 280, height: 440, borderRadius: 26, overflow: "hidden", border: `6px solid ${accent > 0.5 ? C.peach : "#3A2F28"}`, background: yours ? "linear-gradient(165deg,#6B4530,#2A1D15)" : "linear-gradient(165deg,#5A3D2C,#241A14)", boxShadow: accent > 0.5 ? "0 30px 60px -22px rgba(244,168,132,.35)" : "0 24px 50px -24px rgba(0,0,0,.6)" }}>
        <svg width={280} height={440} viewBox="0 0 280 440">
          <circle cx={140} cy={180} r={60} fill={yours ? C.peach : "#C98A63"} opacity={yours ? 0.35 + 0.25 * accent : 0.45} />
          <rect x={60} y={262} width={160} height={140} rx={30} fill={yours ? C.peachLn : "#8D5C40"} opacity={yours ? 0.45 : 0.35} />
        </svg>
        <span style={{ position: "absolute", left: 12, bottom: 10, fontFamily: MONO, fontSize: 20, color: yours && accent > 0.5 ? C.ink : "#fff", background: yours && accent > 0.5 ? C.peach : "rgba(0,0,0,.5)", padding: "3px 8px", borderRadius: 6 }}>00:04 · 2.4s</span>
      </div>
      <div style={{ fontFamily: MONO, fontSize: 23, letterSpacing: "0.2em", color: yours && accent > 0.5 ? C.peach : "#9A948B", marginTop: 42 }}>{yours ? "YOURS" : "ORIGINAL"}</div>
    </div>
  );
};
const Remade: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.then2 - 0.24 || t > A.cta - 0.04) return null;
  const on = ramp(t, A.then2 - 0.22, A.then2 + 0.02);
  const slam = ramp(t, A.remakes - 0.04, A.remakes + 0.18);
  const dot = pop(t, A.remakes + 0.24, 0.26);
  const EYE = "SAME PACING · YOUR PRODUCT";
  const eye = EYE.slice(0, Math.floor(ramp(t, A.remakes + 0.12, A.swapped + 0.16) * EYE.length));
  const p1 = eOut(ramp(t, A.then2 + 0.16, A.then2 + 0.4));
  const p2 = eOut(ramp(t, A.then2 + 0.26, A.then2 + 0.5));
  const note = ramp(t, A.swapped + 0.12, A.swapped + 0.32);
  const dolly = lerp(1, 1.05, ramp(t, A.then2, A.cta));
  return (
    <div style={{ ...fill, opacity: on }}>
      <DarkBg t={t} />
      <div style={{ ...fill, transform: `scale(${dolly})` }}>
        <div style={{ ...abs({ left: 0, right: 0, top: 664 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.3em", color: "#9A948B" }}>{eye}</div>
        <div style={{ ...abs({ left: 0, right: 0, top: 722 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 230, letterSpacing: "-0.06em", color: C.cream, lineHeight: 1, transform: `scale(${lerp(1.9, 1, eOut(slam))})`, opacity: clamp(slam * 3) }}>
          Remade
          <span style={{ display: "inline-block", width: 44, height: 44, background: C.peach, marginLeft: 12, borderRadius: 5, transform: `scale(${dot})` }} />
        </div>
        <Phone t={t} x={96} yours={false} p={p1} />
        <div style={{ ...abs({ left: 380, top: 1220 }), opacity: clamp(p1 * 2), color: C.peach, fontFamily: DISPLAY, fontSize: 60, lineHeight: 1 }}>→</div>
        <Phone t={t} x={452} yours p={p2} />
        <div style={{ ...abs({ left: 0, right: 0, top: 1558 }), textAlign: "center", fontFamily: MONO, fontSize: 24, color: "#C9BFB6", opacity: note }}>remake runs through its companion · capsule-cinema · separate project</div>
      </div>
    </div>
  );
};

/* ================================================================ camera + picture */
/** [t, scale, dx, dy] — a slow camera that never settles; each scene's own moves ride on top of it. */
const CAM: CamKey[] = [
  [0, 1.05, 0, 10],
  [A.called - 0.4, 1.0, 0, -4],
  [A.link, 1.03, 0, 0],
  [A.then, 1.0, 0, 6],
  [A.every, 1.03, 0, 0],
  [A.prompt0, 1.0, 0, -6],
  [A.end0, 1.03, 0, 0],
  [A.then2, 1.0, 0, 4],
  [A.cta, 1.02, 0, 0],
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
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta, text: "● recreated demo · spec ad · not affiliated with rea-video" }} />
          <Headline t={t} words={WORDLIST} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Hook t={t} />
      <Name t={t} />
      <Input t={t} />
      <Classify t={t} />
      <Receipts t={t} />
      <Prompt t={t} />
      <Plan t={t} />
      <Remade t={t} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <KeywordCta t={t} keyword="REVERSE" a={A.cta - 0.5} slam={A.slam} send={A.send} end={A.end} link="github.com/JuneYaooo/rea-video" />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const ReaVideoReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDLIST} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
