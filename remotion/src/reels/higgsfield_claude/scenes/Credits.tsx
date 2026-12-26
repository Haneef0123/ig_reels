import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, DISPLAY, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eInOut, eOut, lerp, mix, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { A, salmonW, ws, we } from "../script";
import { Hf } from "../ui_hf";

/**
 * 3 · THE CATCH (SALMON) — "before it goes paid and uses up credits" (words 15–22).
 * The salmon full-bleed follows salmonW (the kit's Stage does not paint it, so this file does; Generate paints the same
 * layer until A.paid − 0.04 — the two never overlap). The usage card pops in at A.paid (.6 → 1, eBack). On "uses up
 * credits" (ws 20 → we 22) the balance bar drains 90 % → 22 % while −0 counts to −40; "running low" lands at the end.
 * Out: the card collapses into List's row-1 slot (70, 650, 940 × 170) over A.list − 0.4 → A.list − 0.06.
 */

const L = 70,
  T = 672,
  CW = 940,
  CH = 840;
/** List row-1 slot — the collapse target (contract with List). */
export const ROW1 = { x: 70, y: 650, w: 940, h: 170 };
export const ROW1_ROT = (t: number) => -0.8 + Math.sin(t * 0.9) * 0.35;

/** Full-bleed salmon backdrop at salmonW. Inset −300 so the camera's drift never shows an edge. */
export const SalmonBg: React.FC<{ t: number }> = ({ t }) => {
  const w = salmonW(t);
  if (w <= 0) return null;
  return (
    <div style={{ ...abs({ inset: -300 }), opacity: w }}>
      <div style={{ ...abs({ inset: 0 }), background: SALMON_BG }} />
      <div style={{ ...abs({ inset: 0 }), ...SALMON_GRID, transform: `translateY(${-t * 8}px)` }} />
    </div>
  );
};

export const Credits: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.paid - 0.4 || t > A.list + 0.05) return null;

  const popIn = ramp(t, A.paid - 0.14, A.paid + 0.22);
  const sc = lerp(0.6, 1, eBack(popIn));
  const col = eInOut(ramp(t, A.list - 0.4, A.list - 0.06)); // collapse into the row-1 slot
  const drift = Math.sin(t * 0.9) * 0.35;

  const drain = eInOut(ramp(t, ws(20) - 0.05, we(22)));
  const n = Math.round(40 * drain);
  const low = eOut(ramp(t, we(22) - 0.12, we(22) + 0.14));

  // collapse: rect (L,T,CW,CH) → ROW1, rotation 1.2 → −0.8, scale → 1.03, content out first
  const x = lerp(L, ROW1.x, col);
  const y = lerp(T, ROW1.y, col);
  const h = lerp(CH, ROW1.h, col);
  const rot = lerp(1.2 + drift, ROW1_ROT(t), col);
  const content = clamp(1 - col * 2.6);

  return (
    <>
      {t >= A.paid - 0.04 ? <SalmonBg t={t} /> : null}
      {popIn > 0 ? (
        <div
          style={{
            ...abs({ left: x, top: y, width: CW, height: h }),
            transformOrigin: "50% 50%",
            transform: `scale(${sc * lerp(1, 1.03, col)}) rotate(${rot}deg)`,
            opacity: clamp(popIn * 3),
          }}
        >
          <Card w={CW} style={{ height: h, borderColor: mix(C.cardLine, "#F2C9B4", col) }}>
            <div style={{ ...abs({ left: 56, top: 52, right: 56 }), opacity: content, transform: `scale(${lerp(1, 0.9, col)})`, transformOrigin: "50% 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <Hf size={72} />
                <div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 56, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: C.ink }}>Usage credits</div>
                  <div style={{ fontFamily: MONO, fontSize: 28, color: C.lead, marginTop: 6 }}>after the 3 days</div>
                </div>
                <span style={{ marginLeft: "auto" }}>
                  <Tag text="paid" kind="salmon" size={30} />
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "baseline", marginTop: 72, fontFamily: DISPLAY, fontSize: 270, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.9 }}>
                <span style={{ color: C.ink }}>−</span>
                <span style={{ color: C.peachLn, transform: `scale(${1 + 0.06 * Math.sin(Math.PI * drain)})`, transformOrigin: "0 80%", display: "inline-block" }}>{n}</span>
              </div>
              <div style={{ fontFamily: MONO, fontSize: 32, color: C.sub, marginTop: 14 }}>credits · one video</div>

              <div style={{ height: 50, borderRadius: 25, background: C.soft, marginTop: 64, overflow: "hidden" }}>
                <div style={{ width: `${lerp(90, 22, drain)}%`, height: "100%", borderRadius: 25, background: `linear-gradient(90deg,${C.peachLn},${C.peach})` }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 26, color: C.lead, marginTop: 14 }}>
                <span>balance</span>
                <span style={{ color: mix(C.lead, C.peachD, low), opacity: clamp(low * 1.6), transform: `translateY(${(1 - low) * 10}px)` }}>running low</span>
              </div>

              <div style={{ display: "flex", gap: 16, marginTop: 64 }}>
                <Tag text="example data" size={24} style={{ color: C.lead }} />
                <Tag text="images" size={30} />
                <Tag text="videos" size={30} />
              </div>
            </div>
          </Card>
        </div>
      ) : null}
    </>
  );
};

/** Impact on the salmon arrival lives in generateCues. Drain swipe + counter ticks, then the collapse whoosh. */
export const creditsCues = (): Cue[] => {
  const a = ws(20) - 0.05,
    b = we(22);
  return [
    { t: a, sfx: "swipe", vol: 0.34 },
    ...Array.from({ length: 6 }, (_, i) => ({ t: a + ((b - a) * (i + 0.5)) / 6, sfx: "type_tick", vol: 0.16, len: 0.2 })),
    { t: we(22) - 0.1, sfx: "pop_small", vol: 0.26 }, // running low
    { t: A.list - 0.44, sfx: "whoosh_fast", vol: 0.44 },
  ];
};
