import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eIn, eOut, fill, lerp, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { A, ws } from "../script";

/**
 * 1 · THE CLOCK — "So you have three days." (words 0–4). The cover: frame 0 is already ~93 % settled.
 * White card "UNLIMITED · ON CLAUDE", a giant 3 + days that slams on "three" (ws 3), and three dark HRS/MIN/SEC tiles
 * counting down live from 72:00:00 (one tick per real second, pure function of t). Out: fly-up at A.gen.
 */

const L = 70,
  T = 668,
  CW = 940;

const pad = (n: number) => String(n).padStart(2, "0");

export const Clock: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.gen + 0.05) return null;

  const enter = eOut(ramp(t, -0.5, 0.35));
  const out = eIn(ramp(t, A.gen - 0.36, A.gen - 0.02));
  const drift = Math.sin(t * 0.9) * 0.35;

  // the slam: the 3 jumps to 1.45 on "three" and lands with eOut
  const sl = ramp(t, ws(3) - 0.05, ws(3) + 0.2);
  const slam = sl > 0 ? lerp(1.45, 1, eOut(sl)) : 1;

  // live countdown from 72:00:00
  const left = 72 * 3600 - Math.floor(Math.max(0, t));
  const tick = t >= 1 ? eOut(ramp(t - Math.floor(t), 0, 0.18)) : 1; // the changed digits drop in
  const hms = (s: number) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60];
  const vals = hms(left);
  const prev = hms(left + 1);
  const changed = vals.map((v, i) => v !== prev[i]);

  return (
    <div style={{ ...fill, transform: `translateY(${-1500 * out}px)`, opacity: clamp(1 - out * 4) }}>
      <div
        style={{
          ...abs({ left: L, top: T }),
          transformOrigin: "50% 30%",
          transform: `translateY(${(1 - enter) * 46}px) scale(${lerp(0.985, 1, enter)}) rotate(${1.2 + drift}deg)`,
          opacity: clamp(enter * 1.6),
        }}
      >
        <Card w={CW} style={{ padding: "52px 56px 56px" }}>
          <div style={{ fontFamily: MONO, fontSize: 30, letterSpacing: "0.14em", color: C.lead }}>UNLIMITED · ON CLAUDE</div>

          <div style={{ display: "flex", alignItems: "flex-end", gap: 28, marginTop: 16, height: 300 }}>
            <span
              style={{
                display: "inline-block",
                fontFamily: DISPLAY,
                fontSize: 360,
                fontWeight: 800,
                letterSpacing: "-0.06em",
                lineHeight: 0.82,
                color: C.ink,
                transformOrigin: "50% 80%",
                transform: `scale(${slam})`,
              }}
            >
              3
            </span>
            <span style={{ fontFamily: DISPLAY, fontSize: 130, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, paddingBottom: 10, color: C.ink }}>days</span>
          </div>

          <div style={{ display: "flex", gap: 20, marginTop: 44 }}>
            {vals.map((v, i) => {
              const k = changed[i] && t >= 1 ? tick : 1;
              return (
                <div key={i} style={{ flex: 1, textAlign: "center", background: C.ink, borderRadius: 20, padding: "22px 0 18px", overflow: "hidden" }}>
                  <div style={{ fontFamily: MONO, fontSize: 104, fontWeight: 700, lineHeight: 1.1, color: C.peach, transform: `translateY(${(1 - k) * -34}px)`, opacity: clamp(k * 1.6) }}>{pad(v)}</div>
                  <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.2em", color: C.lead, marginTop: 4 }}>{["HRS", "MIN", "SEC"][i]}</div>
                </div>
              );
            })}
          </div>

          <div style={{ height: 2, background: C.soft, margin: "40px 0 30px" }} />

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Tag text="unlimited" kind="green" size={30} />
            <Tag text="images" size={30} />
            <Tag text="videos" size={30} />
            <Tag text="on Claude" size={30} />
          </div>
        </Card>
      </div>
    </div>
  );
};

/** The rise at t=0 is in script cues(). One tick per countdown second while the card is up; pop on the 3; whoosh out. */
export const clockCues = (): Cue[] => [
  ...Array.from({ length: Math.max(0, Math.floor(A.gen - 0.4)) }, (_, i) => ({ t: i + 1, sfx: "type_tick", vol: 0.14, len: 0.2 })),
  { t: ws(3) - 0.05, sfx: "pop", vol: 0.36 },
  { t: A.gen - 0.36, sfx: "whoosh_fast", vol: 0.44 },
];
