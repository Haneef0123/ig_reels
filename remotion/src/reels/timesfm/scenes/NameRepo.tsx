import React from "react";
import { C, DISPLAY, MONO, SALMON_BG, SALMON_GRID, SHADOW, abs, clamp, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Bar, Card, Pill, RepoIcon, Star, Tag, Ticks } from "../../../theme/ui";
import { A } from "../script";

/**
 * Beats 2–3 — the salmon name beat and the GitHub repo, in one component because the repo card crosses the
 * transition: it peeks from the bottom while the name fills the frame, then rises into place as the salmon flies up.
 * Beat "And here's how it works" lands on the same card (install line + three steps), so the beat never sits empty.
 * Exit: the card flies up, the ChatGPT window of the analogy rises from below.
 */

const STEPS = ["read 32 points", "predict next chunk", "repeat"];

export const NameRepo: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.name - 0.22 || t > A.analogy + 0.06) return null;

  const grow = eInOut(ramp(t, A.name - 0.12, A.name + 0.26));
  const salOut = eIn(ramp(t, A.full - 0.36, A.full + 0.02));
  const nameIn = eOut(ramp(t, A.name - 0.04, A.name + 0.28));
  const cardIn = ramp(t, A.name + 0.32, A.name + 0.62); // the peek, just after the name lands
  const cardUp = eInOut(ramp(t, A.full - 0.78, A.full - 0.10));
  const content = 1 - clamp(ramp(t, A.full - 0.76, A.full - 0.62)) * (1 - clamp(ramp(t, A.full - 0.2, A.full + 0.02)));
  const leave = eIn(ramp(t, A.analogy - 0.34, A.analogy - 0.02));
  const install = pop(t, A.how - 0.02);
  const star = eOut(ramp(t, A.full - 0.1, A.full + 0.6));

  const sheetH = lerp(340, 1920, grow);
  const top = lerp(1450, 620, cardUp);

  return (
    <div style={{ ...fill }}>
      {/* the salmon name beat — its own background, because it must leave the frame when it goes */}
      <div style={{ ...fill, transform: `translateY(${-2120 * salOut}px)` }}>
        <div style={{ ...abs({ left: 0, right: 0, top: (1920 - sheetH) / 2, height: sheetH, background: SALMON_BG, borderRadius: lerp(90, 0, grow), overflow: "hidden", boxShadow: grow < 0.98 ? "0 40px 90px -30px rgba(120,50,20,.5)" : undefined }) }}>
          <div style={{ ...fill, ...SALMON_GRID, opacity: 0.9 }} />
          <div style={{ ...fill, background: `radial-gradient(70% 40% at 50% 38%, rgba(255,255,255,.22), rgba(255,255,255,0))` }} />

          <div style={{ ...abs({ left: 60, right: 60, top: 700 }), textAlign: "center", opacity: clamp(nameIn * 1.8), transform: `translateY(${(1 - nameIn) * 24}px) scale(${lerp(0.94, 1, nameIn)})` }}>
            <div style={{ display: "inline-block", position: "relative", padding: "10px 26px" }}>
              <div style={{ ...fill, inset: -22, border: `5px solid ${C.peachD}`, borderRadius: 10, background: "rgba(255,255,255,.10)" }}>
                <Ticks s={20} off={-32} color={C.peachD} />
              </div>
              <span style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 800, fontSize: 196, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink }}>TimesFM</span>
            </div>
          </div>

          <div style={{ ...abs({ left: 0, right: 0, top: 968 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.34em", color: C.peachD, opacity: clamp(ramp(t, A.name + 0.12, A.name + 0.5)) }}>
            TIME SERIES FOUNDATION MODEL
          </div>

          <div style={{ ...abs({ left: 0, right: 0, top: 1046 }), display: "flex", justifyContent: "center", gap: 16 }}>
            {["330M params", "ICML 2024", "Google Research"].map((s, i) => (
              <span key={s} style={{ transform: `scale(${pop(t, A.name + 0.3 + i * 0.1)})` }}>
                <Pill text={s} dot={C.peachD} size={22} />
              </span>
            ))}
          </div>

          <div style={{ ...abs({ left: 0, right: 0, top: 1150 }), textAlign: "center", fontFamily: MONO, fontSize: 26, color: "rgba(151,83,60,.85)", opacity: clamp(ramp(t, A.name + 0.6, A.name + 0.9)) }}>
            one model · no training · any series
          </div>
        </div>
      </div>

      {/* GitHub repo card — rides above the salmon and into the paper beat */}
      <div
        style={{
          ...abs({ left: 60, top }),
          opacity: clamp(cardIn * 2),
          transform: `rotate(${lerp(-3.4, -1.4, cardUp)}deg) translateY(${-1650 * leave}px) scale(${1 - 0.03 * leave})`,
          transformOrigin: "50% 20%",
        }}
      >
        <Card w={960}>
          <div style={{ opacity: content }}>
          <Bar title={<span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}><RepoIcon size={30} />google-research / <b style={{ color: C.ink }}>timesfm</b></span>} />
          <div style={{ padding: "36px 46px 30px" }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 58, letterSpacing: "-0.045em", lineHeight: 1.04 }}>Time Series Foundation Model</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 30, color: C.sub, marginTop: 10 }}>A pretrained forecaster from Google Research. No training.</div>
            <div style={{ height: 2, background: "#EFECE7", margin: "26px 0 20px" }} />
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <Star size={56} />
              <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 104, letterSpacing: "-0.05em", lineHeight: 0.9 }}>35.6k</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 32, color: C.sub, fontWeight: 600 }}>stars</span>
              <span style={{ marginLeft: "auto", fontFamily: DISPLAY, fontWeight: 800, fontSize: 46 }}>3.4k <span style={{ fontSize: 26, color: C.sub, fontWeight: 600 }}>forks</span></span>
            </div>
            <svg width={868} height={88} viewBox="0 0 868 88" style={{ display: "block", marginTop: 14 }}>
              <polygon points="0,86 0,74 90,70 180,62 270,66 360,52 450,48 540,30 630,34 720,18 810,12 868,6 868,86" fill="rgba(244,168,132,.22)" />
              <polyline points="0,74 90,70 180,62 270,66 360,52 450,48 540,30 630,34 720,18 810,12 868,6" fill="none" stroke={C.peachLn} strokeWidth={5} strokeLinejoin="round" style={{ strokeDasharray: 1200, strokeDashoffset: 1200 * (1 - star) }} />
            </svg>
            <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
              <Tag text="Apache-2.0 code" kind="green" size={24} />
              <Tag text="ICML 2024" size={24} />
              <Tag text="PyTorch" size={24} />
              <Tag text="v3.0 · Aug 2026" kind="salmon" size={24} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 20, background: C.soft, border: `2px solid ${C.cardLine}`, borderRadius: 16, padding: "14px 18px" }}>
              <span style={{ fontFamily: MONO, fontSize: 25, color: C.peachInk }}>$</span>
              <span style={{ fontFamily: MONO, fontSize: 26, color: C.ink }}>pip install timesfm</span>
              <span style={{ marginLeft: "auto", transform: `scale(${install})`, transformOrigin: "100% 50%" }}>
                <Tag text="✓ installed" kind="green" size={24} />
              </span>
            </div>
          </div>
          </div>
        </Card>
      </div>

      {/* how it works — three mono steps, only while the headline says it */}
      <div style={{ ...abs({ left: 60, right: 60, top: 1352 }), display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
        {STEPS.map((s, i) => {
          const p = pop(t, A.how + 0.06 + i * 0.14);
          return (
            <React.Fragment key={s}>
              {i > 0 ? <span style={{ fontFamily: MONO, fontSize: 26, color: C.peachLn, opacity: clamp(p * 2) }}>→</span> : null}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, padding: "12px 22px", fontFamily: MONO, fontSize: 24, color: C.sub, boxShadow: SHADOW, transform: `scale(${p})`, opacity: clamp(p * 2) }}>
                <span style={{ width: 26, height: 26, borderRadius: 13, background: C.peach, display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 16, color: C.ink }}>{i + 1}</span>
                {s}
              </span>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
