import React from "react";
import { DarkBg, type Cue } from "../../../theme/kit";
import { C, MONO, PGRAD, abs, clamp, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { A, darkW, ws } from "../script";
import { ArtDuel, Hf } from "../ui_hf";

/**
 * 9 · FILM — the one dark beat. "Number three, make a 4K film scene using Higgsfield Seedance 2.5. If you want to make
 * an AI film in 2026, this is how you start." (words 118–143)
 *
 * Painted in Reel's overlay (outside camera + motion blur), so it carries its own DarkBg (opacity = darkW) and drift.
 * A letterboxed cinema frame (960 × 554 at 60, 700, −1°) grows down from ×1.4 as ShortCmd's push-in lands (A.three).
 * "4K" (122): the salmon 4K pill slams and the "4K · 3840 × 2160" readout lights; "film scene" (123): the blades strike;
 * the sun rises across the beat. "Seedance 2.5" pill pops on 127. "AI film … 2026" (135–138): a render bar fills 0→100%.
 * "this is how you start" (139): the % flips to a salmon "▶ start" pill and the REC dot pulses.
 * Out: content flies up (A.four4 − 0.4 → − 0.1) while the dark fades with darkW.
 */

const FRAME = { x: 60, y: 700, w: 960, h: 554 };
const CREAM_SOFT = "rgba(245,239,234,.72)";

export const Film: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.three - 0.4 || t > A.four4 + 0.05) return null;

  const enter = eOut(ramp(t, A.three - 0.22, A.three + 0.2));
  const out = eIn(ramp(t, A.four4 - 0.4, A.four4 - 0.1));
  const drift = lerp(1, 1.035, ramp(t, A.three, A.four4));

  const k4 = ramp(t, ws(122) - 0.02, ws(122) + 0.2); // slam
  const strike = eIn(ramp(t, ws(123) - 0.1, ws(123) + 0.12));
  const flash = Math.sin(ramp(t, ws(123) + 0.08, ws(123) + 0.3) * Math.PI) * 0.22;
  const sun = eInOut(ramp(t, A.three, A.four4));
  const seed = pop(t, ws(127) - 0.05);
  const ex = pop(t, A.three + 0.12);

  const rowIn = eOut(ramp(t, ws(135) - 0.1, ws(135) + 0.18));
  const prog = eInOut(ramp(t, ws(135), ws(138) + 0.2));
  const startP = pop(t, ws(139) - 0.05);
  const recPulse = 1 + 0.7 * Math.sin(ramp(t, ws(139) - 0.05, ws(139) + 0.35) * Math.PI);
  const recBlink = Math.sin(t * 6) > -0.3 ? 1 : 0.35;

  return (
    <>
      <div style={{ ...fill, opacity: darkW(t) }}>
        <DarkBg t={t} />
      </div>

      <div style={{ ...fill, transform: `translateY(${-1500 * out}px) scale(${drift})`, transformOrigin: "540px 1100px", opacity: clamp(1 - out * 4) }}>
        {/* the cinema frame */}
        <div
          style={{
            ...abs({ left: FRAME.x, top: FRAME.y, width: FRAME.w, height: FRAME.h }),
            borderRadius: 26,
            overflow: "hidden",
            boxShadow: "0 40px 80px -20px rgba(0,0,0,.7)",
            transformOrigin: "540px 300px",
            transform: `scale(${lerp(1.4, 1, enter)}) rotate(${-1 + Math.sin(t * 0.9) * 0.35}deg)`,
            opacity: clamp(enter * 1.6),
          }}
        >
          <div style={{ ...fill, transform: `scale(${lerp(1.0, 1.07, ramp(t, A.three, A.four4))})` }}>
            <ArtDuel w={FRAME.w} h={FRAME.h} strike={strike} sun={sun} />
          </div>
          <div style={{ ...fill, background: C.cream, opacity: flash }} />
          <div style={{ ...abs({ left: 0, right: 0, top: 0, height: 70 }), background: "#000" }} />
          <div style={{ ...abs({ left: 0, right: 0, bottom: 0, height: 70 }), background: "#000" }} />
          <div style={{ ...abs({ left: 30, top: 18 }), display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 24, color: C.peach }}>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: C.peach, opacity: recBlink, transform: `scale(${recPulse})` }} />
            REC
          </div>
          <div style={{ ...abs({ right: 30, top: 18 }), fontFamily: MONO, fontSize: 24, color: CREAM_SOFT, opacity: clamp(k4 * 3) }}>4K · 3840 × 2160</div>
          <div style={{ ...abs({ left: 30, bottom: 20 }), fontFamily: MONO, fontSize: 22, color: CREAM_SOFT, whiteSpace: "nowrap" }}>
            slow-motion katana strike · sunrise · ruined temple
          </div>
        </div>

        {/* pills */}
        <div style={{ ...abs({ left: 0, right: 0, top: 1360 }), display: "flex", justifyContent: "center", gap: 18 }}>
          <span style={{ ...pill, background: C.card, color: C.ink, transform: `scale(${seed})`, opacity: clamp(seed * 3) }}>
            <Hf size={34} /> Seedance 2.5
          </span>
          <span style={{ ...pill, background: C.peach, color: C.ink, transform: `scale(${lerp(1.9, 1, eOut(k4))})`, opacity: clamp(k4 * 3) }}>4K</span>
          <span style={{ ...pill, background: C.dark, color: C.cream, border: "2px solid rgba(245,239,234,.14)", transform: `scale(${ex})`, opacity: clamp(ex * 3) }}>example shot</span>
        </div>

        {/* render bar: "AI film in 2026" → "this is how you start" */}
        <div
          style={{
            ...abs({ left: 70, width: 940, top: 1478, height: 84 }),
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: 24,
            padding: "0 16px 0 28px",
            borderRadius: 24,
            background: "rgba(245,239,234,.06)",
            border: "2px solid rgba(245,239,234,.14)",
            opacity: clamp(rowIn * 2),
            transform: `translateY(${(1 - rowIn) * 30}px)`,
            fontFamily: MONO,
            fontSize: 28,
            color: C.cream,
            whiteSpace: "nowrap",
          }}
        >
          <span>
            AI film<span style={{ color: C.peach, opacity: clamp(ramp(t, ws(138) - 0.08, ws(138) + 0.1)) }}> · 2026</span>
          </span>
          <div style={{ flex: 1, height: 14, borderRadius: 7, background: "rgba(245,239,234,.12)", overflow: "hidden" }}>
            <div style={{ width: `${prog * 100}%`, height: "100%", background: PGRAD }} />
          </div>
          <div style={{ position: "relative", width: 150, height: 56, display: "grid", placeItems: "center" }}>
            <span style={{ opacity: 1 - clamp(startP * 3) }}>{Math.round(prog * 100)}%</span>
            <span
              style={{
                ...abs({ inset: 0 }),
                display: "grid",
                placeItems: "center",
                borderRadius: 28,
                background: C.peach,
                color: C.ink,
                fontWeight: 600,
                transform: `scale(${startP})`,
                opacity: clamp(startP * 3),
              }}
            >
              ▶ start
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

const pill: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 12,
  borderRadius: 40,
  padding: "14px 30px",
  fontFamily: MONO,
  fontSize: 30,
  whiteSpace: "nowrap",
  boxShadow: "0 10px 24px -10px rgba(0,0,0,.5)",
};

export const filmCues = (): Cue[] => [
  { t: A.three - 0.4, sfx: "whoosh_fast", vol: 0.48 }, // push into the prompt box → dark
  { t: A.three - 0.04, sfx: "impact", vol: 0.32 }, // the cinema frame lands
  { t: A.three + 0.12, sfx: "pop_small", vol: 0.2 }, // example shot
  { t: ws(122) - 0.02, sfx: "pop", vol: 0.34 }, // 4K slams
  { t: ws(123) - 0.1, sfx: "swipe", vol: 0.34 }, // blades strike
  { t: ws(127) - 0.05, sfx: "pop", vol: 0.3 }, // Seedance 2.5
  { t: ws(135) - 0.1, sfx: "swipe", vol: 0.28 }, // render bar slides up
  ...Array.from({ length: 5 }, (_, i) => ({ t: ws(135) + ((ws(138) + 0.2 - ws(135)) * i) / 5, sfx: "type_tick", vol: 0.14, len: 0.2 })),
  { t: ws(139) - 0.05, sfx: "pop", vol: 0.32 }, // ▶ start
];
