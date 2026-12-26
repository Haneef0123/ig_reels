import React from "react";
import { C, DISPLAY, MONO, SHADOW, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 6 · THE PRICE — the real list price, then their own sale price, both on screen before the code is mentioned.
 *
 * No "cheapest" claim exists anywhere in this reel, so the beat has to show the actual numbers instead: $119 regular,
 * $39.99 the Christmas sale they are running, the $149 it goes to as the seats fill, and the date the figures were read
 * off their site. The card is pushed into (scale 0.88 → 1) from the sync card's fly-up, and it leaves by whipping left
 * into the salmon code beat.
 */

/* ---------------------------------------------------------------- geometry */
const CL = 56;
const CT = 636;
const CW = 968;

/* ---------------------------------------------------------------- timing */
const IN_A = S.price - 0.24;
const IN_B = S.price + 0.02;
const OUT_A = S.code - 0.3;
const OUT_B = S.code;

export const Price: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B + 0.05) return null;

  const enter = eOut(ramp(t, IN_A, IN_B));
  const leave = eIn(ramp(t, OUT_A, OUT_B));
  const drift = ramp(t, IN_B, OUT_A);

  const list = pop(t, S.price + 0.02, 0.3); // the $119 row lands with the card, not 0.2 s into an empty shell
  const strike = clamp(ramp(t, A.real - 0.04, A.real + 0.26));
  const sale = pop(t, A.sale - 0.02, 0.28);
  const foot = clamp(ramp(t, A.sale + 0.24, A.sale + 0.5));

  return (
    <div style={{ ...fill, transform: `translateX(${-1600 * leave}px)` }}>
      <div
        style={{
          ...abs({ left: CL, top: CT }),
          width: CW,
          boxSizing: "border-box",
          background: C.card,
          border: `2px solid ${C.cardLine}`,
          borderRadius: 30,
          boxShadow: SHADOW,
          padding: "40px 48px 34px",
          transformOrigin: "50% 20%",
          transform: `translateY(${lerp(760, 0, enter)}px) rotate(${lerp(-0.8, -0.3, drift)}deg)`,
        }}
      >
        <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.lead }}>OFF GRID AI PRO · LIFETIME</div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 22, marginTop: 14, opacity: clamp(list * 2.4) }}>
          <span style={{ position: "relative", fontFamily: DISPLAY, fontSize: 110, fontWeight: 800, letterSpacing: "-0.055em", lineHeight: 0.9, color: C.lead }}>
            $119
            <span style={{ position: "absolute", left: -6, right: -6, top: "52%", height: 8, borderRadius: 4, background: C.lead, transformOrigin: "0 50%", transform: `scaleX(${strike})` }} />
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, color: C.lead, paddingBottom: 18 }}>regular price</span>
        </div>

        <div style={{ height: 2, background: "#EFECE7", margin: "26px 0" }} />

        {/* the card unrolls downward as the sale lands, so it is never a half-empty white box */}
        <div style={{ height: lerp(0, 214, clamp(ramp(t, A.sale - 0.06, A.sale + 0.2))), overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 26, opacity: clamp(sale * 2), transform: `translateY(${(1 - clamp(sale, 0, 1.05)) * 30}px) scale(${lerp(1.06, 1, clamp(sale, 0, 1))})`, transformOrigin: "0 100%" }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 150, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.86, color: C.ink }}>$39.99</span>
            <div style={{ paddingBottom: 16 }}>
              <Tag text="christmas sale" kind="salmon" size={26} />
              <div style={{ fontFamily: MONO, fontSize: 21, color: C.lead, marginTop: 8 }}>5,000 seats</div>
            </div>
          </div>

          <div style={{ fontFamily: MONO, fontSize: 21, color: "#A9A49C", marginTop: 20, opacity: foot }}>then $149 as the seats fill · your licence never expires</div>
          <div style={{ fontFamily: MONO, fontSize: 19, color: "#A9A49C", marginTop: 10, letterSpacing: "0.06em", opacity: foot }}>site price, 7 dec 2026</div>
        </div>
      </div>
    </div>
  );
};
