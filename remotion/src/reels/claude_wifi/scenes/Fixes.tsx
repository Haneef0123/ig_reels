import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eBack, eIn, eInOut, eOut, lerp, mix, ramp } from "../../../theme/lib";
import { Card, Cursor, Tag } from "../../../theme/ui";
import { A } from "../script";
import { BigNumber, Check, DashRing, Gauge } from "../ui_wifi";

/**
 * 10 · THE RESULT / THE APPROVAL / THE FIX — "Mine found 23 fixes. Then it asked before touching anything.
 * It fixed every single one, ran the speed test again, and boom."
 *
 * ONE card (940 × 760 at 70, 610) carries three beats so the result never re-cuts:
 *   a. RESULT   A.fixes → A.ask      a 420 dash ring sweeps to full while 23 counts up inside it;
 *   b. APPROVAL A.ask → A.fixed      a 640 dialog slides over the card's lower half, the cursor presses Approve,
 *                                    and the dialog flips to a green "approved · all 23" chip;
 *   c. FIXED    A.fixed → A.boom     ring turns green (23/23), five fix rows tick, a 220 gauge re-runs at A.again.
 * Out at A.boom − 0.3: the card scales ×2.6 about the small gauge and sinks into the dark 2× beat.
 */

const IN = A.fixes - 0.34;
const OUT = A.boom - 0.32;

const CARD_X = 70;
const CARD_Y = 610;
const CARD_W = 940;
const CARD_H = 760;
const RING = 420;

const DLG_X = 220;
const DLG_Y = 1040;
const DLG_W = 640;
const DLG_H = 330;

/** The Approve button centre on the canvas — also where the card's exit push aims (local 728, 530). */
const PRESS = A.ask + 0.95;
const BTN = { x: 708, y: 1260 };

const FIX_ROWS = ["channel 6", "band split", "WMM on", "DNS set", "firmware 1.14"];

export const Fixes: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN || t > OUT) return null;

  const enter = eOut(ramp(t, IN, IN + 0.3)); // rises from below, no fade-in of paper
  const push = eIn(ramp(t, A.boom - 0.56, A.boom - 0.34)); // ×2.6 into the gauge, gone before the cut to dark
  const sink = eIn(ramp(t, A.boom - 0.28, A.boom - 0.01)); // and the frame goes to black

  /* ---- a. result ------------------------------------------------------- */
  const sweep = eOut(ramp(t, A.fixes + 0.08, A.fixes + 0.7)); // ring + count in the same window
  const n = Math.round(23 * sweep);

  /* ---- b. approval ----------------------------------------------------- */
  const dIn = eOut(ramp(t, A.ask - 0.06, A.ask + 0.26));
  const dOut = eIn(ramp(t, A.fixed, A.fixed + 0.22));
  const flip = eOut(ramp(t, PRESS + 0.06, PRESS + 0.24)); // dialog → green chip
  const curIn = ramp(t, A.ask + 0.2, A.ask + 0.34);
  const curMove = eInOut(ramp(t, A.ask + 0.16, PRESS));
  const cursor = { x: lerp(1010, BTN.x, curMove), y: lerp(1520, BTN.y, curMove) };
  const pressScale = 1 - Math.sin(clamp(ramp(t, PRESS - 0.05, PRESS + 0.1)) * Math.PI) * 0.16;

  /* ---- c. fixed -------------------------------------------------------- */
  const morph = eInOut(ramp(t, A.fixed, A.fixed + 0.34)); // ring shrinks a step left, rows take the right column
  const swap = eOut(ramp(t, A.fixed + 0.02, A.fixed + 0.3)); // 23 → green 23/23
  const ringX = lerp(260, 30, morph);
  const ringY = lerp(110, 84, morph);
  const ringColor = mix(C.peach, C.green, swap);
  const gaugeIn = ramp(t, A.again + 0.02, A.again + 0.26);

  return (
    <>
      <div
        style={{
          ...abs({ left: CARD_X, top: CARD_Y }),
          transformOrigin: "728px 530px", // the small gauge's centre
          transform: `translateY(${(1 - enter) * 560}px) scale(${lerp(0.95, 1, enter) * (1 + 1.6 * push)})`,
          opacity: clamp(enter * 1.5) * clamp(1 - push * 1.15),
        }}
      >
        <Card w={CARD_W} style={{ height: CARD_H, padding: 0 }}>
          {/* header */}
          <div style={{ ...abs({ left: 32, top: 24, right: 32 }), display: "flex", alignItems: "center", gap: 12, height: 40 }}>
            <span style={{ width: 12, height: 12, background: C.peach, flex: "none" }} />
            <span style={{ fontFamily: MONO, fontSize: 24, color: C.sub, letterSpacing: "0.04em", whiteSpace: "nowrap" }}>router audit · done</span>
          </div>

          {/* the ring: result counter, then the green 23/23 */}
          <div style={{ ...abs({ left: ringX, top: ringY, width: RING, height: RING }) }}>
            {/* a soft green wash so the ring reads as "done", not just "wireframe" */}
            <div style={{ ...abs({ inset: 34 }), borderRadius: "50%", background: `radial-gradient(closest-side,${C.greenBg},rgba(232,245,234,0))`, opacity: swap * 0.9 }} />
            <DashRing size={RING} p={sweep} color={ringColor} width={22}>
              <div style={{ position: "relative", width: RING, height: RING, display: "grid", placeItems: "center" }}>
                <div
                  style={{
                    ...abs({ inset: 0 }),
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: 1 - swap,
                    transform: `scale(${lerp(1, 0.86, swap)})`,
                  }}
                >
                  <BigNumber size={190}>{n}</BigNumber>
                  <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 40, color: C.peachInk, marginTop: 2 }}>fixes</div>
                </div>
                <div
                  style={{
                    ...abs({ inset: 0 }),
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: clamp(swap * 2),
                    transform: `scale(${lerp(0.78, 1, eBack(swap))})`,
                  }}
                >
                  <BigNumber size={118} color={C.greenT}>
                    23/23
                  </BigNumber>
                  <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.16em", color: C.greenT, marginTop: 8 }}>FIXED</div>
                </div>
                {/* the fill: already full from the sweep; the swap is the colour + the number */}
              </div>
            </DashRing>
          </div>

          {/* five fixes, ticking in the right column */}
          {FIX_ROWS.map((f, i) => {
            const at = A.fixed + 0.05 + i * 0.12;
            const vis = eOut(ramp(t, at - 0.06, at + 0.12));
            const tick = clamp(ramp(t, at, at + 0.24));
            return (
              <div
                key={f}
                style={{
                  ...abs({ left: 466, top: 96 + i * 62, width: 444, height: 52 }),
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "0 14px",
                  borderRadius: 14,
                  background: C.soft,
                  opacity: clamp(vis * 1.6),
                  transform: `translateY(${(1 - vis) * 16}px)`,
                }}
              >
                <span style={{ width: 8, height: 8, background: C.peachLn, flex: "none" }} />
                <span style={{ flex: 1, fontFamily: MONO, fontSize: 24, color: C.ink, whiteSpace: "nowrap" }}>{f}</span>
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    background: mix("#EFECE7", C.greenBg, tick),
                    display: "grid",
                    placeItems: "center",
                    flex: "none",
                    transform: `scale(${eBack(tick)})`,
                  }}
                >
                  <Check size={18} />
                </span>
              </div>
            );
          })}

          {/* the second run, landing 94 just before the push-in dives into it */}
          <div style={{ ...abs({ left: 618, top: 420, width: 220 }), opacity: clamp(gaugeIn * 2) }}>
            <Gauge size={220} value={94} max={100} t={t} t0={A.again + 0.2} t1={Math.min(A.doubled - 0.2, A.boom - 0.14)} label="" />
            <div style={{ marginTop: 6, textAlign: "center", fontFamily: MONO, fontSize: 22, color: C.sub, whiteSpace: "nowrap" }}>again · 94 Mbps</div>
          </div>

          {/* example-data tag — steps aside while the dialog is over the card */}
          <div style={{ ...abs({ left: 32, bottom: 24 }), opacity: 1 - dIn * (1 - clamp(ramp(t, A.fixed + 0.18, A.fixed + 0.34))) }}>
            <Tag text="my run · example data" size={22} />
          </div>
        </Card>
      </div>

      {/* b. the approval dialog rides over the card's lower half */}
      {t < A.fixed + 0.34 ? (
        <div
          style={{
            ...abs({ left: DLG_X, top: DLG_Y, width: DLG_W, height: DLG_H }),
            transform: `translateY(${(1 - dIn) * 280 + dOut * 300}px)`,
            opacity: clamp(dIn * 1.8) * (1 - dOut),
          }}
        >
          <Card w={DLG_W} style={{ height: lerp(DLG_H, 168, flip), padding: 0, borderColor: mix(C.cardLine, "#BFE3C6", flip) }}>
            <div style={{ padding: "28px 32px 0", opacity: 1 - flip, transform: `scale(${1 - 0.03 * flip})`, transformOrigin: "50% 0" }}>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 36, letterSpacing: "-0.02em", color: C.ink }}>Approve all 23 fixes?</div>
              <div style={{ marginTop: 12, fontFamily: MONO, fontSize: 22, color: C.sub, whiteSpace: "nowrap" }}>Claude will change: channel, band, WMM</div>
              <div style={{ ...abs({ left: 32, right: 32, top: 186, height: 68 }), display: "flex", gap: 16 }}>
                <div
                  style={{
                    flex: 1,
                    borderRadius: 34,
                    background: C.soft,
                    border: `2px solid ${C.cardLine}`,
                    display: "grid",
                    placeItems: "center",
                    fontFamily: DISPLAY,
                    fontWeight: 700,
                    fontSize: 30,
                    color: C.sub,
                  }}
                >
                  Later
                </div>
                <div
                  style={{
                    width: 240,
                    borderRadius: 34,
                    background: C.peach,
                    border: `2px solid ${C.peachLn}`,
                    display: "grid",
                    placeItems: "center",
                    fontFamily: DISPLAY,
                    fontWeight: 800,
                    fontSize: 30,
                    color: C.ink,
                  }}
                >
                  Approve
                </div>
              </div>
            </div>

            {/* the flip: one green chip */}
            <div
              style={{
                ...abs({ inset: 0 }),
                display: "grid",
                placeItems: "center",
                opacity: clamp(flip * 2),
                transform: `scale(${lerp(0.72, 1, eBack(flip))})`,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  background: C.greenBg,
                  border: "2px solid #BFE3C6",
                  borderRadius: 40,
                  padding: "18px 34px",
                  fontFamily: MONO,
                  fontSize: 30,
                  color: C.greenT,
                  whiteSpace: "nowrap",
                }}
              >
                <Check size={30} /> approved · all 23
              </span>
            </div>
          </Card>
        </div>
      ) : null}

      {/* the cursor: in from the lower right, press on Approve */}
      <div
        style={{
          ...abs({ left: cursor.x - 12, top: cursor.y - 8 }),
          opacity: clamp(curIn * 1.6) * (1 - ramp(t, PRESS + 0.12, PRESS + 0.34)),
          transform: `scale(${pressScale})`,
          transformOrigin: "18px 8px",
        }}
      >
        <Cursor size={62} />
      </div>

    </>
  );
};
