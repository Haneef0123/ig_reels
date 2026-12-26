import React from "react";
import { C, DISPLAY, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Ticks } from "../../../theme/ui";
import { A } from "../script";

/**
 * 2 · ZERO — the one full-salmon beat. "$0", six months, and the silence around it.
 *
 * It enters as the continuation of scene 1's push: the salmon panel grows 0.36 → 1 about (540, 1010), so it reads as
 * the $0 chip (same salmon) opened up to full frame — no cut. Selection corners pop around the giant number, the mono
 * line lands under it, and the "nobody's talking" sticker slams on A.nobody. It leaves by swelling to 1.38 and fading
 * while its content lifts, handing the frame to the Ultra plan card.
 */

const Z0 = A.free - 0.16; // 3.76 — the salmon panel starts growing out of the $0
const TICK_AT = Z0 + 0.42; // the selection corners, once the panel has opened
/** The qualifier line lands with the salmon beat itself — never keyed to A.nobody. One window for slide + opacity. */
const LINE_A = A.free - 0.02;
const LINE_B = A.free + 0.28;
/**
 * Hard, early exit: the panel is completely gone by A.top - 0.18 (6.78), because the plan card starts rising at 6.80.
 * The swell and the fade both accelerate (eOut), so by 6.60 the layer is at ~1 % — nothing of this scene survives
 * into the plan card's first frame, and the scene stops painting at all at A.top - 0.24 (6.72).
 */
const OUT_A = A.top - 0.66; // 6.30 — swell + fade start
const OUT_S = A.top - 0.18; // 6.78 — swell end (invisible long before)
const OUT_F = A.top - 0.30; // 6.66 — fade end: fully off
const OUT_NULL = A.top - 0.24; // 6.72 — nothing of this scene paints after this
/**
 * The giant number is 430 px; its ink renders x 270–808, y 640–1062 on screen at this beat. SEL is the ink box grown
 * 26 px a side, expressed in stage space (the camera adds ~1.04× and a −10 px shift), verified by measuring the drawn
 * outline against the digits: 26 px all round. The corner squares hang 13 px outside it, so the box top clears the
 * chrome pill (real bottom edge 587) by 14 px.
 */
const NUM_TOP = 619;
const SEL = { left: 266, top: 621, width: 566, height: 456 };
const LINE_TOP = 1121;

export const Zero: React.FC<{ t: number }> = ({ t }) => {
  if (t < Z0 || t > OUT_NULL) return null;

  const enter = eOut(ramp(t, Z0, Z0 + 0.34));
  const drift = lerp(1, 1.06, ramp(t, Z0, A.top - 0.4)); // the composition never settles
  const ex = eOut(ramp(t, OUT_A, OUT_S)); // swell: 1 → 1.38
  const fade = eOut(ramp(t, OUT_A, OUT_F)); // and it is at ~1 % by 6.60
  const s = lerp(0.36, 1, enter) * drift * lerp(1, 1.38, ex);
  const lift = -160 * fade;
  const ticks = pop(t, TICK_AT, 0.3);
  const lineIn = eOut(ramp(t, LINE_A, LINE_B)); // drives the caption's opacity *and* its slide
  const slam = pop(t, A.nobody - 0.04, 0.26);
  const tilt = eOut(ramp(t, A.nobody - 0.04, A.nobody + 0.22));

  return (
    <div
      style={{
        ...fill,
        transformOrigin: "540px 1010px",
        transform: `scale(${s})`,
        opacity: 1 - fade,
        borderRadius: lerp(46, 0, enter),
        overflow: "hidden",
        background: SALMON_BG,
        boxShadow: enter < 1 ? "0 40px 90px -30px rgba(151,83,60,.55)" : "none",
      }}
    >
      <div style={{ ...fill, ...SALMON_GRID }} />
      <div style={{ ...fill, transform: `translateY(${lift}px) scale(${lerp(1.12, 1, enter)})` }}>
        {/* the number */}
        <div style={{ ...abs({ left: 0, right: 0, top: NUM_TOP }), display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", display: "inline-flex" }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 430, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 1, color: C.ink }}>$0</span>
          </div>
        </div>

        {/* selection: a real box, tight to the digits, corner squares sitting on the outline */}
        <div style={{ ...abs(SEL) }}>
          <div
            style={{
              ...fill,
              border: `3px solid ${C.peachD}`,
              opacity: 0.55 * clamp(ramp(t, TICK_AT, TICK_AT + 0.26)),
              transform: `scale(${lerp(1.04, 1, eOut(ramp(t, TICK_AT, TICK_AT + 0.26)))})`,
            }}
          />
          <Ticks s={26} off={-13} color={C.peachD} k={ticks} />
        </div>

        {/* the qualifier under it */}
        <div
          style={{
            ...abs({ left: 0, right: 0, top: LINE_TOP }),
            textAlign: "center",
            fontFamily: MONO,
            fontSize: 30,
            letterSpacing: "0.18em",
            color: C.peachD,
            opacity: clamp(lineIn * 2.5),
            transform: `translateY(${(1 - lineIn) * 22}px)`,
          }}
        >
          SIX MONTHS · CLAUDE ULTRA · $0
        </div>

        {/* the sticker: nobody is saying this out loud */}
        <div
          style={{
            ...abs({ left: 120, top: 1330 }),
            transformOrigin: "20% 30%",
            opacity: clamp(slam * 3),
            transform: `scale(${lerp(1.6, 1, slam)}) rotate(${lerp(-9, -2.5, tilt)}deg)`,
          }}
        >
          <div
            style={{
              position: "relative",
              background: "#E0875F",
              border: `3px solid ${C.peachD}`,
              borderRadius: 22,
              padding: "24px 32px 26px",
              boxShadow: "0 28px 50px -22px rgba(88,42,22,.55)",
            }}
          >
            <Ticks s={18} off={-11} color={C.peachD} k={pop(t, A.nobody + 0.18, 0.3)} />
            <div style={{ fontFamily: DISPLAY, fontSize: 52, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, color: C.ink }}>nobody's talking</div>
            <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.08em", color: C.ink, opacity: 0.72, marginTop: 10 }}>9 months live</div>
          </div>
        </div>
      </div>
    </div>
  );
};
