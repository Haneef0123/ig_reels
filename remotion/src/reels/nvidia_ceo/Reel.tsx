import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../theme/lib";
import { Av, Bar, Card, Pill, Tag, Ticks } from "../../theme/ui";
import { A, BED, BEDS, CHROME, HB, KEY, KEYWORD, LINK, MARKS, VOICE, WORDS, cues, darkW, salmonW } from "./script";

/**
 * nvidia_ceo — "key-person risk". Seven scenes, each owns its entrance and exit; the exit is a move that becomes the next
 * scene (push → salmon, collapse → node, whip-pan, fly-up, rise, whip-pan, push → dark, wipe → CTA).
 * Every time comes from a word index in script.tsx. Chart lines are schematic (tagged "illustrative").
 */

/* ================================================================ 1 · the drop (−28% while he was out) */
const Drop: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.then + 0.1) return null;
  const enter = eOut(ramp(t, 0, 0.45));
  const x = eIn(ramp(t, A.then - 0.4, A.then + 0.05)); // pushes out as the salmon arrives
  const n = Math.min(28, Math.round(4 + 24 * eOut(ramp(t, 0.4, A.n28 + 0.4))));
  const line = eOut(ramp(t, 0.15, A.n28 + 1.2));
  const tags = pop(t, A.n28 + 0.1);
  return (
    <div style={{ ...fill, opacity: 1 - ramp(x, 0.55, 1), transform: `translateY(${lerp(40, 0, enter)}px) scale(${lerp(1, 1.5, x)})`, transformOrigin: "50% 45%" }}>
      <div style={{ ...abs({ left: 50, top: 640 }), transform: `rotate(${-1.2 + Math.sin(t * 0.9) * 0.4}deg) scale(1.02)`, transformOrigin: "50% 0" }}>
        <Card w={980}>
          <Bar title="NVDA · while the CEO was out" />
          <div style={{ padding: "40px 56px 46px" }}>
            <div style={{ fontFamily: MONO, fontSize: 28, color: C.sub }}>Nov 12 → Nov 20</div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginTop: 6 }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 270, fontWeight: 800, letterSpacing: "-0.065em", lineHeight: 0.9 }}>−{n}%</span>
              <svg width={100} height={130} viewBox="0 0 24 24" style={{ marginTop: 34 }}>
                <path d="M12 4v15M5 13l7 7 7-7" fill="none" stroke={C.peachInk} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <svg width={868} height={230} viewBox="0 0 868 230" style={{ marginTop: 14 }}>
              <path d="M0 14 L100 20 L200 60 L300 84 L400 130 L520 150 L640 178 L760 196 L868 214" pathLength={1} stroke={C.peachLn} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1" strokeDashoffset={1 - line} />
            </svg>
            <div style={{ display: "flex", gap: 14, marginTop: 22, flexWrap: "wrap", transform: `scale(${tags})`, transformOrigin: "0 50%", opacity: clamp(tags * 3) }}>
              <Tag text="through Friday" />
              <Tag text="source: CNBC" />
              <Tag text="illustrative chart" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 2 · the return — the ONE full-salmon beat (BACK → +37%) */
const NODE = { x: 196, y: 786 }; // centre of the "1 person" node in scene 3
const Ret: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.then - 0.2 || t > A.one + 0.1) return null;
  const sal = salmonW(t);
  const boxIn = eOut(ramp(t, A.then + 0.04, A.then + 0.34));
  const back = ramp(t, A.back - 0.04, A.back + 0.18);
  const swap = ramp(t, A.jumped - 0.12, A.jumped + 0.06);
  const num = Math.round(37 * eOut(ramp(t, A.jumped, A.n37)));
  const slamP = ramp(t, A.n37 - 0.04, A.n37 + 0.18);
  const c = eInOut(ramp(t, A.one - 0.36, A.one - 0.02)); // box collapses into the node
  const cx = lerp(540, NODE.x, c);
  const cy = lerp(980, NODE.y, c);
  const w = lerp(940, 200, c);
  const h = lerp(560, 200, c);
  const k = Math.min(w / 940, h / 560);
  const pills = ramp(t, A.then + 0.2, A.then + 0.45);
  return (
    <div style={fill}>
      <div style={{ ...abs({ inset: -300 }), background: SALMON_BG, opacity: sal }} />
      <div style={{ ...abs({ inset: -300 }), ...SALMON_GRID, opacity: sal }} />
      <div style={{ ...abs({ left: cx - w / 2, top: cy - h / 2, width: w, height: h }), border: `${4 * Math.max(0.6, k * 3)}px solid ${C.peachD}`, borderRadius: lerp(14, 100, c), background: c > 0.6 ? C.ink : "transparent", opacity: boxIn, transform: `scale(${lerp(1.06, 1, boxIn)})` }}>
        <div style={{ ...abs({ left: (w - 940) / 2, top: (h - 560) / 2, width: 940, height: 560 }), transform: `scale(${k})`, opacity: 1 - eIn(clamp(c * 1.6)) }}>
          <Ticks s={22} off={-13} color={C.peachD} k={eBack(boxIn)} />
          <div style={{ ...fill, display: "grid", placeItems: "center", fontFamily: MONO, fontSize: 38, letterSpacing: "0.2em", color: C.peachD, opacity: (1 - back) * boxIn }}>BOARD VOTE · UNANIMOUS</div>
          <div style={{ ...fill, display: "grid", placeItems: "center", opacity: back * (1 - swap), transform: `scale(${lerp(1.8, 1, eOut(back))})` }}>
            <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 330, letterSpacing: "-0.065em", color: C.ink, lineHeight: 1 }}>
              BACK<span style={{ display: "inline-block", width: 60, height: 60, background: C.peachD, marginLeft: 10, borderRadius: 6 }} />
            </span>
          </div>
          <div style={{ ...fill, display: "grid", placeItems: "center", opacity: swap, transform: `scale(${lerp(1, 1, slamP) * lerp(0.94, 1, eOut(swap))})` }}>
            <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 300, letterSpacing: "-0.065em", color: C.ink, lineHeight: 1 }}>+{num}%</span>
          </div>
        </div>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1330 }), textAlign: "center", opacity: (1 - c) * pills, transform: `translateY(${(1 - eOut(pills)) * 20}px)` }}>
        <Pill size={30} dot={C.peachD} text={t < A.jumped ? "source: Nvidia release · Nov 23" : "as much as · Nov 23 · source: CNBC"} style={{ padding: "16px 32px" }} />
      </div>
    </div>
  );
};

/* ================================================================ 3 · one person (1 person → multi-trillion-dollar company) */
const Risk: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.one - 0.12 || t > A.nvidia2 + 0.05) return null;
  const card = eOut(ramp(t, A.one - 0.1, A.one + 0.2));
  const node = pop(t, A.one - 0.02, 0.34);
  const arrow = eOut(ramp(t, A.person, A.multi));
  const label = eOut(ramp(t, A.company - 0.3, A.company + 0.1));
  const sticker = ramp(t, A.keyRisk - 0.04, A.keyRisk + 0.2);
  const out = eIn(ramp(t, A.nvidia2 - 0.4, A.nvidia2 - 0.05)); // whip-pan left into the filing
  const step = (A.company - A.multi) / 16;
  const SH = ["#F4A884", "#EC9A75", "#F6B596", "#E48F69"];
  return (
    <div style={{ ...fill, transform: `translateX(${-1300 * out}px) rotate(${-3 * out}deg)` }}>
      <div style={{ ...abs({ left: 50, top: 640 }), opacity: card, transform: `rotate(${1 + Math.sin(t * 0.9) * 0.4}deg) scale(1.02)`, transformOrigin: "50% 0" }}>
        <Card w={980}>
          <div style={{ padding: "46px 56px 24px", display: "flex", alignItems: "center", gap: 34 }}>
            <div style={{ flex: "none", width: 200, height: 200, borderRadius: "50%", background: C.ink, display: "grid", placeItems: "center", color: "#fff", fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, textAlign: "center", lineHeight: 1.05, boxShadow: "0 14px 30px -10px rgba(0,0,0,.5)", transform: `scale(${node})` }}>
              <div>
                1<br />
                <span style={{ fontSize: 30, fontWeight: 600 }}>person</span>
              </div>
            </div>
            <svg width={90} height={40} viewBox="0 0 90 40" style={{ opacity: arrow, transform: `translateX(${(1 - arrow) * -20}px)` }}>
              <path d="M4 20 H78 M62 6 L80 20 L62 34" stroke={C.peachLn} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,84px)", gap: 14 }}>
              {Array.from({ length: 16 }, (_, i) => {
                const p = pop(t, A.multi + i * step, 0.22);
                return <div key={i} style={{ width: 84, height: 84, borderRadius: 16, background: `linear-gradient(160deg,${SH[(i * 7) % 4]},${C.peachLn})`, boxShadow: "0 6px 14px -6px rgba(151,83,60,.5)", transform: `scale(${p})`, opacity: clamp(p * 3) }} />;
              })}
            </div>
          </div>
          <div style={{ padding: "0 56px 40px", fontFamily: DISPLAY, fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", opacity: label, transform: `translateY(${(1 - label) * 14}px)` }}>a multi-trillion-dollar company</div>
        </Card>
      </div>
      <div style={{ ...abs({ left: 130, top: 1290, width: 820, height: 240 }), borderRadius: 26, background: C.peach, border: `3px solid ${C.peachLn}`, display: "grid", placeItems: "center", boxShadow: "0 30px 60px -24px rgba(151,83,60,.55)", transform: `scale(${lerp(1.8, 1, eOut(sticker))}) rotate(${lerp(-7, -2, eOut(sticker))}deg)`, opacity: clamp(sticker * 3) }}>
        <Ticks s={22} off={-13} k={eBack(ramp(t, A.keyRisk + 0.1, A.keyRisk + 0.34))} />
        <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 96, letterSpacing: "-0.045em", lineHeight: 1 }}>key-person risk</span>
      </div>
    </div>
  );
};

/* ================================================================ 4 · the backup (8-K, same day) */
const Backup: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.nvidia2 - 0.44 || t > A.ifOut) return null;
  const inn = 1 - eOut(ramp(t, A.nvidia2 - 0.42, A.nvidia2 - 0.05));
  const up = eIn(ramp(t, A.ifOut - 0.42, A.ifOut - 0.06)); // flies up as the test card rises
  const rows: [string, string, number][] = [
    ["Board accepts resignation", "Nov 11", A.nvidia2 + 0.2],
    ["Interim CEO named: Colette Kress", "same day", A.backup],
    ["Board chair named: Harvey Jones", "same day", A.same],
  ];
  const big = pop(t, A.same + 0.04, 0.3);
  const ok = pop(t, A.left + 0.04, 0.26);
  const you = pop(t, A.doYou, 0.3);
  return (
    <div style={{ ...fill, transform: `translate(${1300 * inn}px, ${-1500 * up}px)` }}>
      <div style={{ ...abs({ left: 50, top: 640 }), transform: `rotate(${-1 + Math.sin(t * 0.9) * 0.4}deg)` }}>
        <Card w={980}>
          <Bar title="sec.gov · Form 8-K" />
          <div style={{ padding: "40px 50px 46px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, minHeight: 120 }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 120, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, transform: `scale(${big})`, transformOrigin: "0 50%", opacity: clamp(big * 3) }}>same day</span>
              <span style={{ transform: `scale(${ok})`, opacity: clamp(ok * 3) }}>
                <Tag text="backup named ✓" kind="green" />
              </span>
            </div>
            <div style={{ height: 2, background: "#EFECE7", margin: "34px 0 10px" }} />
            {rows.map(([txt, tag, at]) => {
              const p = eOut(ramp(t, at - 0.04, at + 0.22));
              return (
                <div key={txt} style={{ display: "flex", alignItems: "center", gap: 22, padding: "24px 0", borderBottom: "2px solid #F3F0EB", opacity: p, transform: `translateX(${(1 - p) * 40}px)` }}>
                  <span style={{ fontFamily: MONO, fontSize: 24, color: C.lead, width: 150 }}>{tag}</span>
                  <span style={{ fontFamily: DISPLAY, fontSize: 38, fontWeight: 700, letterSpacing: "-0.02em" }}>{txt}</span>
                </div>
              );
            })}
            <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
              <Tag text="source: Nvidia 8-K" />
            </div>
          </div>
        </Card>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1480 }), textAlign: "center", transform: `scale(${you})`, opacity: clamp(you * 3) }}>
        <Pill size={42} display dot={C.peachLn} text="your backup: ?" style={{ padding: "22px 44px" }} />
      </div>
    </div>
  );
};

/* ================================================================ 5 · the test (you: out for 7 days → still running?) */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const Test: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.ifOut - 0.46 || t > A.your + 0.05) return null;
  const rise = 1 - eOut(ramp(t, A.ifOut - 0.44, A.ifOut - 0.06));
  const out = eIn(ramp(t, A.your - 0.4, A.your - 0.05)); // whip-pan left into the stack
  const does = eOut(ramp(t, A.does - 0.04, A.does + 0.24));
  const q = pop(t, A.run - 0.02, 0.34);
  return (
    <div style={{ ...fill, transform: `translate(${-1300 * out}px, ${1400 * rise}px) rotate(${-3 * out}deg)` }}>
      <div style={{ ...abs({ left: 50, top: 640 }), transform: `rotate(${1 + Math.sin(t * 0.9) * 0.4}deg) scale(1.02)`, transformOrigin: "50% 0" }}>
        <Card w={980}>
          <Bar title="your project" />
          <div style={{ padding: "40px 50px 46px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Av t="you" size={110} bg="#E2DFDA" />
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: 64, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>you: out</div>
                <div style={{ fontFamily: MONO, fontSize: 28, color: C.sub, marginTop: 8 }}>7 days, no laptop</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, margin: "36px 0" }}>
              {DAYS.map((d, i) => {
                const on = pop(t, A.ifOut + 0.04 + i * 0.1, 0.18);
                return (
                  <div key={d} style={{ flex: 1, padding: "22px 0", borderRadius: 20, background: on > 0.5 ? C.peach : "#F6F4F0", textAlign: "center", fontFamily: MONO, fontSize: 26, color: on > 0.5 ? C.ink : C.sub, transform: `scale(${lerp(1, 1.08, Math.sin(clamp(on) * Math.PI))})` }}>
                    {d}
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 20, padding: 30, borderRadius: 24, background: C.peachLt, border: "3px solid #F2C9B4", opacity: does, transform: `translateY(${(1 - does) * 24}px)` }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 96, fontWeight: 800, color: C.peachInk, lineHeight: 1, transform: `scale(${q})` }}>?</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 64, fontWeight: 800, letterSpacing: "-0.035em" }}>still running</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 6 · the model (your app → the model, one key person) */
const Model: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.your - 0.44 || t > A.so + 0.05) return null;
  const inn = 1 - eOut(ramp(t, A.your - 0.42, A.your - 0.05));
  const push = eIn(ramp(t, A.so - 0.4, A.so + 0.02)); // pushes into the model as the lights go out
  const arrow = eOut(ramp(t, A.your + 0.4, A.second - 0.1));
  const boxIn = eOut(ramp(t, A.second - 0.04, A.second + 0.26));
  const slam = ramp(t, A.model - 0.06, A.model + 0.18);
  const sub = eOut(ramp(t, A.model + 0.2, A.model + 0.45));
  const t1 = pop(t, A.price - 0.02, 0.3);
  const t2 = pop(t, A.goesDown - 0.02, 0.3);
  const down = ramp(t, A.appDown - 0.04, A.appDown + 0.12);
  return (
    <div style={{ ...fill, transform: `translateX(${1300 * inn}px) scale(${lerp(1, 1.7, push)})`, transformOrigin: "50% 62%", opacity: 1 - ramp(push, 0.7, 1) }}>
      <div style={{ ...abs({ left: 90, top: 660, width: 900 }), opacity: lerp(1, 0.55, down), transform: `translateY(${down * 6}px)` }}>
        <Card w={900}>
          <div style={{ padding: "38px 46px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 58, fontWeight: 800, letterSpacing: "-0.03em" }}>your app</span>
            <span style={{ opacity: down, transform: `scale(${eBack(down)})` }}>
              <Tag text="offline" kind="dark" />
            </span>
          </div>
        </Card>
      </div>
      <svg style={{ ...abs({ left: 0, top: 0 }), opacity: arrow }} width={1080} height={1920}>
        <path d="M540 810 V900 M522 884 L540 904 L558 884" stroke={C.peachLn} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ ...abs({ left: 90, top: 930, width: 900, height: 360 }), borderRadius: 26, background: C.peach, border: `3px solid ${C.peachLn}`, boxShadow: "0 30px 60px -24px rgba(151,83,60,.55)", opacity: boxIn, transform: `scale(${lerp(0.9, 1, boxIn) * lerp(1, 1.04, slam)}) rotate(${-1.2 + Math.sin(t * 0.9) * 0.4}deg)` }}>
        <Ticks s={22} off={-13} k={eBack(boxIn)} />
        <div style={{ ...fill, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
          <span style={{ fontFamily: MONO, fontSize: 44, color: C.peachD, opacity: 1 - slam, position: "absolute" }}>key person #2</span>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, letterSpacing: "-0.055em", lineHeight: 1, opacity: clamp(slam * 3), transform: `scale(${lerp(1.7, 1, eOut(slam))})` }}>the model</span>
          <span style={{ fontFamily: MONO, fontSize: 30, color: C.peachD, opacity: sub }}>one model · one key person</span>
        </div>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1340 }), display: "flex", gap: 16, justifyContent: "center" }}>
        <span style={{ transform: `scale(${t1})`, opacity: clamp(t1 * 3) }}>
          <Tag text="price changes" />
        </span>
        <span style={{ transform: `scale(${t2})`, opacity: clamp(t2 * 3) }}>
          <Tag text="goes down" />
        </span>
      </div>
    </div>
  );
};

/* ================================================================ 7 · the fix — the ONE full-dark beat (three steps) */
const STEPS: [string, string, string, number][] = [
  ["1", "One function", "for every model call", A.call],
  ["2", "A backup model", "takes over when it fails", A.add],
  ["3", "Ten test prompts", "prove the backup works", A.and],
];
const EYE = "NAME YOUR BACKUP";
const Fix: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.so - 0.22 || t > A.cta - 0.1) return null;
  const on = ramp(t, A.so - 0.2, A.so + 0.04);
  const eye = EYE.slice(0, Math.floor(ramp(t, A.so, A.so + 0.5) * EYE.length));
  const dolly = lerp(1, 1.05, ramp(t, A.so, A.cta));
  const done = pop(t, A.works + 0.1, 0.26);
  return (
    <div style={{ ...fill, opacity: on }}>
      <DarkBg t={t} />
      <div style={{ ...fill, transform: `scale(${dolly})` }}>
        <div style={{ ...abs({ left: 0, right: 0, top: 640 }), textAlign: "center", fontFamily: MONO, fontSize: 30, letterSpacing: "0.32em", color: "#9A948B" }}>{eye}</div>
        {STEPS.map(([n, title, sub, at], i) => {
          const p = eOut(ramp(t, at - 0.08, at + 0.3));
          const next = i + 1 < STEPS.length ? STEPS[i + 1][3] : 1e9;
          const active = t >= at && t < next ? 1 : 0;
          return (
            <div key={n} style={{ ...abs({ left: 60, right: 60, top: 720 + i * 270 + (1 - p) * 160, height: 236 }), borderRadius: 30, background: active ? "rgba(255,255,255,.11)" : "rgba(255,255,255,.07)", border: `2px solid ${active ? C.peachLn : "rgba(255,255,255,.13)"}`, display: "flex", alignItems: "center", gap: 36, padding: "0 44px", opacity: clamp(p * 2.2) * (active ? 1 : 0.8) }}>
              <span style={{ flex: "none", width: 120, height: 120, borderRadius: 26, background: C.peach, display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 84, color: C.dark }}>{n}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 58, fontWeight: 800, letterSpacing: "-0.035em", color: C.cream, lineHeight: 1.05 }}>{title}</div>
                <div style={{ fontFamily: DISPLAY, fontSize: 32, fontWeight: 600, color: "#A39D94", marginTop: 10 }}>{sub}</div>
              </div>
              {i === 2 ? (
                <span style={{ transform: `scale(${done})`, opacity: clamp(done * 3) }}>
                  <Tag text="✓" kind="green" size={44} />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** [t, scale, dx, dy] — a slow camera that never settles, a new key per beat. */
const CAM: CamKey[] = [
  [0, 1.07, 0, 12],
  [A.then, 1.0, 0, 0],
  [A.one, 1.05, -10, 8],
  [A.nvidia2, 1.0, 0, 0],
  [A.ifOut, 1.06, 0, -8],
  [A.your, 1.0, 0, 0],
  [A.so, 1.05, 0, 10],
  [A.cta, 1.0, 0, 0],
  [A.end, 1.04, 0, -10],
];

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta, text: "● recreated demo · not affiliated with Nvidia" }} />
          <Headline t={t} words={WORDS} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Drop t={t} />
      <Ret t={t} />
      <Risk t={t} />
      <Backup t={t} />
      <Test t={t} />
      <Model t={t} />
      <Fix t={t} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <KeywordCta t={t} keyword={KEYWORD} a={A.cta - 0.5} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" | "kraft" | "cat" | "ttb" };

export const NvidiaCeoReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "none" ? undefined : music === "bed" ? BED : BEDS[music]} cues={cues()} />
  </AbsoluteFill>
);
