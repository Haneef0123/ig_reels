import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, lerp, ramp } from "../../../theme/lib";
import { Card } from "../../../theme/ui";
import { A } from "../script";

/**
 * Detective — "Then it goes full detective."
 *
 * A settings-audit card: six router values, a salmon scan row sliding down the list over 0.9 s, and a `!` left on
 * every row it passes. A 300 px magnifier sweeps in from the right, drifts diagonally across the card (a translucent
 * lens — it magnifies nothing, that is the joke), then on A.speed it zooms to 6× about its own centre while the card
 * fades, pushing into the speed test.
 */

const L = 80;
const T = 640;
const W = 920;
const ROW_H = 84;
const LIST_H = ROW_H * 6;
/** magnifier box */
const M = 300;

const ROWS: [string, string][] = [
  ["channel 6", "crowded"],
  ["band", "2.4 + 5 GHz"],
  ["WMM", "off"],
  ["DNS", "8.8.8.8"],
  ["guest network", "on"],
  ["firmware", "1.14"],
];

export const Detective: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.detective - 0.36 || t > A.speed + 0.02) return null;

  const enter = eOut(ramp(t, A.detective - 0.36, A.detective + 0.0));
  const out = eIn(ramp(t, A.speed - 0.44, A.speed - 0.1));
  const zoom = eIn(ramp(t, A.speed - 0.44, A.speed - 0.04));

  const head = eOut(ramp(t, A.detective - 0.25, A.detective + 0.01));

  // the scan row: enters above the list, leaves below it, 0.9 s end to end
  const scanP = eInOut(ramp(t, A.detective + 0.3, A.detective + 1.2));
  const scanY = lerp(-ROW_H, LIST_H, scanP);
  const scanOp = ramp(t, A.detective + 0.16, A.detective + 0.3) * (1 - ramp(t, A.detective + 1.3, A.detective + 1.55));

  // magnifier: in from the right, then a slow diagonal drift over the card
  const magIn = eOut(ramp(t, A.detective - 0.3, A.detective + 0.04));
  const drift = eInOut(ramp(t, A.detective - 0.08, A.detective + 1.55));
  const mx = lerp(1180, 790, magIn) + lerp(0, 90, drift) + Math.sin(t * 0.8) * 6;
  const my = lerp(690, 1010, magIn) + lerp(0, 210, drift) + Math.cos(t * 0.65) * 5;
  const ms = lerp(1.7, 1, magIn) * lerp(1, 6, zoom);

  return (
    <div style={{ ...abs({ inset: 0 }) }}>
      <div
        style={{
          ...abs({ left: L, top: T, width: W }),
          transform: `translateY(${(1 - enter) * 70}px) scale(${lerp(1.03, 1, enter)})`,
          transformOrigin: "50% 30%",
          opacity: clamp(ramp(t, A.detective - 0.3, A.detective - 0.14) * 1.8) * (1 - out),
        }}
      >
        <Card w={W} style={{ padding: "32px 44px 34px" }}>
          {/* header */}
          <div style={{ display: "flex", alignItems: "center", height: 52, opacity: clamp(head * 2), transform: `translateY(${(1 - head) * 10}px)` }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 40, fontWeight: 800, letterSpacing: "-0.035em", color: C.ink }}>router settings</span>
            <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 24, color: C.sub }}>42 checks · recreated</span>
          </div>

          <div style={{ height: 2, background: "#EFECE7", margin: "22px 0 8px", opacity: clamp(head * 2) }} />

          {/* the audit list */}
          <div style={{ position: "relative", height: LIST_H, overflow: "hidden" }}>
            {/* scanner */}
            <div
              style={{
                position: "absolute",
                left: -4,
                right: -4,
                top: scanY,
                height: ROW_H,
                borderRadius: 18,
                background: "linear-gradient(90deg,rgba(244,168,132,.30),rgba(244,168,132,.08))",
                border: "2px solid rgba(224,135,95,.45)",
                boxSizing: "border-box",
                opacity: scanOp,
              }}
            />

            {ROWS.map(([label, value], i) => {
              const rowTop = i * ROW_H;
              const p = ramp(t, A.detective - 0.15 + i * 0.05, A.detective - 0.15 + i * 0.05 + 0.22);
              const mark = ramp(scanY, rowTop + 18, rowTop + 62);
              return (
                <div
                  key={label}
                  style={{
                    position: "relative",
                    height: ROW_H,
                    display: "flex",
                    alignItems: "center",
                    padding: "0 20px",
                    boxSizing: "border-box",
                    opacity: clamp(p * 2.2),
                    transform: `translateX(${(1 - eOut(p)) * 24}px)`,
                  }}
                >
                  <span style={{ width: 286, flex: "none", fontFamily: DISPLAY, fontSize: 30, fontWeight: 600, letterSpacing: "-0.01em", color: C.ink }}>{label}</span>
                  <span style={{ width: 24, flex: "none", fontFamily: MONO, fontSize: 24, color: C.lead }}>·</span>
                  <span style={{ fontFamily: MONO, fontSize: 25, color: C.sub, flex: 1 }}>{value}</span>
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      flex: "none",
                      borderRadius: 10,
                      background: C.peach,
                      border: `2px solid ${C.peachLn}`,
                      color: C.ink,
                      fontFamily: MONO,
                      fontSize: 22,
                      fontWeight: 600,
                      display: "grid",
                      placeItems: "center",
                      boxSizing: "border-box",
                      opacity: clamp(mark * 2.5),
                      transform: `scale(${0.55 + 0.45 * mark + 0.3 * Math.sin(mark * Math.PI)})`,
                    }}
                  >
                    !
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* magnifier — drifts, then pushes the frame into the speed test */}
      <div
        style={{
          ...abs({ left: 0, top: 0 }),
          transform: `translate(${mx}px, ${my}px) scale(${ms})`,
          transformOrigin: "50% 50%",
          opacity: 1 - clamp(zoom * 1.4),
        }}
      >
        <svg width={M} height={M} viewBox="0 0 300 300" style={{ display: "block", filter: "drop-shadow(0 20px 30px rgba(151,83,60,.28))" }}>
          <line x1={214} y1={214} x2={282} y2={282} stroke={C.peachLn} strokeWidth={26} strokeLinecap="round" />
          <circle cx={150} cy={150} r={106} fill="rgba(244,168,132,.18)" stroke={C.peachLn} strokeWidth={12} />
          <circle cx={150} cy={150} r={97} fill="none" stroke="rgba(255,255,255,.82)" strokeWidth={3} />
          <path d="M 82 116 A 96 96 0 0 1 168 54" fill="none" stroke="rgba(255,255,255,.9)" strokeWidth={11} strokeLinecap="round" />
          <path d="M 220 182 A 96 96 0 0 1 182 220" fill="none" stroke="rgba(224,135,95,.40)" strokeWidth={16} strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
