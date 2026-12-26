import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, PGRAD, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, mix, pop, ramp } from "../../theme/lib";
import { Bar, Card, ClaudeMark, Pill, Play, Tag, Ticks } from "../../theme/ui";
import { A, B, BED, CHROME, HB, KEY, MARKS, NAMES, NAME_AT, VOICE, WORDS, WORDS_D, cues, darkW, salmonW } from "./script";

/**
 * TWELVE VIDEO EFFECTS CLAUDE CAN CREATE — 9:16, 23.8 s.
 *
 * Look: the house theme. Motion: 12 equal beats (1.29–1.36 s), one 0.30 s move per beat alternating horizontal whips and
 * vertical scrolls, a camera that never settles, and 16-sample motion blur. One full-salmon beat (04) and one dark beat
 * (the payoff), the reference's checklist rebuilt as a 12-cell filmstrip that fills as the reel plays, and the list
 * itself as the CTA payoff.
 */

/* ================================================================ beat plumbing */
type Move = "whipL" | "whipR" | "rise" | "drop";
const OUT = 1500;
const off = (m: Move, p: number, q: number): [number, number] => {
  const enter = 1 - p;
  switch (m) {
    case "whipL":
      return [enter * OUT - q * OUT, 0];
    case "whipR":
      return [-enter * OUT + q * OUT, 0];
    case "rise":
      return [0, enter * OUT - q * OUT];
    case "drop":
      return [0, -enter * OUT + q * OUT];
  }
};
const MOVES: Move[] = ["rise", "whipL", "rise", "whipR", "whipL", "rise", "whipR", "whipL", "rise", "drop", "whipR", "rise"];

/** Every beat scene: same window padding, same 0.30 s in and out, same move grammar. */
const Beat: React.FC<{ t: number; i: number; children: React.ReactNode }> = ({ t, i, children }) => {
  const e = B[i];
  const x = B[i + 1];
  if (t < e - 0.36 || t > x + 0.06) return null;
  const p = eOut(ramp(t, e - 0.3, e + 0.02));
  const q = eIn(ramp(t, x - 0.3, x - 0.02));
  const [dx, dy] = off(MOVES[i], p, q);
  return <div style={{ ...fill, transform: `translate(${dx}px, ${dy}px)` }}>{children}</div>;
};

/** The white demo card that most beats use. */
const CardBox: React.FC<{ title: React.ReactNode; rot?: number; h?: number; children: React.ReactNode }> = ({ title, rot = -1.2, h = 830, children }) => (
  <div style={{ ...abs({ left: 70, top: 660 }), transform: `rotate(${rot}deg)` }}>
    <Card w={940} h={h}>
      <Bar title={title} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 84, bottom: 0 }}>{children}</div>
    </Card>
  </div>
);

/** The trio of mono chips under each card. */
const Chips: React.FC<{ t: number; at: number; items: [string, "green" | "grey" | "salmon"][] }> = ({ t, at, items }) => (
  <div style={{ ...abs({ left: 70, top: 1520 }), display: "flex", gap: 14 }}>
    {items.map(([txt, kind], k) => (
      <span key={txt} style={{ display: "inline-block", transform: `scale(${pop(t, at + 0.04 + k * 0.05)})`, transformOrigin: "0 50%" }}>
        <Tag text={txt} kind={kind} />
      </span>
    ))}
  </div>
);

/* ================================================================ 0 · hook */
const HOOK_CARDS = [
  { t: -0.26, label: "orbit" },
  { t: 0.02, label: "phone mock-up" },
  { t: 0.18, label: "chart grow" },
];
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const x = B[0];
  if (t > x + 0.06) return null;
  const q = eIn(ramp(t, x - 0.3, x - 0.02));
  const [dx, dy] = off("rise", 1, q);
  const caption = ramp(t, 0.46, 0.7);
  const pill = pop(t, 0.78, 0.3);
  const inner: React.ReactNode[] = [
    <div key="a" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
      <svg width={300} height={300} viewBox="0 0 300 300" style={{ position: "absolute" }}>
        <ellipse cx="150" cy="150" rx="118" ry="82" fill="none" stroke={C.peachLn} strokeWidth={3} strokeDasharray="5 9" transform="rotate(-18 150 150)" />
      </svg>
      <div style={{ width: 96, height: 96, borderRadius: 24, background: "linear-gradient(160deg,#F4A884,#E0875F)", display: "grid", placeItems: "center", boxShadow: "0 18px 30px -14px rgba(151,83,60,.6)" }}>
        <Play size={40} />
      </div>
      <div style={{ position: "absolute", right: 18, top: 86, width: 50, height: 50, borderRadius: 14, background: "#fff", border: `2px solid ${C.cardLine}`, display: "grid", placeItems: "center" }}>
        <ClaudeMark size={24} />
      </div>
    </div>,
    <div key="b" style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
      <div style={{ width: 168, height: 356, borderRadius: 36, border: `7px solid ${C.ink}`, background: "linear-gradient(165deg,#F6C6AB,#E0875F)", position: "relative", overflow: "hidden", boxShadow: "0 20px 40px -16px rgba(120,60,30,.45)" }}>
        <div style={{ position: "absolute", left: 54, top: 8, width: 50, height: 12, borderRadius: 6, background: C.ink }} />
        <div style={{ position: "absolute", left: 20, top: 138, width: 68, height: 68, borderRadius: 34, background: "rgba(255,255,255,.9)", display: "grid", placeItems: "center" }}>
          <Play size={28} color={C.ink} />
        </div>
        <div style={{ position: "absolute", left: 16, right: 16, bottom: 46, height: 9, borderRadius: 5, background: "rgba(255,255,255,.85)" }} />
        <div style={{ position: "absolute", left: 16, right: 62, bottom: 28, height: 9, borderRadius: 5, background: "rgba(255,255,255,.5)" }} />
      </div>
    </div>,
    <div key="c" style={{ position: "absolute", inset: 0, padding: "58px 30px 52px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        {[46, 82, 60, 108, 146].map((h, k) => (
          <div key={k} style={{ flex: 1, height: h * eOut(ramp(t, 0.12 + k * 0.03, 0.42 + k * 0.03)), borderRadius: 7, background: k === 4 ? PGRAD : "#EAE7E2" }} />
        ))}
      </div>
      <div style={{ height: 3, background: "#EFECE7" }} />
      <div style={{ fontFamily: MONO, fontSize: 18, color: C.sub }}>1.2M · 14 days</div>
    </div>,
  ];
  return (
    <div style={{ ...fill, transform: `translate(${dx}px, ${dy}px)` }}>
      {HOOK_CARDS.map((c, k) => {
        const ap = eOut(ramp(t, c.t, c.t + 0.34));
        return (
          <div
            key={c.label}
            style={{
              ...abs({ left: 52 + 342 * k, top: 736 }),
              width: 300,
              height: 452,
              transform: `rotate(${[-7, 0, 7][k]}deg) translateY(${(1 - ap) * 120}px) scale(${0.88 + 0.12 * ap})`,
              opacity: clamp(ap * 2),
            }}
          >
            <Card w={300} h={452}>
              {inner[k]}
              <div style={{ ...abs({ left: 0, right: 0, bottom: 16 }), textAlign: "center", fontFamily: MONO, fontSize: 20, color: C.lead }}>{c.label}</div>
            </Card>
          </div>
        );
      })}
      <div style={{ ...abs({ left: 0, right: 0, top: 1290 }), textAlign: "center", fontFamily: MONO, fontSize: 26, letterSpacing: "0.1em", color: C.sub, opacity: clamp(caption * 3) }}>
        12 effects · one prompt each · no timeline
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1370 }), textAlign: "center", transform: `scale(${pill})`, opacity: clamp(pill * 3) }}>
        <Pill text="All drawn in code" dot={C.peach} size={28} display />
      </div>
    </div>
  );
};

/* ================================================================ 01 · orbit */
const ORB = [
  { s: 104, bg: "#fff", fg: C.ink, el: <ClaudeMark size={48} /> },
  { s: 96, bg: C.ink, fg: "#fff", el: <Play size={36} /> },
  { s: 84, bg: C.peach, fg: "#3A1F12", el: <span style={{ fontFamily: MONO, fontSize: 25, fontWeight: 600 }}>4:5</span> },
];
const OrbitScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[0] - 0.2;
  const draw = eOut(ramp(t, e + 0.02, e + 0.42));
  const tile = pop(t, e + 0.12, 0.36);
  const th = 0.45 + (t - e) * 1.7;
  return (
    <>
      <CardBox title="camera.tsx · orbit">
        <svg width={940} height={746} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={470} cy={340} rx={330} ry={152} fill="none" stroke={C.peachLn} strokeWidth={3} strokeDasharray={1520} strokeDashoffset={1520 * (1 - draw)} opacity={0.55} transform="rotate(-14 470 340)" />
          <ellipse cx={470} cy={340} rx={212} ry={98} fill="none" stroke={C.peachLn} strokeWidth={2.5} strokeDasharray={1000} strokeDashoffset={1000 * (1 - draw)} opacity={0.32} transform="rotate(-14 470 340)" />
        </svg>
        <div style={{ ...abs({ left: 470 - 112, top: 340 - 112, width: 224, height: 224 }), borderRadius: 44, background: "linear-gradient(160deg,#F6C6AB,#E48F69)", boxShadow: "0 30px 60px -22px rgba(151,83,60,.55)", display: "grid", placeItems: "center", transform: `scale(${tile})`, zIndex: 30 }}>
          <Play size={88} />
        </div>
        <div style={{ ...abs({ left: 140, top: 188, width: 660, height: 304 }), transform: "rotate(-14deg)" }}>
          {ORB.map((o, k) => {
            const a = th + (k * Math.PI * 2) / 3;
            const front = Math.sin(a) > 0;
            return (
              <div
                key={k}
                style={{
                  ...abs({ left: 330 + 330 * Math.cos(a) - o.s / 2, top: 152 + 152 * Math.sin(a) - o.s / 2, width: o.s, height: o.s }),
                  borderRadius: 26,
                  background: o.bg,
                  color: o.fg,
                  display: "grid",
                  placeItems: "center",
                  border: o.bg === "#fff" ? `2px solid ${C.cardLine}` : "none",
                  boxShadow: "0 16px 30px -14px rgba(70,58,46,.4)",
                  transform: `rotate(14deg) scale(${front ? 1 : 0.82})`,
                  zIndex: front ? 40 + k : 10 + k,
                }}
              >
                {o.el}
              </div>
            );
          })}
        </div>
        <div style={{ ...abs({ left: 0, right: 0, bottom: 28 }), textAlign: "center", fontFamily: MONO, fontSize: 25, color: C.sub }}>
          radius 330 · one orbit per beat
        </div>
      </CardBox>
      <Chips t={t} at={e + 0.3} items={[["rendered ✓", "green"], ["no camera", "grey"], ["pure CSS transform", "grey"]]} />
    </>
  );
};

/* ================================================================ 02 · digital zoom */
const PORTAL = 236;
const FZ = 940 / PORTAL;
const DigiScene: React.FC<{ d: number }> = ({ d }) => (
  <div style={{ position: "absolute", inset: 0, background: "#FBF8F4" }}>
    <div style={{ ...abs({ left: 46, top: 40 }), fontFamily: MONO, fontSize: 24, color: C.sub, letterSpacing: "0.1em" }}>SCENE 01 · ZOOM</div>
    <div style={{ ...abs({ left: 470 - 260, top: 373 - 260, width: 520, height: 520 }), borderRadius: 44, background: "linear-gradient(160deg,#F6C6AB,#E48F69)", boxShadow: "0 30px 60px -26px rgba(151,83,60,.5)" }} />
    <div style={{ ...abs({ left: 470 - 105, top: 373 - 105, width: 210, height: 210 }), borderRadius: "50%", background: "rgba(255,255,255,.92)" }} />
    <div style={{ ...abs({ left: 0, right: 0, bottom: 34 }), textAlign: "center", fontFamily: MONO, fontSize: 24, color: C.sub }}>frame 001 · 1080 × 1920</div>
    <div style={{ ...abs({ left: 470 - PORTAL / 2, top: 373 - PORTAL / 2, width: PORTAL, height: PORTAL }), borderRadius: "50%", overflow: "hidden", border: "8px solid #F4A884", boxShadow: "0 0 0 3px #E0875F" }}>
      {d < 3 ? (
        <div style={{ ...abs({ left: PORTAL / 2 - 470 * (PORTAL / 940), top: PORTAL / 2 - 373 * (PORTAL / 940), width: 940, height: 746 }), transform: `scale(${PORTAL / 940})`, transformOrigin: "0 0" }}>
          <DigiScene d={d + 1} />
        </div>
      ) : null}
    </div>
  </div>
);
const ZoomScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[1] - 0.2;
  const p = eInOut(ramp(t, e + 0.04, B[2] - 0.04));
  const k = Math.pow(FZ, p);
  return (
    <>
      <CardBox title="zoom.tsx · exponential" rot={1.1}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <div style={{ ...abs({ left: 0, top: 0, width: 940, height: 746 }), transform: `scale(${k})`, transformOrigin: "470px 373px" }}>
            <DigiScene d={0} />
          </div>
          <div style={{ ...abs({ left: 0, right: 0, bottom: 24 }), textAlign: "center", fontFamily: MONO, fontSize: 25, color: C.sub }}>
            1.0× → {k.toFixed(1)}× · every frame is the same frame
          </div>
        </div>
      </CardBox>
      <Chips t={t} at={e + 0.25} items={[["rendered ✓", "green"], ["exponential", "grey"]]} />
    </>
  );
};

/* ================================================================ 03 · phone mock-up */
const PhoneScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[2] - 0.2;
  const up = eOut(ramp(t, e + 0.02, e + 0.4));
  const tilt = lerp(13, 3.5, up);
  const heart = pop(t, e + 0.42, 0.3);
  const pulse = 1 + Math.sin(t * 9) * 0.04 * (t > e + 0.5 ? 1 : 0);
  return (
    <>
      <CardBox title="frame.tsx · 1080 × 1920" rot={-0.8}>
        <div style={{ ...abs({ left: 0, top: 0, right: 0, bottom: 0 }), display: "grid", placeItems: "center" }}>
          <div style={{ ...abs({ left: 210, top: 90, width: 520, height: 620 }), borderRadius: 30, background: "#F3F0EC" }} />
          <div
            style={{
              width: 318,
              height: 640,
              borderRadius: 46,
              border: `9px solid ${C.ink}`,
              background: C.ink,
              transform: `translateY(${(1 - up) * 200}px) rotate(${tilt}deg)`,
              boxShadow: "0 40px 70px -26px rgba(0,0,0,.5)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", left: 96, top: 12, width: 104, height: 20, borderRadius: 10, background: "#000" }} />
            <div style={{ position: "absolute", inset: 8, top: 34, borderRadius: 34, overflow: "hidden", background: `linear-gradient(176deg,${C.paper},${C.paper2})` }}>
              <div style={{ position: "absolute", inset: -40, backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`, backgroundSize: "32px 32px" }} />
              <div style={{ ...abs({ left: 22, top: 26, width: 210, height: 320 }), borderRadius: 18, background: "linear-gradient(160deg,#F6C6AB,#E48F69)", boxShadow: "0 16px 30px -16px rgba(151,83,60,.5)" }}>
                <div style={{ ...abs({ left: 70, top: 118, width: 70, height: 70, borderRadius: 35 }), background: "rgba(255,255,255,.92)", display: "grid", placeItems: "center" }}>
                  <Play size={30} color={C.ink} />
                </div>
              </div>
              <div style={{ ...abs({ left: 22, top: 366, right: 60 }), height: 12, borderRadius: 6, background: C.ink, opacity: 0.75 }} />
              <div style={{ ...abs({ left: 22, top: 392, right: 110 }), height: 12, borderRadius: 6, background: C.ink, opacity: 0.3 }} />
              <div style={{ ...abs({ right: 14, bottom: 44 }), display: "flex", flexDirection: "column", gap: 20, alignItems: "center" }}>
                <span style={{ transform: `scale(${heart * pulse})`, color: C.peachD }}>
                  <svg width={34} height={34} viewBox="0 0 24 24" fill={heart > 0.4 ? C.peach : "none"} stroke={C.ink} strokeWidth={2}>
                    <path d="M12 20s-7-4.6-7-9.4A4 4 0 0 1 12 8a4 4 0 0 1 7 2.6C19 15.4 12 20 12 20z" />
                  </svg>
                </span>
                <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={2}>
                  <path d="M4 5h16v11H9l-5 4z" />
                </svg>
                <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={2}>
                  <path d="M4 12l16-8-6 16-3-6z" />
                </svg>
              </div>
              <div style={{ ...abs({ left: 22, bottom: 16 }), fontFamily: MONO, fontSize: 17, color: C.sub }}>@haneefbuilds.ai</div>
            </div>
          </div>
          <div style={{ ...abs({ left: 40, top: 96 }), fontFamily: MONO, fontSize: 24, color: C.sub }}>reel.mp4</div>
          <div style={{ ...abs({ right: 40, top: 96 }), fontFamily: MONO, fontSize: 24, color: C.peachD }}>9:16 · 1080×1920</div>
        </div>
      </CardBox>
      <Chips t={t} at={e + 0.3} items={[["rendered ✓", "green"], ["no screen recording", "grey"]]} />
    </>
  );
};

/* ================================================================ 04 · headline wall (full salmon) */
const WallScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[3] - 0.2;
  const drift = (t - e) * 26;
  const rows = Array.from({ length: 9 }, (_, r) => r);
  return (
    <div style={{ ...fill }}>
      <div style={{ ...fill, background: SALMON_BG }} />
      <div style={{ ...fill, ...SALMON_GRID, opacity: 0.9 }} />
      <div style={{ ...abs({ left: -60, right: -60, top: 596, bottom: 290 }), overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: -80 - drift, transform: "rotate(-4deg)" }}>
          {rows.map((r) => (
            <div key={r} style={{ display: "flex", gap: 52, justifyContent: "center", whiteSpace: "nowrap", height: 172, alignItems: "center" }}>
              {[0, 1, 2].map((c) => {
                const on = r === 2 && c === 1;
                return (
                  <span key={c} style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, letterSpacing: "-0.05em", lineHeight: 1, color: on ? C.ink : "rgba(120,50,20,.40)", outline: on ? `6px solid ${C.ink}` : "none", outlineOffset: on ? 8 : 0, padding: on ? "0 8px" : 0 }}>
                    MOTION
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 05 · zoom-through cut */
const CutScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[4] - 0.2;
  const p = eInOut(ramp(t, e + 0.42, e + 1.15));
  const d = lerp(0, 1500, p);
  const lab = ramp(t, e + 0.05, e + 0.25);
  return (
    <>
      <CardBox title="transition.tsx · cut" rot={-1}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          {/* scene A */}
          <div style={{ ...fill, background: C.ink }}>
            <div style={{ ...abs({ left: 34, top: 40 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 250, letterSpacing: "-0.06em", color: C.cream, lineHeight: 0.9 }}>CUT</div>
            <div style={{ ...abs({ right: 34, bottom: 40 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 250, letterSpacing: "-0.06em", color: C.peach, lineHeight: 0.9 }}>CUT</div>
            <div style={{ ...abs({ left: 0, right: 0, top: "46%" }), textAlign: "center", fontFamily: MONO, fontSize: 24, letterSpacing: "0.2em", color: "rgba(245,239,234,.5)", opacity: lab }}>MATCH CUT · 0.4 S</div>
          </div>
          {/* scene B, revealed by the growing circle */}
          <div style={{ ...abs({ left: 470 - d / 2, top: 373 - d / 2, width: d, height: d, borderRadius: "50%", overflow: "hidden" }), boxShadow: `0 0 0 ${p > 0.02 ? 6 : 0}px ${C.peachLn}` }}>
            <div style={{ ...abs({ left: d / 2 - 470, top: d / 2 - 373, width: 940, height: 746 }), background: `linear-gradient(176deg,${C.paper},${C.paper2})` }}>
              <div style={{ ...abs({ left: 0, top: 0, right: 0, bottom: 0 }), backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`, backgroundSize: "48px 48px" }} />
              <div style={{ ...abs({ left: 470 - 140, top: 373 - 140, width: 280, height: 280 }), borderRadius: 40, background: "linear-gradient(160deg,#F6C6AB,#E48F69)", display: "grid", placeItems: "center", boxShadow: "0 30px 60px -22px rgba(151,83,60,.55)" }}>
                <Play size={96} />
              </div>
              <div style={{ ...abs({ left: 0, right: 0, top: 690 }), textAlign: "center", fontFamily: MONO, fontSize: 26, color: C.sub }}>shot 06 · the next beat</div>
            </div>
          </div>
        </div>
      </CardBox>
      <Chips t={t} at={e + 0.3} items={[["rendered ✓", "green"], ["iris · 0.4 s", "grey"]]} />
    </>
  );
};

/* ================================================================ 06 · chart grow */
const ChartScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[5] - 0.2;
  const grow = (k: number) => eOut(ramp(t, e + 0.08 + k * 0.045, e + 0.42 + k * 0.045));
  const n = 1200 * eOut(ramp(t, e + 0.1, e + 0.55));
  const top = pop(t, e + 0.5, 0.3);
  return (
    <>
      <CardBox title={<>chart.tsx · <b style={{ color: C.peachInk }}>views</b></>} rot={1.1} h={800}>
        <div style={{ padding: "30px 46px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 18 }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 142, fontWeight: 800, letterSpacing: "-0.055em", lineHeight: 0.9 }}>
              {(n / 1000).toFixed(1)}M
            </span>
            <span style={{ fontFamily: DISPLAY, fontSize: 32, color: C.sub, fontWeight: 600, paddingBottom: 16 }}>views</span>
            <span style={{ marginLeft: "auto", paddingBottom: 18, transform: `scale(${top})` }}>
              <Tag text="↑ 240%" kind="green" size={24} />
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20, height: 300, marginTop: 34 }}>
            {[86, 132, 118, 196, 158, 242, 300].map((h, k) => (
              <div key={k} style={{ flex: 1, height: h * grow(k), borderRadius: 10, background: k === 6 ? PGRAD : "#EDEAE5", boxShadow: k === 6 ? "0 14px 26px -12px rgba(151,83,60,.6)" : "none" }} />
            ))}
          </div>
          <div style={{ height: 3, background: "#EFECE7", marginTop: 2 }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontFamily: MONO, fontSize: 22, color: C.lead }}>
            {["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </div>
      </CardBox>
      <Chips t={t} at={e + 0.26} items={[["rendered ✓", "green"], ["example data", "grey"]]} />
    </>
  );
};

/* ================================================================ 07 · pull-back reveal */
const PullScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[6] - 0.2;
  const p = eOut(ramp(t, e + 0.12, B[7] - 0.16));
  const sc = lerp(1.5, 1, p);
  const bar = lerp(250, 0, p);
  const ratio = p > 0.6 ? "9:16" : "4:5";
  return (
    <>
      <CardBox title="camera.tsx · pull back" rot={-1.2}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <div style={{ ...abs({ left: 0, top: 0, width: 940, height: 746 }), transform: `scale(${sc})`, transformOrigin: "470px 373px", background: "#FBF8F4" }}>
            <div style={{ ...abs({ inset: 0 }), backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`, backgroundSize: "56px 56px" }} />
            <div style={{ ...abs({ left: 40, top: 34 }), fontFamily: MONO, fontSize: 23, color: C.sub, letterSpacing: "0.1em" }}>SHOT 07 · FULL FRAME</div>
            <div style={{ ...abs({ left: 470 - 130, top: 130 }), width: 260, height: 260, borderRadius: 40, background: "linear-gradient(160deg,#F6C6AB,#E48F69)", boxShadow: "0 34px 60px -24px rgba(151,83,60,.55)", display: "grid", placeItems: "center" }}>
              <Play size={92} />
            </div>
            <div style={{ ...abs({ left: 470 - 250, top: 448, width: 500 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 54, letterSpacing: "-0.04em", lineHeight: 1.05, textAlign: "center", color: C.ink }}>
              the whole frame,
              <br />
              edge to edge
            </div>
            <div style={{ ...abs({ left: 470 - 190, top: 610, width: 380, height: 14, borderRadius: 7, background: "#EDEAE5" }) }} />
            <div style={{ ...abs({ left: 470 - 120, top: 640, width: 240, height: 14, borderRadius: 7, background: "#EDEAE5" }) }} />
            <div style={{ ...abs({ left: 0, right: 0, top: 690 }), textAlign: "center", fontFamily: MONO, fontSize: 24, color: C.sub }}>9:16 · 1080 × 1920 · no letterbox</div>
          </div>
          <div style={{ ...abs({ left: 0, right: 0, top: 0, height: bar }), background: C.ink }} />
          <div style={{ ...abs({ left: 0, right: 0, bottom: 0, height: bar }), background: C.ink }} />
          <div style={{ ...abs({ right: 30, top: 30 }), transform: `scale(${pop(t, e + 0.2)})`, transformOrigin: "100% 0" }}>
            <span style={{ display: "inline-flex", background: C.ink, color: "#fff", borderRadius: 12, padding: "8px 18px", fontFamily: MONO, fontSize: 26 }}>{ratio}</span>
          </div>
        </div>
      </CardBox>
      <Chips t={t} at={e + 0.3} items={[["rendered ✓", "green"], ["1.5× → 1.0×", "grey"]]} />
    </>
  );
};

/* ================================================================ 08 · paper cut */
const PaperLayer: React.FC<{ x: number; y: number; r: number; bg: string; sh: string; p: number; d: number }> = ({ x, y, r, bg, sh, p, d }) => {
  const ap = eOut(ramp(p, d - 0.2, d + 0.14));
  return <div style={{ ...abs({ left: x - 130 * (1 - ap), top: y }), width: 600, height: 560, borderRadius: 20, background: bg, transform: `rotate(${r}deg)`, boxShadow: sh, opacity: clamp(ap * 2) }} />;
};
const PaperScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[7] - 0.2;
  const p = Math.max(0, (t - e) / (B[8] - e));
  const star = eBack(ramp(t, e + 0.2, e + 0.5));
  return (
    <>
      <div style={{ ...abs({ left: 70, top: 660 }), width: 940, height: 830, borderRadius: 30, background: "#D6D2CB", overflow: "hidden", boxShadow: "0 34px 70px -24px rgba(70,58,46,.30), inset 0 2px 0 rgba(255,255,255,.7)", transform: "rotate(-0.8deg)" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(20,20,22,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(20,20,22,.055) 1px,transparent 1px)`, backgroundSize: "64px 64px" }} />
        <PaperLayer x={196} y={116} r={-5} bg="#BEB9B1" sh="0 22px 34px -16px rgba(70,58,46,.45)" p={p} d={0} />
        <PaperLayer x={172} y={146} r={-2} bg="#F1EEE9" sh="0 26px 38px -18px rgba(70,58,46,.42)" p={p} d={0.08} />
        <div style={{ position: "absolute", left: 150 - 130 * (1 - eOut(ramp(p, 0.16, 0.5))), top: 176, width: 600, height: 560, borderRadius: 20, transform: "rotate(1.6deg)", boxShadow: "0 34px 54px -20px rgba(151,83,60,.55)", overflow: "hidden", opacity: clamp(ramp(p, 0.16, 0.4) * 2) }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,#F6C6AB,#E48F69)" }} />
          <svg width={600} height={560} viewBox="0 0 600 560" style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M0 0h600v96l-46 22-44-26-52 30-48-22-56 28-42-30-54 26-46-24-52 28-42-24-50 26-46-22z" fill="#F1EEE9" />
            <path d="M300 214l34 74 80 8-60 52 17 79-71-41-71 41 17-79-60-52 80-8z" fill="#F8DDCB" transform={`translate(300 260) scale(${star}) translate(-300 -260)`} />
          </svg>
          <div style={{ ...abs({ left: 0, right: 0, bottom: 34 }), textAlign: "center", fontFamily: MONO, fontSize: 24, color: "#7A3A20" }}>cut paper · 6 px lift</div>
        </div>
        <div style={{ ...abs({ right: 56, top: 110 }), fontFamily: MONO, fontSize: 23, color: C.sub }}>layer 3 / 3</div>
      </div>
      <Chips t={t} at={e + 0.3} items={[["rendered ✓", "green"], ["3 paper layers", "grey"], ["parallax", "grey"]]} />
    </>
  );
};

/* ================================================================ 09 · doodle boil */
const DoodleScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[8] - 0.2;
  const step = Math.floor(t * 8); // 8 fps boil
  const wob = (i: number, amp = 4) => Math.sin(i * 2.6 + step * 1.41) * amp;
  const draw = eOut(ramp(t, e + 0.04, e + 0.44));
  const draw2 = eOut(ramp(t, e + 0.24, e + 0.62));
  // hand-drawn ellipse around the tile
  const ring = Array.from({ length: 52 }, (_, i) => {
    const a = (i / 52) * Math.PI * 2;
    return `${470 + (236 + wob(i)) * Math.cos(a)},${300 + (176 + wob(i + 7)) * Math.sin(a)}`;
  }).join(" ");
  // arrow: a curve up from bottom-left to the tile, then a head
  const arrow = Array.from({ length: 20 }, (_, i) => {
    const u = i / 19;
    return `${170 + 250 * u + wob(i, 5)},${690 - 300 * u + 40 * u * u + wob(i + 3, 5)}`;
  });
  const tip: [number, number] = [420, 392];
  const head = `M${tip[0] - 52},${tip[1] + 34} L${tip[0]},${tip[1]} L${tip[0] - 20},${tip[1] + 62}`;
  const spark = (x: number, y: number, k: number) =>
    `M${x},${y - 26 + wob(k)} L${x + 7},${y - 7} L${x + 26},${y + wob(k)} L${x + 7},${y + 7} L${x},${y + 26 + wob(k)} L${x - 7},${y + 7} L${x - 26},${y + wob(k)} L${x - 7},${y - 7} Z`;
  return (
    <>
      <CardBox title="doodle.tsx · 8 fps" rot={-1}>
        <div style={{ position: "absolute", inset: 0 }}>
          <div style={{ ...abs({ left: 330, top: 190, width: 280, height: 220 }), borderRadius: 24, background: "linear-gradient(160deg,#F6C6AB,#E48F69)", boxShadow: "0 26px 46px -20px rgba(151,83,60,.5)" }} />
          <svg width={940} height={746} style={{ position: "absolute", left: 0, top: 0 }}>
            <polygon points={ring} fill="none" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={1600} strokeDashoffset={1600 * (1 - draw)} strokeOpacity={0.9} />
            <polyline points={arrow.map((p) => p).join(" ")} fill="none" stroke={C.peachInk} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - draw2)} />
            <path d={head} fill="none" stroke={C.peachInk} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={140} strokeDashoffset={140 * (1 - clamp(draw2 * 1.5 - 0.5))} />
            {[[190, 200], [760, 250], [700, 560]].map(([x, y], k) => (
              <path key={k} d={spark(x, y, k + 1)} fill={C.peach} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" strokeDasharray={260} strokeDashoffset={260 * (1 - clamp(draw2 * 1.4 - 0.4 - k * 0.12))} />
            ))}
          </svg>
          <div style={{ ...abs({ left: 0, right: 0, bottom: 26 }), textAlign: "center", fontFamily: MONO, fontSize: 25, color: C.sub }}>redrawn every 4th frame · the boil</div>
        </div>
      </CardBox>
      <Chips t={t} at={e + 0.3} items={[["rendered ✓", "green"], ["8 fps boil", "grey"]]} />
    </>
  );
};

/* ================================================================ 10 · vertigo (full dark) */
const VertigoScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[9] - 0.2;
  const p = eInOut(ramp(t, e + 0.02, B[10] - 0.04));
  const rings = Array.from({ length: 7 }, (_, k) => k);
  return (
    <div style={{ ...fill, opacity: ramp(t, e - 0.3, e + 0.02) * (1 - ramp(t, B[10] - 0.3, B[10])) }}>
      <DarkBg t={t} />
      <div style={{ ...fill, transform: `scale(${lerp(1, 1.55, p)})`, transformOrigin: "540px 1080px" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {rings.map((k) => (
            <ellipse key={k} cx={540} cy={1080} rx={(130 + k * 105) * 1.5} ry={130 + k * 105} fill="none" stroke={`rgba(244,168,132,${0.5 - k * 0.058})`} strokeWidth={3 - k * 0.25} />
          ))}
        </svg>
      </div>
      <div style={{ ...abs({ left: 400, top: 940, width: 280, height: 280 }), borderRadius: 54, background: "linear-gradient(160deg,#F6C6AB,#E48F69)", boxShadow: "0 40px 90px -30px rgba(0,0,0,.75)", display: "grid", placeItems: "center", transform: `scale(${lerp(1, 0.82, p)})` }}>
        <Play size={104} />
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1300 }), textAlign: "center", fontFamily: MONO, fontSize: 27, letterSpacing: "0.22em", color: "#B3A79F" }}>35 MM · DOLLY OUT · ZOOM IN</div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1362 }), textAlign: "center", fontFamily: MONO, fontSize: 24, letterSpacing: "0.12em", color: "#7D6F68" }}>the background falls away</div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1466 }), textAlign: "center", transform: `scale(${pop(t, e + 0.4)})` }}>
        <span style={{ display: "inline-flex", background: "rgba(255,255,255,.07)", border: "2px solid rgba(255,255,255,.14)", borderRadius: 30, padding: "10px 24px", fontFamily: MONO, fontSize: 26, color: "#E9E2DC" }}>rendered ✓ in code</span>
      </div>
    </div>
  );
};

/* ================================================================ 11 · cover story */
const CoverScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[10] - 0.2;
  const p = eOut(ramp(t, e + 0.02, B[11] - 0.04));
  const sc = lerp(1, 1.07, p);
  return (
    <>
      <CardBox title="cover.tsx · issue 04" rot={-1.4}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#FBF8F4" }}>
          <div style={{ ...abs({ inset: 0 }), transform: `scale(${sc})`, transformOrigin: "50% 40%" }}>
            <div style={{ ...abs({ left: 46, top: 34, right: 46 }), display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 22, color: C.sub, letterSpacing: "0.14em" }}>
              <span>ISSUE 04</span>
              <span>MOTION</span>
              <span>FREE</span>
            </div>
            <div style={{ ...abs({ left: 46, right: 46, top: 74 }), height: 3, background: C.ink }} />
            <div style={{ ...abs({ left: 40, top: 92, right: 40 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 132, letterSpacing: "-0.06em", lineHeight: 0.92, textAlign: "center", color: C.ink }}>
              COVER
              <br />
              STORY
            </div>
            <div style={{ ...abs({ left: 250, top: 356, width: 440, height: 300 }), borderRadius: 18, background: "linear-gradient(160deg,#F6C6AB,#E48F69)", boxShadow: "0 30px 50px -22px rgba(151,83,60,.5)", overflow: "hidden" }}>
              <svg width={440} height={300} viewBox="0 0 440 300">
                <path d="M220 40l32 70 76 8-57 49 16 75-67-39-67 39 16-75-57-49 76-8z" fill="#F8DDCB" opacity={0.9} />
              </svg>
            </div>
            <div style={{ ...abs({ left: 46, right: 46, top: 672 }), display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 22, color: C.sub }}>
              <span>NO. 004 · 12 EFFECTS</span>
              <span>€0.00</span>
            </div>
          </div>
        </div>
      </CardBox>
      <Chips t={t} at={e + 0.3} items={[["rendered ✓", "green"], ["editorial grid", "grey"]]} />
    </>
  );
};

/* ================================================================ 12 · glass type */
/** The card's backdrop art, drawn twice: once sharp, once blurred inside the panel. */
const GlassArt: React.FC = () => (
  <>
    <div style={{ ...fill, background: "linear-gradient(165deg,#E4E0DA,#BFBAB2)" }} />
    <div style={{ ...abs({ left: -120, top: 120, width: 600, height: 600, borderRadius: "50%" }), background: "radial-gradient(closest-side,#F4A884,rgba(244,168,132,0))" }} />
    <div style={{ ...abs({ left: -60, bottom: -40, width: 420, height: 300, borderRadius: "50%" }), background: "radial-gradient(closest-side,rgba(255,255,255,.6),rgba(255,255,255,0))" }} />
    <div style={{ ...abs({ right: -70, top: 80, width: 340, height: 340, borderRadius: 70 }), background: "linear-gradient(150deg,#3B332E,#1A1A1E)", transform: "rotate(18deg)", opacity: 0.85 }} />
  </>
);
const GlassScene: React.FC<{ t: number }> = ({ t }) => {
  const e = B[11] - 0.2;
  const rise = eOut(ramp(t, e + 0.02, B[12] - 0.06));
  const word = pop(t, e + 0.1, 0.4);
  return (
    <>
      <CardBox title="glass.tsx · frosted" rot={1} h={830}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <GlassArt />
          {/* frosted panel: the same art, blurred, clipped to the panel — no backdrop-filter (it produced torn frames) */}
          <div style={{ ...abs({ inset: 46 }), borderRadius: 34, overflow: "hidden", border: "2px solid rgba(255,255,255,.60)", boxShadow: "inset 0 2px 0 rgba(255,255,255,.85), 0 26px 50px -22px rgba(70,58,46,.45)", transform: `translateY(${(1 - rise) * 90}px)` }}>
            <div style={{ ...abs({ left: -46, top: -46, width: 940, height: 746 }), filter: "blur(18px) saturate(1.15)" }}>
              <GlassArt />
            </div>
            <div style={{ ...fill, background: "rgba(255,255,255,.30)" }} />
            <div style={{ ...abs({ left: 0, right: 0, top: 0, height: 230 }), background: "linear-gradient(rgba(255,255,255,.50),rgba(255,255,255,0))" }} />
          </div>
          <div style={{ ...abs({ left: 46, right: 46, top: 300 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 214, letterSpacing: "-0.06em", lineHeight: 1, color: C.ink, transform: `scale(${word})` }}>GLASS</div>
          <div style={{ ...abs({ left: 46, right: 46, top: 500 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 214, letterSpacing: "-0.06em", lineHeight: 1, color: C.ink, transform: `scale(${word})` }}>TYPE</div>
          <div style={{ ...abs({ left: 0, right: 0, bottom: 8 }), textAlign: "center", fontFamily: MONO, fontSize: 23, color: C.ink, opacity: 0.6 }}>blur 18 px · 30% white · 2 px highlight</div>
        </div>
      </CardBox>
      <Chips t={t} at={e + 0.26} items={[["rendered ✓", "green"], ["CSS blur", "grey"]]} />
    </>
  );
};

/* ================================================================ payoff · "just code" (full dark) */
const CODE = [
  '<Shot effect="orbit" dur={1.3}>',
  '  <Product tile />',
  '  <Orbit radius={330} />',
  '</Shot>',
  '',
  '<Shot effect="chart" dur={1.2}>',
  '  <Bars grow={1.2e6} />',
  '</Shot>',
  '',
  'render(<Reel />, "reel.mp4")',
];
const Payoff: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.payoff - 0.34 || t > A.cta + 0.1) return null;
  const on = ramp(t, A.payoff - 0.3, A.payoff + 0.02) * (1 - ramp(t, A.cta - 0.32, A.cta - 0.16));
  const typed = Math.floor(ramp(t, A.payoff + 0.02, A.code + 0.1) * 190);
  const prog = eOut(ramp(t, A.code - 0.1, A.code + 0.5));
  const done = ramp(t, A.code + 0.4, A.code + 0.6);
  let used = 0;
  return (
    <div style={{ ...fill, opacity: on }}>
      <DarkBg t={t} />
      <div style={{ ...abs({ left: 80, top: 636, width: 920 }), background: "rgba(255,255,255,.04)", border: "2px solid rgba(255,255,255,.10)", borderRadius: 26, padding: "26px 36px 30px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          {["#EE9A92", "#EED38E", "#CFCBC4"].map((c) => (
            <span key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c, opacity: 0.7 }} />
          ))}
          <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: "rgba(245,239,234,.45)" }}>reel.tsx</span>
        </div>
        {CODE.map((line, k) => {
          const take = Math.max(0, Math.min(line.length, typed - used));
          used += line.length;
          return (
            <div key={k} style={{ fontFamily: MONO, fontSize: 28, lineHeight: 1.62, color: line.trimStart().startsWith("render") ? C.peach : "rgba(245,239,234,.86)", whiteSpace: "pre" }}>
              {line.slice(0, take)}
              {take > 0 && take < line.length ? <span style={{ color: C.peach }}>|</span> : null}
            </div>
          );
        })}
        <div style={{ marginTop: 22, height: 12, borderRadius: 6, background: "rgba(255,255,255,.10)", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${prog * 100}%`, background: PGRAD }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontFamily: MONO, fontSize: 22, color: "rgba(245,239,234,.5)" }}>
          <span>rendering {Math.round(prog * 100)}%</span>
          <span style={{ color: C.green, opacity: done }}>reel.mp4 ✓ 715 frames</span>
        </div>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1420 }), textAlign: "center", transform: `scale(${pop(t, A.code - 0.06)})` }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 26, color: "rgba(245,239,234,.7)" }}>
          <span style={{ width: 14, height: 14, background: C.peach }} />
          no timeline · no editing app · one file
        </span>
      </div>
    </div>
  );
};

/* ================================================================ CTA · Comment EFFECTS */
const Cta: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.cta - 0.36) return null;
  const rise = eOut(ramp(t, A.cta - 0.2, A.cta + 0.2));
  const slam = ramp(t, A.slam - 0.04, A.slam + 0.2);
  const vis = ramp(t, A.slam - 0.02, A.slam + 0.1); // exactly 0 until the slam
  const sent = ramp(t, A.send - 0.05, A.send + 0.22);
  const push = lerp(1, 1.035, ramp(t, A.slam, A.end));
  return (
    <div style={{ ...fill, transform: `scale(${push})`, transformOrigin: "50% 55%" }}>
      {t >= A.slam - 0.06 ? (
        <div style={{ ...abs({ left: 60, top: 618, width: 960, height: 242 }), borderRadius: 26, background: C.peach, border: `3px solid ${C.peachLn}`, display: "grid", placeItems: "center", boxShadow: "0 30px 60px -24px rgba(151,83,60,.55)", transform: `scale(${lerp(1.8, 1, eOut(slam))}) rotate(${lerp(-6, -1.4, eOut(slam))}deg)`, opacity: vis }}>
          <Ticks s={22} off={-13} k={eBack(ramp(t, A.slam + 0.12, A.slam + 0.36))} />
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 172, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink }}>EFFECTS</span>
        </div>
      ) : null}
      <div style={{ ...abs({ left: 80, top: lerp(1990, 878, rise), width: 920 }), background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, boxShadow: "0 34px 70px -24px rgba(70,58,46,.30)", padding: "20px 40px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, paddingBottom: 6 }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em" }}>The 12 effects</span>
          <span style={{ marginLeft: "auto", transform: `scale(${eBack(sent)})`, transformOrigin: "100% 50%" }}>
            <Tag text="12 prompts sent ✓" kind="green" size={24} />
          </span>
        </div>
        <div>
          {NAMES.map((n, k) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, height: 45, borderBottom: k < 11 ? "2px solid #F4F1EC" : "none", opacity: clamp(ramp(t, A.cta - 0.3 + k * 0.028, A.cta - 0.12 + k * 0.028) * 3), transform: `translateX(${(1 - eOut(ramp(t, A.cta - 0.3 + k * 0.028, A.cta - 0.08 + k * 0.028))) * 22}px)` }}>
              <span style={{ fontFamily: MONO, fontSize: 21, color: "#A9A5A0", width: 32 }}>{String(k + 1).padStart(2, "0")}</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 31, fontWeight: 700, letterSpacing: "-0.02em" }}>{n}</span>
              <span style={{ marginLeft: "auto", color: C.green, fontWeight: 800, fontSize: 26 }}>✓</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 12-cell filmstrip (fixed chrome) */
const ICONS: React.ReactNode[] = [
  <g key="1"><circle cx="12" cy="12" r="4.6" /><circle cx="12" cy="12" r="9.4" strokeDasharray="2 3.4" /><circle cx="21.4" cy="12" r="2.4" fill="currentColor" stroke="none" /></g>,
  <g key="2"><rect x="3" y="3" width="18" height="18" rx="2.4" /><rect x="8.4" y="8.4" width="7.2" height="7.2" rx="1" /><rect x="11.4" y="11.4" width="1.2" height="1.2" fill="currentColor" /></g>,
  <g key="3"><rect x="6" y="2.6" width="12" height="18.8" rx="3" /><path d="M10.2 5.6h3.6" /></g>,
  <g key="4"><path d="M3 5.2h18M3 10h12.5M3 14.8h18M3 19.6h8" /></g>,
  <g key="5"><path d="M3.5 12h4M16.5 12h4M12 3.5v4M12 16.5v4" /><circle cx="12" cy="12" r="4" /></g>,
  <g key="6"><path d="M3.4 20.2h17.2" /><path d="M6 20.2v-5.4M12 20.2V6.4M18 20.2v-8.6" /></g>,
  <g key="7"><path d="M9.4 3.4H3.4v6M14.6 3.4h6v6M9.4 20.6H3.4v-6M14.6 20.6h6v-6" /></g>,
  <g key="8"><path d="M12 2.8l2.7 5.9 6.4.6-4.8 4.2 1.4 6.3L12 16.6 6.3 19.8l1.4-6.3L2.9 9.3l6.4-.6z" /></g>,
  <g key="9"><path d="M3.4 15.4c2.4-6.6 4.6 4 6.6-1.8s3.8 3.8 6-1.4c1.2-2.8 2.6-.4 3.6-1.4" /></g>,
  <g key="10"><circle cx="12" cy="12" r="9.2" /><circle cx="12" cy="12" r="5.6" /><circle cx="12" cy="12" r="2" /></g>,
  <g key="11"><rect x="4" y="3.4" width="16" height="17.2" rx="1.4" /><path d="M7.4 8h9.2M7.4 11.8h5.6" /></g>,
  <g key="12"><rect x="3.4" y="3.4" width="17.2" height="17.2" rx="3" /><path d="M6.6 17.4L17.4 6.6" opacity=".85" /></g>,
];
const Strip: React.FC<{ t: number }> = ({ t }) => {
  let cur = 0;
  for (let i = 0; i < 12; i++) if (t >= NAME_AT[i]) cur = i + 1;
  const end = cur < 12 ? NAME_AT[cur] : B[12];
  const prog = cur >= 1 ? clamp((t - NAME_AT[cur - 1]) / (end - NAME_AT[cur - 1])) : 0;
  const dark = darkW(t) > 0.5;
  const sal = salmonW(t) > 0.5;
  const done = dark ? C.peach : sal ? C.ink : C.peach;
  const doneFg = dark ? "#1A1A1E" : sal ? C.peach : "#7A3A20";
  const upBg = dark ? "rgba(255,255,255,.10)" : sal ? "rgba(120,50,20,.16)" : "rgba(20,20,22,.09)";
  const upFg = dark ? "rgba(255,255,255,.34)" : sal ? "rgba(120,50,20,.42)" : "rgba(20,20,22,.34)";
  const curBg = dark ? C.cream : sal ? C.ink : "#fff";
  const curFg = dark ? "#1A1A1E" : sal ? C.peach : C.ink;
  return (
    <div style={{ ...abs({ left: 0, right: 0, top: 498 }), display: "flex", justifyContent: "center", gap: 8 }}>
      {ICONS.map((ic, k) => {
        const i = k + 1;
        const isC = i === cur;
        const isD = i < cur;
        return (
          <div key={k} style={{ position: "relative", width: 70, height: 44, borderRadius: 9, background: isC ? curBg : isD ? done : upBg, display: "grid", placeItems: "center", outline: isC ? `3px solid ${curFg}` : "none", outlineOffset: 4, transform: `scale(${isC ? 1.05 : 1})`, overflow: "hidden" }}>
            <svg width={23} height={23} viewBox="0 0 24 24" fill="none" stroke={isC ? curFg : isD ? doneFg : upFg} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
              {ic}
            </svg>
            {isC ? <div style={{ position: "absolute", left: 0, bottom: 0, height: 4, width: `${prog * 100}%`, background: curFg, opacity: 0.55 }} /> : null}
          </div>
        );
      })}
    </div>
  );
};


/* ================================================================ title (one block at a time) */
/**
 * The kit's Headline crossfades two blocks in the same box, so at a beat boundary the outgoing name and the incoming
 * one superimpose for ~4 frames ("orbit" over "Digital"). Here exactly one block is on screen: it snaps in on its
 * first word and the next block replaces it at the boundary — no overlap, no blank frame.
 */
const Title: React.FC<{ t: number; salmon: (t: number) => number; dark: (t: number) => number }> = ({ t, salmon, dark }) => {
  const words = WORDS_D;
  let k = -1;
  for (let i = 0; i < HB.length; i++) if (t >= words[HB[i]].start - 0.06) k = i;
  if (k < 0) return null;
  const a = HB[k];
  const b = k + 1 < HB.length ? HB[k + 1] : words.length;
  const sal = salmon(t);
  const drk = dark(t);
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
  const word = (i: number) => {
    const w = words[i];
    const p = w.start < 0.06 ? 1 : ramp(t, w.start - 0.06, w.start + 0.05);
    const strong = !!markOf(i) || KEY.has(i);
    return (
      <span key={i} style={{ display: "inline-block", fontWeight: strong ? 800 : 600, color: strong ? ink : lead, opacity: clamp(p * 1.8), filter: `blur(${(1 - eOut(p)) * 12}px)`, transform: `translateY(${(1 - eOut(p)) * 12}px)` }}>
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
          return (
            <span key={r[0]} style={{ position: "relative", display: "inline-flex", gap: size * 0.24, padding: m.k === "chip" ? `0 ${size * 0.12}px` : `0 ${size * 0.06}px` }}>
              {m.k === "chip" ? (
                <span style={{ ...fill, background: C.peach, borderRadius: size * 0.2, transformOrigin: "0 50%", transform: `scaleX(${eOut(mk)})` }} />
              ) : (
                <span style={{ ...fill, inset: -5, border: `3px solid ${line}`, background: sal > 0.5 ? "transparent" : "rgba(244,168,132,.10)", opacity: mk }}>
                  <Ticks s={13} off={-9} color={line} k={eBack(mk)} />
                </span>
              )}
              <span style={{ position: "relative", display: "inline-flex", gap: size * 0.24 }}>{r.map(word)}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ================================================================ assemble */
const CAM: CamKey[] = [
  [0, 1.06, 0, 10],
  [B[0], 1.0, 0, -4],
  [B[3], 1.025, 0, 0],
  [B[7], 1.0, 0, 4],
  [B[9], 1.03, 0, 0],
  [B[12], 1.0, 0, 0],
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
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta - 0.1, text: "● recreated demo · not affiliated with Anthropic" }} />
          <Strip t={t} />
          <Title t={t} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Hook t={t} />
      <Beat t={t} i={0}><OrbitScene t={t} /></Beat>
      <Beat t={t} i={1}><ZoomScene t={t} /></Beat>
      <Beat t={t} i={2}><PhoneScene t={t} /></Beat>
      <Beat t={t} i={3}><WallScene t={t} /></Beat>
      <Beat t={t} i={4}><CutScene t={t} /></Beat>
      <Beat t={t} i={5}><ChartScene t={t} /></Beat>
      <Beat t={t} i={6}><PullScene t={t} /></Beat>
      <Beat t={t} i={7}><PaperScene t={t} /></Beat>
      <Beat t={t} i={8}><DoodleScene t={t} /></Beat>
      <Beat t={t} i={9}><VertigoScene t={t} /></Beat>
      <Beat t={t} i={10}><CoverScene t={t} /></Beat>
      <Beat t={t} i={11}><GlassScene t={t} /></Beat>
      <Payoff t={t} />
      <Wipe t={t} a={A.cta - 0.34} b={A.cta - 0.02} />
      <Cta t={t} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const VideoEffectsReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
