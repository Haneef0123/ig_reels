import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, lerp, mix, pop, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { PASSES } from "../parts";
import { A, S } from "../script";

/**
 * 8 · NINE PASSES — "Then it rebuilds the screen in nine passes." · "Spacing … Motion."
 *
 * The longest beat, and the only one that carries itself for five seconds, so nothing here ever settles: the card
 * turns −0.8° → +0.6° and drifts a few pixels across the whole beat, and from S.list the camera pushes 1.00 → 1.06
 * about the grid centre so the last ticks land bigger than the first.
 *
 * The direction card has just collapsed: a 3×3 grid grows out of that collapse (0.2 → 1 about the same point, 0.38 s),
 * the nine cells build out from the first over half a second, and then each one ticks on its own spoken word — the
 * circle goes greenBg with a ✓, the border turns BFE3C6, a salmon ring flashes off it and the header counter climbs
 * to 9 / 9. On the ding the "9/9 fixed · ✓ done" line pops and the card takes one small settle, then it collapses to
 * 0.2 with a −6° spin: the before/after card grows out of that shrinking card (Same owns the frame after this).
 */

const LEFT = 60;
const TOP = 632;
const W = 960;
const PAD = 34;
const GAP = 12;
const CELL_H = 170; // 3 × 170 + 2 × 12 = 534 tall; inner width 888 → cells exactly 288

/** The grid centre in page coords: the camera pushes here and the exit collapses from here. */
const ORIGIN = "540px 980px";
/** The entrance pivot — page (540, 900), expressed inside the card's own box. */
const ENTER_ORIGIN = `${540 - LEFT}px ${900 - TOP}px`;

const IN_A = S.passes - 0.3; // the direction card has just folded away
const IN_B = IN_A + 0.38; // the grid is full size here
const FOOT_AT = A.motion + 0.1; // the ding: "9/9 fixed" pops
const OUT_A = A.motion + 0.26; // then the card starts to fold
const OUT_B = S.same + 0.05; // the before/after card owns the frame from here

/** One tick per spoken pass, in the repo's order. */
const TICKS = [A.spacing, A.color, A.icons, A.copyw, A.typew, A.layout, A.details, A.visuals, A.motion];

export const Passes: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B) return null;

  /* ---- the frame: grow out of the collapse, turn and drift all beat, push, settle, fold away ---- */
  const enter = eOut(ramp(t, IN_A, IN_B));
  const drift = eInOut(ramp(t, IN_B, OUT_A)); // −0.8° → +0.6°, a few px, never stops
  const push = eInOut(ramp(t, S.list, OUT_A)); // 1.00 → 1.06 about the grid centre
  const settle = pop(t, FOOT_AT, 0.26); // the one small settle after the ding
  const out = eIn(ramp(t, OUT_A, OUT_B));

  const s = lerp(0.2, 1, enter) * lerp(1, 1.06, push) * lerp(1.014, 1, settle) * lerp(1, 0.2, out);
  const rot = lerp(-2.6, -0.8, enter) + 1.4 * drift - 6 * out;
  const dx = lerp(-5, 6, drift);
  const dy = lerp(4, -5, drift);
  const rim = 1 - ramp(t, IN_A, IN_A + 0.22); // the salmon edge it arrives in, gone in 0.22 s

  /* ---- the header counter and the footer, both keyed to the ticks ---- */
  const done = TICKS.reduce((n, a) => (t >= a ? n + 1 : n), 0);
  const lastTick = done ? TICKS[done - 1] : -1;
  const cntKick = done ? eOut(ramp(t, lastTick, lastTick + 0.22)) : 1;
  const foot = pop(t, FOOT_AT, 0.2);

  return (
    <div
      style={{
        ...abs({ inset: 0 }),
        transformOrigin: ORIGIN,
        transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(${rot}deg)`,
        opacity: 1 - eIn(ramp(t, OUT_A + 0.02, OUT_B)),
      }}
    >
      <div style={{ ...abs({ left: LEFT, top: TOP, width: W }), transformOrigin: ENTER_ORIGIN, transform: `scale(${enter})` }}>
        <Card w={W} style={{ boxSizing: "border-box" }}>
          <div style={{ padding: PAD }}>
            {/* header: the title, the rule of the review, and the count that climbs with the words */}
            <div style={{ display: "flex", alignItems: "baseline", height: 30 }}>
              <span style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.14em", color: C.peachD }}>NINE PASSES</span>
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "baseline", gap: 16 }}>
                <span style={{ fontFamily: MONO, fontSize: 19, color: C.lead }}>in order, like a redline review</span>
                <span
                  style={{
                    display: "inline-block",
                    fontFamily: MONO,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: done === PASSES.length ? C.greenT : C.peachD,
                    transform: `scale(${lerp(1.18, 1, cntKick)})`,
                    transformOrigin: "100% 80%",
                  }}
                >
                  {done} / {PASSES.length}
                </span>
              </div>
            </div>

            {/* the 3 × 3: 288 × 170 cells, built out from the first */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: GAP, marginTop: 18 }}>
              {PASSES.map((label, i) => {
                const at = TICKS[i];
                const buildA = IN_B - 0.08 + i * 0.05;
                const build = eOut(ramp(t, buildA, buildA + 0.18));
                const ticked = ramp(t, at, at + 0.14);
                const chk = eOut(ramp(t, at + 0.02, at + 0.16));
                const flash = ramp(t, at - 0.03, at + 0.28);
                const flashIn = ramp(t, at - 0.03, at + 0.02);

                return (
                  <div
                    key={label}
                    style={{
                      position: "relative",
                      height: CELL_H,
                      borderRadius: 18,
                      border: ticked > 0 ? `2px solid ${mix(C.cardLine, "#BFE3C6", ticked)}` : "2px dashed #EFC9B7",
                      background: C.soft,
                      opacity: clamp(build * 2.4),
                      transform: `scale(${lerp(0.6, 1, build)})`,
                      transformOrigin: "0 0",
                    }}
                  >
                    <div style={{ padding: "13px 16px" }}>
                      <div style={{ fontFamily: MONO, fontSize: 19, letterSpacing: "0.16em", color: C.lead }}>{String(i + 1).padStart(2, "0")}</div>
                      <div style={{ marginTop: 2, fontFamily: DISPLAY, fontSize: 33, fontWeight: 800, letterSpacing: "-0.025em", color: mix(C.sub, C.ink, ticked) }}>{label}</div>
                    </div>

                    {/* the empty box that becomes the tick */}
                    <div
                      style={{
                        ...abs({ left: 16, bottom: 13, width: 34, height: 34 }),
                        borderRadius: 17,
                        background: mix(C.peachLt, C.greenBg, ticked),
                        border: `2px solid ${mix("#F2C9B4", C.green, ticked)}`,
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 700, lineHeight: 1, color: C.greenT, opacity: chk, transform: `scale(${lerp(0.4, 1, chk)})` }}>✓</span>
                      <span style={{ position: "absolute", fontFamily: MONO, fontSize: 19, fontWeight: 700, lineHeight: 1, color: C.peachD, opacity: 1 - chk }}>✕</span>
                    </div>

                    {/* one salmon flash off the cell on its word */}
                    <div
                      style={{
                        ...abs({ inset: -7 }),
                        borderRadius: 25,
                        border: `3px solid ${C.peach}`,
                        opacity: (1 - flash) * flashIn * 0.9,
                        transform: `scale(${lerp(1.4, 0.9, flash)})`,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* the close: 9/9 fixed · ✓ done, popped on the ding (space held from the start, so nothing shifts) */}
            <div style={{ display: "flex", alignItems: "center", marginTop: 20, height: 46, opacity: clamp(foot * 2.5), transform: `translateY(${(1 - foot) * 10}px)` }}>
              <span style={{ fontFamily: MONO, fontSize: 23, letterSpacing: "0.06em", color: C.sub }}>9/9 fixed</span>
              <span style={{ marginLeft: "auto", transform: `scale(${lerp(0.84, 1, foot)})`, transformOrigin: "100% 50%" }}>
                <Tag text="✓ done" kind="green" size={24} />
              </span>
            </div>
          </div>
        </Card>

        {/* the salmon edge the collapse leaves on it */}
        <div style={{ ...abs({ inset: 0 }), border: `3px solid ${C.peachLn}`, borderRadius: 30, opacity: 0.7 * rim, pointerEvents: "none" }} />
      </div>
    </div>
  );
};
