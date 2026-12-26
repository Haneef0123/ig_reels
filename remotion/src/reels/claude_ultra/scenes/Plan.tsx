import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eBack, eOut, fill, lerp, ramp } from "../../../theme/lib";
import { Bar, Card, Pill, Tag } from "../../../theme/ui";
import { A } from "../script";

/**
 * Plan — "That's their top plan / the most usage you can get on Claude."
 *
 * The layer opens with an opaque copy of the stage backdrop, so the dying salmon beat ($0, the "nobody's talking"
 * sticker) is covered the frame this layer enters — no ghosting through the card. The card then rises onto it with
 * its rows already filling in; the Ultra row bounces last on "plan". Out: one slow fly-up (the Usage card rides in
 * from below on the same move), no fade, nothing semi-transparent.
 */

const LEFT = 60;
const TOP = 640;
const ROW_H = 136;
const ROW_GAP = 12;
const PAD = 24;

/** Page geometry derived from the card (2 px border + 84+2 bar + 22/42/22 header + 4 rows of 136 + 3 gaps). */
const ROWS_TOP = TOP + 2 + 86 + 86; // 814
const ULTRA_TOP = ROWS_TOP + 3 * (ROW_H + ROW_GAP); // 1258
const CARD_BOTTOM = ULTRA_TOP + ROW_H + 22 + 2; // 1418

type PlanRow = { name: string; sub: string; price: string; badge?: string };

/** Real prices only: Free $0, Pro $20, Max $100, Ultra $200. */
const PLANS: PlanRow[] = [
  { name: "Free", sub: "Try Claude", price: "0" },
  { name: "Pro", sub: "For everyday work", price: "20" },
  { name: "Max", sub: "For daily coding", price: "100", badge: "5× pro" },
  { name: "Ultra", sub: "For your longest tasks", price: "200", badge: "10× pro weekly" },
];

const badge = (ultra: boolean): React.CSSProperties => ({
  fontFamily: MONO,
  fontSize: 22,
  lineHeight: 1.3,
  padding: "5px 12px",
  borderRadius: 10,
  whiteSpace: "nowrap",
  background: ultra ? "rgba(255,255,255,.55)" : C.soft,
  border: `1px solid ${ultra ? "rgba(151,83,60,.20)" : C.cardLine}`,
  color: ultra ? C.peachD : "#5A574F",
});

/** The stage's own backdrop, reproduced opaquely (paper gradient + drifting grid + warm glow have to line up). */
const Backdrop: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ ...abs({ inset: -600 }), overflow: "hidden" }}>
    <div style={{ ...abs({ left: 600, top: 600, right: 600, bottom: 600 }), background: `linear-gradient(176deg,${C.paper},${C.paper2})` }} />
    <div
      style={{
        ...abs({ left: 200, top: 200, right: 200, bottom: 200 }),
        backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`,
        backgroundSize: "64px 64px",
        transform: `translateY(${-t * 8}px)`,
      }}
    />
    <div style={{ ...abs({ left: 400, top: 1100, width: 1480, height: 1200 }), background: "radial-gradient(closest-side,rgba(240,190,160,.38),rgba(240,190,160,0))" }} />
  </div>
);

export const Plan: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.top - 0.16 || t > A.way + 0.06) return null;

  /** Card lands over the slab with a short rise; the fade is 3 frames, so nothing semi-transparent lingers. */
  const rise = eOut(ramp(t, A.top - 0.16, A.top + 0.06));
  const cardIn = clamp(ramp(t, A.top - 0.16, A.top - 0.06) * 1.6);
  const out = ramp(t, A.way - 0.52, A.way - 0.1); // linear: same px/frame as the incoming card
  const planTag = eBack(ramp(t, A.plan - 0.02, A.plan + 0.26));
  const under = eOut(ramp(t, A.plan + 0.1, A.plan + 0.44));
  const pill = eBack(ramp(t, A.plan + 0.1, A.plan + 0.38));

  /** Rows are already on their way as the card lands; the Ultra row waits for "plan". */
  const rowIn = (k: number) =>
    k === 3 ? eBack(ramp(t, A.plan - 0.02, A.plan + 0.32)) : eOut(ramp(t, A.top - 0.3 + k * 0.06, A.top - 0.3 + k * 0.06 + 0.34));

  return (
    // the exit is clipped at the tag row, so the card and its salmon Ultra row slide UNDER the headline
    // instead of striping across it during the fly-up
    <div style={{ ...fill, clipPath: "inset(560px 0px 0px 0px)" }}>
      <div style={{ ...fill, transform: `translateY(${-1500 * out}px)` }}>
      <Backdrop t={t} />

      <div style={{ ...abs({ left: LEFT, top: TOP }), opacity: cardIn, transform: `translateY(${(1 - rise) * 260}px) scale(${lerp(0.99, 1, rise)})`, transformOrigin: "50% 30%" }}>
        <Card w={960}>
          <Bar title="claude.com/pricing · plans" />

          {/* header band: 22 + 42 + 22 */}
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", padding: "22px 40px" }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, color: C.ink }}>Plans</span>
            <span style={{ fontFamily: MONO, fontSize: 24, color: C.sub }}>per month</span>
          </div>

          <div style={{ padding: `0 40px 22px` }}>
            {PLANS.map((p, k) => {
              const ultra = k === 3;
              const e = rowIn(k);
              return (
                <div
                  key={p.name}
                  style={{
                    position: "relative",
                    boxSizing: "border-box",
                    height: ROW_H,
                    marginTop: k === 0 ? 0 : ROW_GAP,
                    borderRadius: 22,
                    border: ultra ? `3px solid ${C.peachLn}` : `2px solid #EFECE7`,
                    background: ultra ? C.peach : C.card,
                    boxShadow: ultra ? "0 22px 42px -20px rgba(151,83,60,.55)" : "none",
                    display: "flex",
                    alignItems: "center",
                    padding: `0 ${PAD}px`,
                    opacity: clamp(e * 2.4),
                    transform: `translateY(${(1 - e) * 40}px) scale(${0.985 + 0.015 * e})`,
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span style={{ fontFamily: DISPLAY, fontSize: 46, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1, color: C.ink }}>{p.name}</span>
                      {ultra ? (
                        <span style={{ display: "inline-block", opacity: clamp(planTag * 3), transform: `scale(${planTag})`, transformOrigin: "0 50%" }}>
                          <Tag text="top plan" kind="salmon" size={24} />
                        </span>
                      ) : null}
                    </div>
                    <div style={{ fontFamily: MONO, fontSize: 24, lineHeight: 1.1, color: ultra ? "rgba(26,26,30,.7)" : C.sub }}>{p.sub}</div>
                  </div>

                  <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 22 }}>
                    {p.badge ? <span style={badge(ultra)}>{p.badge}</span> : null}
                    <div style={{ width: 124, display: "flex", alignItems: "baseline", justifyContent: "flex-end", gap: 2 }}>
                      <span style={{ fontFamily: DISPLAY, fontSize: 34, fontWeight: 700, lineHeight: 1, color: ultra ? C.peachD : C.sub }}>$</span>
                      <span style={{ fontFamily: DISPLAY, fontSize: 52, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, color: C.ink }}>{p.price}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* 10× the usage — salmon sticker standing on the card's bottom-right, clear of the Ultra row */}
      <div
        style={{
          ...abs({ left: 640, top: 1412 }),
          opacity: clamp(ramp(t, A.most - 0.05, A.most + 0.05) * 1.6),
          transform: `scale(${lerp(1.7, 1, eOut(ramp(t, A.most - 0.04, A.most + 0.2)))}) rotate(${lerp(-9, -3, eOut(ramp(t, A.most - 0.04, A.most + 0.26)))}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        <div style={{ position: "relative", display: "inline-block", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 18, padding: "11px 28px", boxShadow: "0 24px 44px -20px rgba(151,83,60,.62)" }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.06, color: C.ink, whiteSpace: "nowrap" }}>10× the usage</span>
        </div>
      </div>

      {/* under the card */}
      <div style={{ ...abs({ left: LEFT, top: CARD_BOTTOM + 22 }), transform: `translateY(${(1 - under) * 26}px)` }}>
        <span style={{ display: "inline-block", opacity: clamp(under * 2.5), transform: `scale(${pill})`, transformOrigin: "0 50%" }}>
          <Pill text="approved applicants only" size={24} />
        </span>
        <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 12, marginLeft: 4, opacity: clamp(under * 2.5) }}>10,000 recipients · rolling review</div>
      </div>
      </div>
    </div>
  );
};
