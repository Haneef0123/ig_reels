import React from "react";
import { C, DISPLAY, MONO, PGRAD, SALMON_BG, abs, clamp, eIn, eOut, lerp, ramp } from "../../../theme/lib";
import { Card } from "../../../theme/ui";
import { A } from "../script";
import { Gauge, MeterBar } from "../ui_wifi";

/**
 * SpeedTest — "It runs a speed test, catches every app secretly eating your internet."
 *
 * Two cards arrive past each other (gauge from the left, hogs from the right, overlapping in time) and the whole
 * layer lands out of the magnifier at 1.12 → 1. The dial sweeps 0 → 94 Mbps from A.speed + 0.2 and stops on
 * `94 · done`; the five hogs fill one per 0.14 s from A.eat, the first tagged `hog`. Out: both cards whip left while
 * the channel chart comes in from the right.
 */

const T = 690;
const H = 620;
const GL = 60;
const GW = 430;
const RL = 520;
const RW = 500;
const OUT = A.neighbor - 0.44;

const HOGS = [
  { name: "Streaming 4K", pct: 62, hog: true },
  { name: "Cloud backup", pct: 41 },
  { name: "Downloads", pct: 28 },
  { name: "Video calls", pct: 22 },
  { name: "Smart TV", pct: 15 },
];

export const SpeedTest: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.speed - 0.34 || t > A.neighbor + 0.02) return null;

  const push = eOut(ramp(t, A.speed - 0.3, A.speed + 0.14));
  const exit = eIn(ramp(t, OUT, A.neighbor - 0.1));
  const inL = eOut(ramp(t, A.speed - 0.26, A.speed + 0.06));
  const inR = eOut(ramp(t, A.speed - 0.3, A.speed + 0.02));

  const doneP = ramp(t, A.speed + 1.32, A.speed + 1.44);

  return (
    <div style={{ ...abs({ inset: 0 }) }}>
      {/* the last of the magnifier, washing out as the cards land */}
      <div style={{ ...abs({ inset: 0 }), background: SALMON_BG, opacity: 0.2 * (1 - push) }} />

      <div style={{ ...abs({ inset: 0 }), transform: `scale(${lerp(1.12, 1, push)})`, transformOrigin: "540px 960px" }}>
        {/* gauge */}
        <div style={{ ...abs({ left: GL, top: T, width: GW }), transform: `translateX(${-(1 - inL) * 1150 - 1300 * exit}px)` }}>
          <Card w={GW} h={H} style={{ overflow: "hidden" }}>
            <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 28, padding: "0 33px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, height: 34 }}>
                <span style={{ width: 12, height: 12, borderRadius: 6, background: doneP > 0.5 ? C.green : C.peach, flex: "none" }} />
                <span style={{ fontFamily: MONO, fontSize: 23, color: C.sub }}>{doneP > 0.5 ? "94 · done" : "speed test · running"}</span>
              </div>
              <Gauge size={360} value={94} max={100} t={t} t0={A.speed + 0.2} t1={A.speed + 1.3} label="Mbps" />
            </div>
          </Card>
        </div>

        {/* hogs */}
        <div style={{ ...abs({ left: RL, top: T, width: RW }), transform: `translateX(${(1 - inR) * 1150 - 1300 * exit}px)` }}>
          <Card w={RW} h={H}>
            <div style={{ padding: "32px 34px 32px" }}>
              <div style={{ height: 44, display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: DISPLAY, fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", color: C.ink }}>what&apos;s eating it</span>
                <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: C.sub }}>example data</span>
              </div>

              <div style={{ marginTop: 16 }}>
                {HOGS.map((h, i) => {
                  const at = A.speed + 0.26 + i * 0.14;
                  const p = ramp(t, at, at + 0.34);
                  const vis = clamp(ramp(t, at - 0.08, at + 0.06) * 2);
                  return (
                    <div key={h.name} style={{ height: 86, paddingBottom: 22, boxSizing: "border-box", opacity: vis, transform: `translateX(${(1 - eOut(vis)) * 18}px)` }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, height: 38 }}>
                        <span style={{ fontFamily: DISPLAY, fontSize: 28, fontWeight: 700, letterSpacing: "-0.01em", color: C.ink }}>{h.name}</span>
                        {h.hog ? (
                          <span
                            style={{
                              background: C.peach,
                              border: `2px solid ${C.peachLn}`,
                              borderRadius: 8,
                              padding: "1px 10px",
                              fontFamily: MONO,
                              fontSize: 22,
                              lineHeight: 1.1,
                              color: C.ink,
                              boxSizing: "border-box",
                              transform: `scale(${clamp(ramp(t, A.speed + 0.44, A.speed + 0.62) * 1.4, 0, 1.15)})`,
                              transformOrigin: "0 50%",
                            }}
                          >
                            hog
                          </span>
                        ) : null}
                        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: C.ink, opacity: clamp(p * 2.5) }}>{h.pct}%</span>
                      </div>
                      <div style={{ marginTop: 10 }}>
                        <MeterBar p={(h.pct / 100) * eOut(p)} w={428} h={16} color={PGRAD} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
