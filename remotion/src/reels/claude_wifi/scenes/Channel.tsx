import React from "react";
import { C, DISPLAY, MONO, PGRAD, abs, clamp, eIn, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Pill, Tag } from "../../../theme/ui";
import { A } from "../script";

/**
 * Channel — "…and even checks if your neighbor's Wi-Fi is crowding the same channel as yours."
 *
 * A congestion chart: eleven 2.4 GHz channels, four neighbour networks drawn 0.08 s apart, then YOUR network pops
 * as a salmon cluster on channel 6 with a `yours` label. On A.channel a salmon callout wraps that slot, then
 * `switch to 6` and a green `channel 6 · clearer ✓` land together. Out: every bar collapses into the chart's centre
 * and fades, so the 23 ring of the next scene can grow out of that exact point.
 */

const L = 60;
const T = 620;
const W = 960;
const PAD = 40;
const INNER = W - 4 - PAD * 2; // 876
const CH_H = 400;
const BASE_H = 340; // tallest bar
const SLOT = INNER / 11;
const NB_W = 92;

const NBARS = [
  { ch: 2, h: 0.5 },
  { ch: 5, h: 0.64 },
  { ch: 6, h: 0.82 },
  { ch: 9, h: 0.44 },
];

const YOURS = [0.56, 0.9, 0.66];

export const Channel: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.neighbor - 0.34 || t > A.fixes + 0.02) return null;

  const enter = eOut(ramp(t, A.neighbor - 0.3, A.neighbor + 0.04));
  const col = eIn(ramp(t, A.fixes - 0.3, A.fixes - 0.1));
  const fade = 1 - eIn(ramp(t, A.fixes - 0.42, A.fixes - 0.1));

  const yoursAt = A.neighbor - 0.06;
  const yours = eOut(ramp(t, yoursAt, yoursAt + 0.34));
  const yoursPop = pop(t, yoursAt, 0.32);

  const callout = pop(t, A.channel, 0.34);
  const pill = pop(t, A.channel + 0.3, 0.32);
  const chip = pop(t, A.channel + 0.6, 0.32);

  /** every bar collapses toward the chart centre on exit */
  const collapse = (cx: number): React.CSSProperties => ({
    transform: `translateX(${(INNER / 2 - cx) * col}px) scaleY(${lerp(1, 0.05, col)})`,
    transformOrigin: "50% 100%",
  });

  const clusterW = 13 * 3 + 5 * 2;
  const clusterL = SLOT * 5 + (SLOT - clusterW) / 2;
  const clusterCX = clusterL + clusterW / 2;

  return (
    <div
      style={{
        ...abs({ left: L, top: T, width: W }),
        transform: `translateX(${(1 - enter) * 1250}px)`,
        opacity: clamp(ramp(t, A.neighbor - 0.3, A.neighbor - 0.14) * 1.8) * fade,
      }}
    >
      <Card w={W} style={{ padding: `30px ${PAD}px 34px` }}>
        {/* header */}
        <div style={{ display: "flex", alignItems: "center", height: 44 }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 40, fontWeight: 800, letterSpacing: "-0.035em", color: C.ink }}>2.4 GHz · channels 1–11</span>
          <span
            style={{
              marginLeft: "auto",
              display: "inline-flex",
              transform: `scale(${clamp(pop(t, A.neighbor + 0.42, 0.3), 0, 1.2)})`,
              transformOrigin: "100% 50%",
              opacity: clamp(ramp(t, A.neighbor + 0.42, A.neighbor + 0.54) * 3),
            }}
          >
            <Tag text="4 nearby · example data" size={22} />
          </span>
        </div>

        {/* chart */}
        <div style={{ position: "relative", width: INNER, height: CH_H, marginTop: 26 }}>
          {/* faint grid */}
          {[0.25, 0.5, 0.75].map((g) => (
            <div key={g} style={{ ...abs({ left: 0, right: 0, top: CH_H * g }), height: 1, background: "#EFECE7" }} />
          ))}

          {/* the channel-6 slot, called out on "channel" */}
          <div
            style={{
              ...abs({ left: SLOT * 5 - 2, top: CH_H - BASE_H - 8, width: SLOT + 4, height: BASE_H + 8 }),
              borderRadius: 16,
              border: "3px solid rgba(224,135,95,.55)",
              background: "rgba(244,168,132,.10)",
              boxSizing: "border-box",
              opacity: clamp(callout * 3),
              transform: `scale(${lerp(0.9, 1, clamp(callout, 0, 1))})`,
              transformOrigin: "50% 100%",
            }}
          />

          {/* neighbours */}
          {NBARS.map((b, i) => {
            const at = A.neighbor - 0.22 + i * 0.05;
            const p = eOut(ramp(t, at, at + 0.3));
            const cx = SLOT * (b.ch - 1) + SLOT / 2;
            const dim = b.ch === 6 ? lerp(1, 0.62, ramp(t, A.channel + 0.6, A.channel + 0.9)) : 1;
            return (
              <div
                key={b.ch}
                style={{
                  ...abs({ left: cx - NB_W / 2, bottom: 0, width: NB_W, height: BASE_H * b.h * p }),
                  borderRadius: "14px 14px 0 0",
                  background: "rgba(110,107,100,.16)",
                  border: "2px solid rgba(110,107,100,.30)",
                  borderBottom: "none",
                  boxSizing: "border-box",
                  opacity: p * dim,
                  ...collapse(cx),
                }}
              />
            );
          })}

          {/* yours — a salmon cluster on channel 6 */}
          <div style={{ ...abs({ left: clusterL, bottom: 0, width: clusterW, height: BASE_H }), opacity: clamp(yours * 3), ...collapse(clusterCX) }}>
            {YOURS.map((h, i) => (
              <div
                key={i}
                style={{
                  ...abs({ left: i * 18, bottom: 0, width: 13, height: BASE_H * h * clamp(yoursPop, 0, 1.4) }),
                  borderRadius: "5px 5px 0 0",
                  background: PGRAD,
                  boxSizing: "border-box",
                }}
              />
            ))}
          </div>

          {/* the label that names it */}
          <div
            style={{
              ...abs({ left: clusterCX - 46, top: CH_H - BASE_H * 0.9 - 46 }),
              opacity: clamp(yours * 3) * (1 - clamp(col * 1.4)),
              transform: `scale(${clamp(pop(t, yoursAt + 0.12, 0.3), 0, 1.15)})`,
              transformOrigin: "50% 100%",
            }}
          >
            <span style={{ display: "inline-flex", background: C.peach, border: `2px solid ${C.peachLn}`, borderRadius: 12, padding: "3px 14px", fontFamily: MONO, fontSize: 22, color: C.ink, whiteSpace: "nowrap" }}>yours</span>
          </div>
        </div>

        {/* x axis */}
        <div style={{ display: "flex", width: INNER, marginTop: 10, opacity: 1 - clamp(col * 1.4) }}>
          {Array.from({ length: 11 }, (_, i) => (
            <div key={i} style={{ flex: 1, textAlign: "center", fontFamily: MONO, fontSize: 22, color: C.sub }}>{i + 1}</div>
          ))}
        </div>

        {/* the recommendation */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, height: 58, marginTop: 26 }}>
          <span
            style={{
              display: "inline-flex",
              transform: `scale(${clamp(pill, 0, 1.2)})`,
              transformOrigin: "0 50%",
              opacity: clamp(pill * 3),
            }}
          >
            <Pill text="switch to 6" size={26} />
          </span>
          <span
            style={{
              display: "inline-flex",
              transform: `scale(${clamp(chip, 0, 1.2)})`,
              transformOrigin: "0 50%",
              opacity: clamp(chip * 3),
            }}
          >
            <Tag text="channel 6 · clearer ✓" kind="green" size={24} />
          </span>
        </div>
      </Card>
    </div>
  );
};
