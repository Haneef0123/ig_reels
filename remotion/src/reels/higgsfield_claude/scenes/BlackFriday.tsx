import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Ticks } from "../../../theme/ui";
import { A, ws } from "../script";
import { Hf } from "../ui_hf";

/**
 * 14 · BLACK FRIDAY — "And if you want the Higgsfield Black Friday sale," (196–204)
 * In: fly-up (Trial leaves up). White sale card with the Hf + HIGGSFIELD eyebrow; skeleton lines hold the space until
 * BLACK slams on 202, FRIDAY on 203, the salmon SALE chip pops on 204. A salmon price tag ("see link" — no % claimed,
 * nothing verified) swings in after BLACK. Out: none — the kit Wipe sweeps over it (A.cta−0.46 → A.cta−0.1).
 */

const BLACK = ws(202);
const FRI = ws(203);
const SALE = ws(204);
const TAG = BLACK + 0.22;

const slamStyle = (k: number): React.CSSProperties => ({ opacity: clamp(k * 3), transform: `scale(${lerp(1.9, 1, eOut(k))})`, transformOrigin: "0 60%" });

export const BlackFriday: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.sale - 0.4 || t > A.cta - 0.1) return null;
  const enter = eOut(ramp(t, A.sale - 0.36, A.sale - 0.02));
  const drift = Math.sin(t * 0.9) * 0.35;
  const push = lerp(1, 1.03, ramp(t, A.sale, A.cta));
  const black = ramp(t, BLACK - 0.05, BLACK + 0.17);
  const fri = ramp(t, FRI - 0.05, FRI + 0.17);
  const sale = pop(t, SALE - 0.05);
  const tag = pop(t, TAG, 0.36);
  const skel = 1 - clamp(fri * 2);

  return (
    <div style={{ ...fill, transform: `translateY(${1500 * (1 - enter)}px)` }}>
      <div
        style={{
          ...abs({ left: 60, top: 680, width: 960, height: 690 }),
          boxSizing: "border-box",
          padding: "50px 56px",
          background: C.card,
          border: `2px solid ${C.cardLine}`,
          borderRadius: 30,
          boxShadow: "0 34px 70px -24px rgba(70,58,46,.30), 0 10px 24px -8px rgba(70,58,46,.12)",
          transformOrigin: "50% 45%",
          transform: `scale(${push}) rotate(${-1.2 + drift}deg)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 20 }}>
          <Hf size={60} />
          <span style={{ fontFamily: MONO, fontSize: 32, letterSpacing: "0.3em", color: C.sub }}>HIGGSFIELD</span>
        </div>

        {/* ghost outline of BLACK FRIDAY holds the space until the words slam in solid */}
        <div style={{ ...abs({ left: 50, top: 150 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 196, letterSpacing: "-0.05em", lineHeight: 0.9, color: "transparent", WebkitTextStroke: `3px ${C.cardLine}`, opacity: skel }}>
          <div>BLACK</div>
          <div>FRIDAY</div>
        </div>

        <div style={{ ...abs({ left: 50, top: 150 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 196, letterSpacing: "-0.05em", lineHeight: 0.9, color: C.ink }}>
          <div style={slamStyle(black)}>BLACK</div>
          <div style={slamStyle(fri)}>FRIDAY</div>
        </div>

        {/* price tag: swings in from its hole */}
        <div style={{ ...abs({ left: 56, top: 545 }), opacity: clamp(tag * 3), transform: `rotate(${lerp(-30, -4, tag)}deg) scale(${lerp(0.6, 1, tag)})`, transformOrigin: "34px 50%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, height: 100, padding: "0 36px 0 30px", background: C.peach, borderRadius: "20px 26px 26px 20px", clipPath: "polygon(0 50%, 34px 0, 100% 0, 100% 100%, 34px 100%)" }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: C.card, flex: "none", marginLeft: 14 }} />
            <span style={{ fontFamily: MONO, fontSize: 42, fontWeight: 700, color: C.ink, whiteSpace: "nowrap" }}>see link</span>
          </div>
        </div>

        {/* SALE stamp on the top-left corner: the kit's Comments card rises over y > ~1160 and the Wipe reaches top-left last */}
        <div style={{ ...abs({ left: -20, top: 0 }), background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 26, padding: "6px 40px 16px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 160, letterSpacing: "-0.05em", lineHeight: 1, color: C.ink, boxShadow: "0 24px 44px -20px rgba(151,83,60,.55)", opacity: clamp(sale * 3), transform: `scale(${lerp(1.3, 1, clamp(sale))}) rotate(${lerp(-9, -4, clamp(sale))}deg)`, transformOrigin: "30% 85%" }}>
          SALE
          <Ticks s={20} off={-12} k={pop(t, SALE + 0.08)} />
        </div>
      </div>
    </div>
  );
};

export const blackFridayCues = (): Cue[] => [
  { t: A.sale - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // fly-up from Trial
  { t: BLACK - 0.02, sfx: "impact", vol: 0.24 }, // BLACK slams
  { t: FRI - 0.03, sfx: "pop_small", vol: 0.24 }, // FRIDAY slams
  { t: TAG + 0.04, sfx: "swipe", vol: 0.26 }, // price tag swings in
  { t: SALE - 0.03, sfx: "pop", vol: 0.34 }, // SALE chip
];
