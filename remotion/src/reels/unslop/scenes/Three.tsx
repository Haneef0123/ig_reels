import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 3 · 3 OF 3 — "This dashboard has all three."
 *
 * The tell cards have flown up; this card rises into the gap and stamps the count. Each row ticks on its own word.
 * It leaves by pushing INTO the frame as the salmon beat fills it: the card scales 2.4× about the count while the
 * parent's salmon weight takes over, so the beat opens out of this card instead of cutting to it.
 */

const IN_A = S.three - 0.06; // 6.02
const IN_B = IN_A + 0.5;
const OUT_A = S.name + 0.08; // 8.38
const OUT_B = S.name + 0.44; // 8.74 — full salmon is on top from here

const ROWS = ["purple gradient", "colored glow", "emoji labels"];
const LINES = [12, 24, 31];

export const Three: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B) return null;

  const rise = eOut(ramp(t, IN_A, IN_B));
  const out = eIn(ramp(t, OUT_A, OUT_B));
  const push = lerp(1, 2.4, out);
  const count = pop(t, A.three, 0.34);

  return (
    <div style={{ ...fill, transformOrigin: "540px 940px", transform: `scale(${push})`, opacity: 1 - ramp(t, OUT_A + 0.1, OUT_B) }}>
      <div
        style={{
          ...abs({ left: 90, top: lerp(1950, 716, rise), width: 900 }),
          transform: `rotate(${lerp(3.2, -1.1, rise)}deg)`,
          transformOrigin: "50% 0",
        }}
      >
        <Card w={900} style={{ boxSizing: "border-box" }}>
          <div style={{ padding: "44px 50px 46px" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 186, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.8, color: C.ink, transform: `scale(${lerp(0.8, 1, count)})`, transformOrigin: "0 80%", display: "inline-block" }}>
                3<span style={{ color: C.peachInk }}>/</span>3
              </span>
              <div style={{ paddingBottom: 12 }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: C.ink }}>
                  slop tells on
                  <br />
                  one screen
                </div>
                <div style={{ fontFamily: MONO, fontSize: 24, color: C.sub, marginTop: 8 }}>audit · step 1 of 3</div>
              </div>
            </div>

            <div style={{ height: 2, background: C.soft, margin: "30px 0" }} />

            {ROWS.map((r, i) => {
              const at = A.three + 0.16 + i * 0.18;
              const p = pop(t, at, 0.26);
              return (
                <div key={r} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: i ? 16 : 0, opacity: clamp(p * 2), transform: `translateX(${(1 - p) * -30}px)` }}>
                  <span style={{ display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 17, background: C.peach, fontFamily: MONO, fontWeight: 700, fontSize: 22, flex: "none" }}>✕</span>
                  <span style={{ fontFamily: DISPLAY, fontSize: 34, fontWeight: 700, color: C.ink }}>{r}</span>
                  <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: C.lead }}>line {LINES[i]}</span>
                </div>
              );
            })}

            <div style={{ marginTop: 26 }}>
              <Tag text="example data" size={26} />
            </div>
          </div>
        </Card>
      </div>

      {/* the rising card's own salmon flash: the beat is already growing from under it */}
      <div style={{ ...fill, background: C.peach, opacity: 0.85 * eInOut(ramp(t, OUT_A + 0.12, OUT_B)), pointerEvents: "none" }} />
    </div>
  );
};
