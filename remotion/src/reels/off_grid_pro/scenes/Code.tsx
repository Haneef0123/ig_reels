import React from "react";
import { C, DISPLAY, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Pill, Ticks } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 7 · THE CODE — the second full-salmon beat, and the only number the reel is actually selling.
 *
 * The salmon panel grows out of the price card's centre (scale 0.34), so the whip out of the price beat becomes this
 * one. $119 crosses out on the card's entry, then $30 slams inside a selected box on "30" — the word the headline
 * marks — with the code pill and the once/lifetime line landing on "once". The footnote is deliberate: the code can sit
 * above a country's local price, so the link is the honest instruction, not "cheapest".
 */

/* ---------------------------------------------------------------- geometry (stage px, straight from style frame 7) */
const BOX_W = 920;
const BOX_H = 474;

/* ---------------------------------------------------------------- timing */
const IN_A = S.code - 0.3;
const IN_B = S.code + 0.04;
const OUT_A = S.cta - 0.3;
const OUT_B = S.cta - 0.02;

const Arrow: React.FC<{ p: number }> = ({ p }) => (
  <svg width={46} height={46} viewBox="0 0 24 24" fill="none" stroke={C.peachD} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: clamp(p * 3) }}>
    <path d="M4 12h15" />
    <path d="M13 6l6 6-6 6" style={{ opacity: clamp((p - 0.5) * 3) }} />
  </svg>
);

export const Code: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B + 0.05) return null;

  const enter = eOut(ramp(t, IN_A, IN_B));
  const exit = ramp(t, OUT_A, OUT_B);
  const drift = ramp(t, IN_B, OUT_A);

  const cross = clamp(ramp(t, IN_B + 0.06, IN_B + 0.3));
  const stamp = pop(t, A.thirty - 0.02, 0.34);
  const once = pop(t, A.once + 0.02, 0.3);

  const s = lerp(0.34, 1, enter) * lerp(1, 1.04, drift);

  return (
    <div
      style={{
        ...fill,
        transformOrigin: "540px 1000px",
        transform: `scale(${s})`,
        opacity: 1 - exit,
        borderRadius: lerp(46, 0, enter),
        overflow: "hidden",
        background: SALMON_BG,
        boxShadow: enter < 1 ? "0 40px 90px -30px rgba(151,83,60,.55)" : "none",
      }}
    >
      <div style={{ ...fill, ...SALMON_GRID }} />

      <div style={{ ...abs({ left: 80, top: 622 }), width: 920, textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
          <span style={{ position: "relative", fontFamily: DISPLAY, fontSize: 92, fontWeight: 800, color: C.peachD, letterSpacing: "-0.05em" }}>
            $119
            <span style={{ position: "absolute", left: -4, right: -4, top: "50%", height: 7, borderRadius: 4, background: C.peachD, transformOrigin: "0 50%", transform: `scaleX(${cross})` }} />
          </span>
          <Arrow p={clamp(cross * 1.4)} />
          <span style={{ fontFamily: MONO, fontSize: 26, letterSpacing: "0.14em", color: "#7D4430" }}>PRO · LIFETIME</span>
        </div>

        <div
          style={{
            position: "relative",
            marginTop: 22,
            width: BOX_W,
            height: BOX_H,
            boxSizing: "border-box",
            background: C.peach,
            border: `3px solid ${C.peachLn}`,
            borderRadius: 26,
            display: "grid",
            placeItems: "center",
            boxShadow: "0 34px 70px -24px rgba(151,83,60,.55)",
            transform: `rotate(-1.4deg) scale(${lerp(1.08, 1, clamp(stamp, 0, 1))})`,
            opacity: clamp(stamp * 2.2),
          }}
        >
          <Ticks s={26} off={-13} color={C.peachD} k={stamp} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.2em", color: "#7D4430" }}>WITH MY CODE</div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 258, lineHeight: 0.86, letterSpacing: "-0.07em", marginTop: 6, color: C.ink }}>$30</div>
            <div style={{ fontFamily: MONO, fontSize: 23, color: "#7D4430", marginTop: 44, opacity: clamp(once * 2) }}>once · lifetime · 5 devices · every update</div>
          </div>
        </div>

        <div style={{ marginTop: 24, opacity: clamp(once * 2), transform: `translateY(${(1 - clamp(once, 0, 1.1)) * 18}px)` }}>
          <Pill text="HANEEFBUILDSAIPRO" size={26} style={{ padding: "16px 30px" }} />
        </div>
        <div style={{ fontFamily: MONO, fontSize: 20, color: C.peachD, marginTop: 14, opacity: clamp(once * 2) }}>applied by the link · check your country price first</div>
      </div>
    </div>
  );
};
