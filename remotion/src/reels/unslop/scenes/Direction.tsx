import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 7 · ONE DIRECTION — "Then it picks one design direction that fits the product."
 *
 * The audit rows have flown up; this card rises out of that gap (y 1950 → 628, 4° settling to -1°, 0.44 s) and is
 * filled word by word: CHARACTER on "picks", WORLD on "design", MOMENTS on "direction", SIGNATURE on "fits", then the
 * four swatches pop one at a time and stop on "product". Each row lifts 14 px and fades in — nothing is on screen
 * before it is said. It leaves by collapsing to 0.2 about (540,900) with a -10° spin, which is the exact point the 3×3
 * pass grid grows out of.
 */

const LEFT = 70;
const TOP = 628; // the settled top
const W = 940; // 70 + 940 = 1010, inside the 1040 edge
const ORIGIN = "540px 900px"; // the point the pass grid grows out of

const IN_A = S.direction - 0.26; // 14.84
const IN_B = IN_A + 0.44; // 15.28 — settled
const OUT_A = 17.42; // "product"
const OUT_B = S.passes + 0.06; // 17.78 — the grid owns the frame from here
const OUT_MOVE = OUT_A + 0.26; // the collapse itself

const LINES: { k: string; v: string; at: number }[] = [
  { k: "CHARACTER", v: "precise · quiet · engineered", at: A.picks }, // 15.58
  { k: "WORLD", v: "a workshop at 6am", at: A.design }, // 16.04
  { k: "MOMENTS", v: "one salmon rule, one number", at: A.direction }, // 16.36
  { k: "SIGNATURE", v: "the ledger line", at: A.fits }, // 17.04
];

const SWATCHES: { bg: string; bd: string }[] = [
  { bg: C.paper, bd: C.cardLine },
  { bg: C.peach, bd: C.peach },
  { bg: C.ink, bd: C.ink },
  { bg: C.card, bd: C.cardLine },
];

export const Direction: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B) return null;

  /* ---- the card: rise out of the gap, then collapse into the grid ---- */
  const rise = eOut(ramp(t, IN_A, IN_B));
  const outP = eIn(ramp(t, OUT_A, OUT_MOVE));
  const scale = lerp(1, 0.2, outP);
  const spin = -10 * outP;
  const opacity = 1 - eIn(ramp(t, OUT_A + 0.04, OUT_A + 0.22));

  /* ---- inside: keyed to the words ---- */
  const lineIn = eOut(ramp(t, IN_A + 0.24, IN_B + 0.06)); // the headline arrives with the card

  return (
    <div style={{ ...fill, transformOrigin: ORIGIN, transform: `scale(${scale}) rotate(${spin}deg)`, opacity }}>
      <div style={{ ...abs({ left: LEFT, top: lerp(1950, TOP, rise), width: W }), transform: `rotate(${lerp(4, -1, rise)}deg)`, transformOrigin: "50% 0" }}>
        <Card w={W} style={{ boxSizing: "border-box" }}>
          <div style={{ padding: "36px 46px 42px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: MONO, fontSize: 26, fontWeight: 500, letterSpacing: "0.1em", color: C.peachD }}>DIRECTION</span>
              <Tag text="example data" kind="grey" size={24} />
            </div>

            <div
              style={{
                marginTop: 22,
                fontFamily: DISPLAY,
                fontSize: 54,
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.12,
                color: C.ink,
                opacity: clamp(lineIn * 2),
                transform: `translateY(${(1 - lineIn) * 12}px)`,
              }}
            >
              A quiet finance tool,
              <br />
              not a fireworks show.
            </div>

            <div style={{ height: 2, background: C.soft, margin: "26px 0 24px" }} />

            {LINES.map((l) => {
              const p = eOut(ramp(t, l.at, l.at + 0.24));
              return (
                <div
                  key={l.k}
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 18,
                    marginBottom: 14,
                    opacity: clamp(p * 1.7),
                    transform: `translateY(${(1 - p) * 14}px)`,
                  }}
                >
                  <span style={{ width: 190, flex: "none", fontFamily: MONO, fontSize: 21, letterSpacing: "0.06em", color: C.lead }}>{l.k}</span>
                  <span style={{ fontFamily: DISPLAY, fontSize: 29, fontWeight: 700, lineHeight: 1.22, color: C.ink }}>{l.v}</span>
                </div>
              );
            })}

            <div style={{ display: "flex", gap: 14, marginTop: 12 }}>
              {SWATCHES.map((sw, i) => {
                const at = A.product - 0.26 - (SWATCHES.length - 1 - i) * 0.08; // lands across "product", before the collapse
                const p = pop(t, at, 0.3);
                return (
                  <span
                    key={sw.bg}
                    style={{
                      display: "block",
                      width: 60,
                      height: 60,
                      borderRadius: 14,
                      background: sw.bg,
                      border: `2px solid ${sw.bd}`,
                      opacity: clamp(p * 3),
                      transform: `scale(${p})`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </Card>

        {/* the rising card's own salmon flash — it is the collapse box, already one colour */}
        <div style={{ ...abs({ inset: 0 }), borderRadius: 30, background: C.peach, opacity: 0.9 * eIn(ramp(t, OUT_MOVE - 0.08, OUT_B)), pointerEvents: "none" }} />
      </div>
    </div>
  );
};
