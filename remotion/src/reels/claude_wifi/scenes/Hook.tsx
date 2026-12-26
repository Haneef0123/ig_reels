import React from "react";
import { C, DISPLAY, MONO, clamp, eIn, eOut, fill, lerp, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { A, ws } from "../script";
import { Gauge, MeterBar, WifiGlyph } from "../ui_wifi";

/**
 * 1 · THE HOOK — "fix your slow Wi-Fi" — the speed-test card, 9 Mbps.
 *
 * The card is already on screen at frame 0 (the cover), tilted −1.2° and breathing ±0.35°. Inside: the live dial
 * (needle drops to 9 on "Wi-Fi"), three app rows that appear on "your / slow / Wi-Fi", and the `before · 9 Mbps`
 * line once the dial has landed. Out: the card is pushed INTO the gauge (scale 2.4 about its centre, fading) while
 * the salmon poster of scene 2 grows — one continuous push, no cut.
 */

const L = 90,
  T = 660,
  W = 900;
const PAD = 40,
  HEAD_H = 46,
  GAP1 = 14,
  GAUGE = 430;
/** The gauge centre in stage px — the push ends here, and the salmon poster grows from the same point. */
const GX = 540;
const GY = T + 2 + PAD + HEAD_H + GAP1 + GAUGE / 2; // 971

const ROWS = [
  { name: "Streaming 4K", level: 0.68, value: "6.2", at: -0.45 },
  { name: "Cloud backup", level: 0.34, value: "3.1", at: -0.32 },
  { name: "Downloads", level: 0.26, value: "2.4", at: -0.2 },
];

export const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0 || t > A.ten + 0.06) return null;

  const enter = eOut(ramp(t, -0.5, 0.35)); // frame 0 is already 93 % settled: a finished card on the cover
  const push = eIn(ramp(t, A.ten - 0.32, A.ten - 0.04)); // the camera goes through the dial
  const drift = Math.sin(t * 1.05) * 0.35;

  return (
    <div style={{ ...fill, transformOrigin: `${GX}px ${GY}px`, transform: `scale(${lerp(1, 2.4, push)})`, opacity: clamp(1 - push * 1.25) }}>
      <div
        style={{
          position: "absolute",
          left: L,
          top: T,
          transformOrigin: "50% 30%",
          transform: `translateY(${(1 - enter) * 46}px) scale(${lerp(0.985, 1, enter)}) rotate(${-1.2 + drift}deg)`,
          opacity: clamp(enter * 1.6),
        }}
      >
        <Card w={W} style={{ padding: `${PAD}px ${PAD}px 30px` }}>
          {/* header: wifi + what was measured + the verdict */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, height: HEAD_H }}>
            <WifiGlyph size={44} />
            <span style={{ fontFamily: MONO, fontSize: 25, letterSpacing: "0.02em", color: C.sub }}>speed test · living room</span>
            <span style={{ marginLeft: "auto", display: "inline-flex", transformOrigin: "100% 50%", transform: `scale(${lerp(0.9, 1, eOut(ramp(t, 0.28, 0.56)))})` }}>
              <Tag text="slow" kind="salmon" size={24} />
            </span>
          </div>

          {/* the dial: 9 of 100, landing on "Wi-Fi" */}
          <div style={{ display: "flex", justifyContent: "center", marginTop: GAP1 }}>
            <Gauge size={GAUGE} value={9} max={100} t={t} t0={-0.6} t1={0.2} label="Mbps" />
          </div>

          {/* what is eating the line */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}>
            {ROWS.map((r) => {
              const p = eOut(ramp(t, r.at, r.at + 0.3));
              return (
                <div
                  key={r.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    height: 58,
                    opacity: clamp(p * 2.4),
                    transform: `translateY(${(1 - p) * 14}px)`,
                  }}
                >
                  <span style={{ width: 224, fontFamily: DISPLAY, fontSize: 27, fontWeight: 800, letterSpacing: "-0.02em", color: C.ink }}>{r.name}</span>
                  <MeterBar p={r.level * p} w={500} h={14} />
                  <span style={{ width: 64, textAlign: "right", fontFamily: MONO, fontSize: 22, color: C.sub }}>{r.value}</span>
                </div>
              );
            })}
          </div>

          {/* the receipt */}
          <div style={{ marginTop: 14, height: 26, fontFamily: MONO, fontSize: 23, color: C.sub, opacity: clamp(ramp(t, ws(6) + 0.18, ws(6) + 0.42) * 2) }}>before · 9 Mbps</div>
        </Card>
      </div>
    </div>
  );
};
