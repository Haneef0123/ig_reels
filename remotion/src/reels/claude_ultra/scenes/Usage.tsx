import React from "react";
import { C, DISPLAY, MONO, PGRAD, abs, clamp, eIn, eOut, fill, mix, pop, ramp } from "../../../theme/lib";
import { Bar, Card, Pill, Tag } from "../../../theme/ui";
import { A } from "../script";

/**
 * Usage — "Way more messages, way more coding, and you'll hit limits way less."
 *
 * Handoff: the Plan card flies up out of frame and this one flies in from below on the same 0.34 s window —
 * one vertical move, no crossfade, and this card is opaque the whole way so it covers the one leaving.
 * Inside: a giant 10×, three usage bars (pro 1× / max 5× / ultra 10×), the two "more …" pills and the weekly
 * limit meter that sits at rest until the beat, then sweeps to 78% and stops. Out: it pushes into the 10× and
 * the faces go near-black so the cut to the dark APPLY beat reads as lights out.
 */

const LEFT = 60;
const TOP = 700;
const CARD_H = 827; // content-box: 86 bar + 731 content + 10 slack → bottom 1531
/** The 10× sits at the card's top-left; the exit pushes into its centre (page ~318, 920 → local ~258, 220). */
const OX = 258;
const OY = 220;

type UsageBar = { label: string; pct: number; value: string; chip?: boolean };

const BARS: UsageBar[] = [
  { label: "pro", pct: 10, value: "1×" },
  { label: "max", pct: 50, value: "5×" },
  { label: "ultra", pct: 100, value: "10×", chip: true },
];

export const Usage: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.way - 0.36 || t > A.simple + 0.05) return null;

  const fly = ramp(t, A.way - 0.36, A.way - 0.02); // constant speed, so it reads as the same whip
  const push = eIn(ramp(t, A.simple - 0.52, A.simple - 0.02));
  const lights = ramp(t, A.simple - 0.46, A.simple - 0.38); // the screen dies in 2-3 frames, the page commits with it

  const barFill = (k: number) => eOut(ramp(t, A.way + 0.04 + k * 0.075, A.way + 0.04 + k * 0.075 + 0.5));
  const msg = pop(t, A.messages - 0.04, 0.3);
  const cod = pop(t, A.coding - 0.04, 0.3);
  const sweep = eOut(ramp(t, A.way + 0.28, A.limits)); // climbs from the card's arrival, then STOPS short on "limits"
  const done = pop(t, A.limits + 0.16, 0.3);
  const note = eOut(ramp(t, A.limits + 0.16, A.limits + 0.44));

  return (
    <div
      style={{
        ...abs({ left: LEFT, top: TOP }),
        transformOrigin: `${OX}px ${OY}px`,
        transform: `translateY(${(1 - fly) * 1220}px) scale(${1 + 0.9 * push})`,
      }}
    >
      <Card w={960} style={{ height: CARD_H, background: mix(C.card, C.darkD, lights), borderColor: mix(C.cardLine, C.darkD, lights) }}>
        <Bar title="Claude · weekly usage" />

        <div style={{ padding: "34px 44px 26px" }}>
          {/* 10× + what it means */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 250, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.78, color: C.ink }}>10×</span>
            <div style={{ paddingBottom: 10 }}>
              <div style={{ fontFamily: MONO, fontSize: 28, color: C.sub, whiteSpace: "nowrap" }}>pro's weekly usage</div>
              <div style={{ marginTop: 10 }}>
                <Tag text="ultra" kind="salmon" size={26} />
              </div>
            </div>
          </div>

          <div style={{ height: 2, background: "#EFECE7", margin: "28px 0 22px" }} />

          {BARS.map((b, k) => {
            const p = barFill(k);
            const chip = pop(t, A.way + 0.04 + 2 * 0.075 + 0.42, 0.3);
            return (
              <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 18, height: 38, marginTop: k === 0 ? 0 : 26 }}>
                <span style={{ width: 120, fontFamily: MONO, fontSize: 28, color: C.sub }}>{b.label}</span>
                <div style={{ width: 560, height: 34, borderRadius: 17, background: C.soft, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${b.pct * p}%`, background: PGRAD, borderRadius: 17 }} />
                </div>
                <div style={{ width: 90, display: "flex", justifyContent: "flex-end" }}>
                  {b.chip ? (
                    <span
                      style={{
                        display: "inline-block",
                        background: C.peach,
                        border: `2px solid ${C.peachLn}`,
                        borderRadius: 10,
                        padding: "3px 12px",
                        fontFamily: MONO,
                        fontSize: 24,
                        color: C.ink,
                        opacity: clamp(chip * 3),
                        transform: `scale(${chip})`,
                        transformOrigin: "100% 50%",
                      }}
                    >
                      10×
                    </span>
                  ) : (
                    <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 600, color: C.ink }}>{b.value}</span>
                  )}
                </div>
              </div>
            );
          })}

          {/* more messages ↑ / more coding ↑ */}
          <div style={{ display: "flex", gap: 28, marginTop: 22, height: 54, alignItems: "center" }}>
            <span style={{ display: "inline-block", opacity: clamp(msg * 3), transform: `scale(${msg})`, transformOrigin: "0 50%" }}>
              <Pill text="more messages ↑" size={26} />
            </span>
            <span style={{ display: "inline-block", opacity: clamp(cod * 3), transform: `scale(${cod})`, transformOrigin: "0 50%" }}>
              <Pill text="more coding ↑" size={26} />
            </span>
          </div>

          {/* weekly limit — sits at rest, then the fill sweeps and stops short */}
          <div
            style={{
              marginTop: 24,
              background: C.card,
              border: "2px solid #EFECE7",
              borderRadius: 20,
              padding: "16px 22px",
              boxShadow: "inset 0 2px 8px rgba(70,58,46,.05)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 48 }}>
              <span style={{ fontFamily: MONO, fontSize: 24, color: C.sub }}>weekly limit</span>
              <span style={{ display: "inline-block", opacity: clamp(done * 3), transform: `scale(${done})`, transformOrigin: "100% 50%" }}>
                <Tag text="limit not hit ✓" kind="green" size={24} />
              </span>
            </div>
            <div style={{ marginTop: 16, width: 620, height: 24, borderRadius: 12, background: C.soft, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${78 * sweep}%`, background: PGRAD }} />
            </div>
            <div style={{ marginTop: note * 12, height: note * 26, overflow: "hidden", opacity: clamp(note * 2), fontSize: 22, fontFamily: MONO, color: C.sub }}>
              verified accounts · 5-hour cap lifted
            </div>
          </div>
        </div>

        {/* lights out: the last 0.2 s run the card's faces toward #1F1B19 */}
        <div style={{ ...fill, background: C.darkD, opacity: lights }} />
      </Card>
    </div>
  );
};
