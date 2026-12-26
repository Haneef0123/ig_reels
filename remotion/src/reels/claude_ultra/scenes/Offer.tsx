import React from "react";
import { C, DISPLAY, MONO, clamp, eIn, eOut, fill, lerp, mix, pop, ramp } from "../../../theme/lib";
import { Bar, Card, ClaudeMark, Tag } from "../../../theme/ui";
import { A } from "../script";

/**
 * 1 · THE OFFER — the pricing card, one hero white card.
 *
 * It rises into frame with the hook, draws the strike through $200, and lands a salmon $0 chip on "completely"
 * (A.free - 0.55), so the price is already live when the word is spoken. Then the camera pushes *into* that chip:
 * the layer scales about the $0's own centre while everything else on the card blurs out, and the salmon beat of
 * scene 2 takes over as the chip grown to full frame (no cut). Geometry below is in stage pixels so the push can
 * end exactly on the $0.
 */

const CL = 40,
  CT = 710,
  CW = 1000; // the card box
const PADX = 56,
  PADT = 44,
  BARH = 84,
  BRD = 2;
const IN_W = CW - 2 * BRD - 2 * PADX; // 884 px of usable width
const IN_L = CL + BRD + PADX; // 98  stage x of the content
const IN_T = CT + BRD + BARH + PADT; // 770 stage y of the content
const ROW1_H = 84; // ClaudeMark row
const SUB_H = 8 + 34; // mono sub row: margin + line
const PRICE_MT = 26,
  PRICE_H = 174;
const CHIP_W = 250,
  CHIP_H = 168;
const CHIP_CX = IN_L + IN_W - CHIP_W / 2; // 857
const CHIP_CY = IN_T + ROW1_H + SUB_H + PRICE_MT + CHIP_H / 2; // 1006

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"];

export const Offer: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.free + 0.3) return null;

  const rise = eOut(ramp(t, 0, 0.38)); // 0 → 1 over the first 0.38 s
  const settle = lerp(0.8, 1, rise); // frame 0 is already 80 % settled: the thumbnail frame is a finished card
  const drift = Math.sin(t * 0.9) * 0.4;
  const push = eIn(ramp(t, A.free - 0.42, A.free + 0.02));
  const blur = push * 9;
  const fade = 1 - push * 0.94;
  const struck = eOut(ramp(t, A.free - 0.8, A.free - 0.52));
  const pulse = Math.sin(ramp(t, A.free - 0.55, A.free - 0.22) * Math.PI); // hump on "completely": 0 → 1 → 0
  const ringP = ramp(t, A.free - 0.55, A.free - 0.15); // one thin ring breathes out of the chip with it

  /** everything that is not the $0 blurs and drops out as the camera arrives on the chip. */
  const away = { filter: `blur(${blur}px)`, opacity: fade } as React.CSSProperties;

  const tagPop = (at: number): React.CSSProperties => ({ display: "inline-flex", transformOrigin: "0 50%", transform: `scale(${clamp(pop(t, at, 0.3), 0, 1.25)})` });

  return (
    <div
      style={{
        ...fill,
        transformOrigin: `${CHIP_CX}px ${CHIP_CY}px`,
        transform: `translate(${(540 - CHIP_CX) * push}px, ${(960 - CHIP_CY) * push + (1 - settle) * 26}px) scale(${lerp(1, 2.7, push)})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: CL,
          top: CT,
          transformOrigin: "50% 30%",
          transform: `rotate(${lerp(0.8, -1.6, rise) + drift}deg)`,
        }}
      >
          {/* the word that sells it, pinned on the card from frame 0 (the cover must say FREE) */}
          <div style={{ position: "absolute", left: 596, top: -96, zIndex: 2, transform: `rotate(${5 - drift * 0.6}deg)`, transformOrigin: "10% 100%" }}>
            <div style={{ background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 20, padding: "8px 32px 12px", boxShadow: "0 22px 44px -18px rgba(151,83,60,.55)", textAlign: "center" }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 74, lineHeight: 0.95, letterSpacing: "-0.045em", color: C.ink }}>FREE</div>
              <div style={{ fontFamily: MONO, fontSize: 22, color: C.ink, opacity: 0.78, marginTop: 3, whiteSpace: "nowrap" }}>6 months</div>
            </div>
          </div>

          <Card w={CW}>
            <Bar title="claude.com/pricing" />
            <div style={{ padding: `${PADT}px ${PADX}px 52px` }}>
              {/* 1 · identity */}
              <div style={{ ...away, display: "flex", alignItems: "center", gap: 20, height: ROW1_H }}>
                <ClaudeMark size={84} />
                <span style={{ fontFamily: DISPLAY, fontSize: 66, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, color: C.ink }}>Claude Ultra</span>
                <span style={{ marginLeft: "auto", display: "inline-flex", transformOrigin: "100% 50%", transform: `scale(${clamp(pop(t, 0.36, 0.3), 0, 1.2)})` }}>
                  <Tag text="top plan" kind="salmon" />
                </span>
              </div>

              {/* 2 · sub */}
              <div style={{ ...away, marginTop: 8, height: 34, fontFamily: MONO, fontSize: 26, color: C.sub }}>anthropic's top individual plan</div>

              {/* 3 · price: $200 struck out → $0 (the chip the camera ends on, never blurred) */}
              <div style={{ position: "relative", display: "flex", alignItems: "center", height: PRICE_H, marginTop: PRICE_MT }}>
                <div style={{ ...away, display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                    <span style={{ position: "relative", display: "inline-block", fontFamily: DISPLAY, fontSize: 92, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, color: C.ink }}>
                      $200
                      <span style={{ position: "absolute", left: -8, right: -8, top: "50%", height: 12, marginTop: -6, borderRadius: 6, background: C.peach, transformOrigin: "0 50%", transform: `scaleX(${struck})` }} />
                    </span>
                    <span style={{ fontFamily: MONO, fontSize: 28, color: C.sub }}>/ month</span>
                  </div>
                  <svg width={132} height={52} viewBox="0 0 132 52" style={{ marginLeft: 10, flex: "none" }}>
                    <path d="M2 26 H104" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
                    <path d="M84 8 L110 26 L84 44" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div style={{ position: "relative", marginLeft: "auto", width: CHIP_W, height: CHIP_H, flex: "none" }}>
                  {/* the chip is the answer already — it does not appear late, it reacts on "completely" */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 24,
                      border: `3px solid ${C.peachLn}`,
                      opacity: Math.sin(ringP * Math.PI) * 0.5,
                      transform: `scale(${1 + ringP * 0.2})`,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 24,
                      background: C.peach,
                      display: "grid",
                      placeItems: "center",
                      transform: `scale(${(1 + 0.1 * pulse) * lerp(1, 1.04, push)}) rotate(${-2 * pulse}deg)`,
                      boxShadow: "0 22px 36px -20px rgba(151,83,60,.55)",
                    }}
                  >
                    <span style={{ fontFamily: DISPLAY, fontSize: 150, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 1, color: C.ink }}>$0</span>
                  </div>
                </div>
              </div>

              {/* 4 · six months: empty slots from frame 0, filled by the salmon tiles on "six" */}
              <div style={{ ...away, display: "flex", gap: 10, height: 104, marginTop: 28 }}>
                {MONTHS.map((m, i) => {
                  const at = A.six + i * 0.06;
                  const p = pop(t, at, 0.3);
                  const filled = clamp(ramp(t, at, at + 0.18) * 1.8);
                  return (
                    <div
                      key={m}
                      style={{
                        position: "relative",
                        flex: 1,
                        height: 104,
                        boxSizing: "border-box",
                        borderRadius: 16,
                        background: C.soft,
                        border: `1px solid ${C.cardLine}`,
                        display: "grid",
                        placeItems: "center",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: "linear-gradient(160deg,#F4A884,#E0875F)",
                          transform: `scale(${lerp(0.55, 1, p)})`,
                          opacity: clamp(ramp(t, at, at + 0.12) * 4),
                        }}
                      />
                      <span style={{ position: "relative", fontFamily: MONO, fontSize: 22, fontWeight: 500, letterSpacing: "0.08em", color: mix(C.lead, C.ink, filled), opacity: lerp(1, 0.8, filled) }}>{m}</span>
                      {i === 5 ? (
                        <span
                          style={{
                            position: "absolute",
                            right: 8,
                            top: 8,
                            width: 32,
                            height: 32,
                            borderRadius: 10,
                            background: C.ink,
                            color: C.cream,
                            display: "grid",
                            placeItems: "center",
                            fontFamily: MONO,
                            fontSize: 22,
                            fontWeight: 600,
                            transform: `scale(${clamp(pop(t, A.six + 0.46, 0.3), 0, 1.2)})`,
                          }}
                        >
                          6
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* 5 · qualifiers */}
              <div style={{ ...away, marginTop: 26 }}>
                <div style={{ display: "flex", gap: 12 }}>
                  <span style={tagPop(A.six + 0.44)}>
                    <Tag text="6 months · $1,200 value ✓" kind="green" size={24} />
                  </span>
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                  <span style={tagPop(A.six + 0.54)}>
                    <Tag text="Claude for Open Source" size={24} />
                  </span>
                  <span style={tagPop(A.six + 0.62)}>
                    <Tag text="approved applicants only" size={24} />
                  </span>
                </div>
              </div>

              {/* 6 · footnote */}
              <div style={{ ...away, marginTop: 18, fontFamily: MONO, fontSize: 22, color: C.sub }}>claude.com/contact-sales/claude-for-oss</div>
            </div>
          </Card>
        </div>
    </div>
  );
};
