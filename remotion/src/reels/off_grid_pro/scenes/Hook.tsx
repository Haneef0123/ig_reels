import React from "react";
import { C, DISPLAY, MONO, SHADOW, abs, clamp, eIn, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Ticks } from "../../../theme/ui";
import { A, S } from "../script";
import { ChipMark, Check, Island, Plane, StatusBar, CREAM, DIM, Phone, SLATE, SLATE_LINE } from "./PhoneUi";

/**
 * 1 · HOOK — the phone remembering the day, on the paper.
 *
 * Frame 0 is the cover: the device is already in focus and fully opaque, only still travelling (it climbs 200 px on an
 * eOut, tilt relaxing −6° → −3°). The memory rows land on "remember", one every 0.22 s; the spec card (1 phone,
 * 5 devices, 0 cloud) rises on "never"; the NO-FILTER sticker that matters slams on "phone." — the same word the
 * headline marks. It leaves by whipping LEFT while the salmon name beat opens.
 */

/* ---------------------------------------------------------------- geometry (stage px, straight from the style frame) */
const PH_L = 96;
const PH_T = 600;
const PH_W = 566;
const PH_H = 1240;
const CUT = 1010;
const STK_L = 414;
const STK_T = 1290;
const SPEC_L = 756;
const SPEC_T = 700;
const SPEC_W = 266;

/* ---------------------------------------------------------------- timing */
const RISE_B = 0.5;
const RISE_Y = 200;
const EXIT_A = S.name - 0.34;
const EXIT_B = S.name;

const Ic: React.FC<{ d: React.ReactNode; size?: number; color?: string }> = ({ d, size = 26, color = C.peach }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

const ROWS: { at: number; icon: React.ReactNode; src: string; meta: string }[] = [
  { at: A.remember, icon: <rect x="3" y="4" width="18" height="12" rx="2" />, src: "Safari", meta: "pricing page · 4 min" },
  { at: A.remember + 0.22, icon: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>, src: "Meet", meta: "weekly sync · 38 min" },
  { at: A.remember + 0.44, icon: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>, src: "Mail", meta: "Acme invoice · thread" },
  { at: A.remember + 0.66, icon: <><path d="M6 3h8l4 4v14H6z" /><path d="M9 12h6M9 16h4" /></>, src: "Docs", meta: "rollout plan v3" },
];

const SPECS: [string, string][] = [
  ["1", "phone"],
  ["5", "devices"],
  ["0", "cloud"],
];

export const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0 || t > EXIT_B + 0.05) return null;

  const rise = eOut(ramp(t, 0, RISE_B));
  const leave = eIn(ramp(t, EXIT_A, EXIT_B));
  const slam = pop(t, A.phone, 0.3);
  const tilt = eOut(ramp(t, A.phone, A.phone + 0.26));
  const card = eOut(ramp(t, A.never, A.never + 0.3));

  return (
    <div style={{ ...abs({ inset: 0 }), transform: `translateX(${-1500 * leave}px)` }}>
      <div style={{ ...abs({ left: PH_L, top: PH_T }), transform: `translateY(${RISE_Y * (1 - rise)}px)` }}>
        <Phone w={PH_W} h={PH_H} rot={lerp(-6, -3, rise)} left={0} top={0} cut={CUT}>
          <Island />
          <StatusBar />
          <div style={{ padding: "36px 30px 0", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 36, fontWeight: 800, color: CREAM, letterSpacing: "-0.02em" }}>Memory</div>
            <div style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 18, color: C.peach, border: `1px solid ${C.peachLn}`, borderRadius: 14, padding: "5px 12px" }}>on device</div>
          </div>
          <div style={{ padding: "12px 30px 0", fontFamily: MONO, fontSize: 18, letterSpacing: "0.14em", color: DIM }}>TODAY · 14 THINGS CAPTURED</div>
          <div style={{ padding: "8px 30px 0", display: "flex", alignItems: "center", gap: 9, fontFamily: MONO, fontSize: 18, color: DIM }}>
            <Plane size={17} color={DIM} /> offline · on device · <span style={{ color: C.green }}>0 uploads</span>
          </div>
          <div style={{ padding: "16px 26px 0", display: "flex", flexDirection: "column", gap: 10 }}>
            {ROWS.map((r, i) => {
              const p = pop(t, r.at, 0.26);
              return (
                <div
                  key={r.src}
                  style={{
                    background: SLATE,
                    border: `1px solid ${SLATE_LINE}`,
                    borderRadius: 16,
                    padding: "14px 18px",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: "#211E1B", display: "grid", placeItems: "center", flex: "none" }}>
                    <Ic d={r.icon} />
                  </div>
                  <div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 26, fontWeight: 800, color: CREAM }}>{r.src}</div>
                    <div style={{ fontFamily: MONO, fontSize: 18, color: DIM, marginTop: 3 }}>
                      {["9:41", "10:02", "10:46", "11:20"][i]} · {r.meta}
                    </div>
                  </div>
                  <div style={{ marginLeft: "auto", transform: `scale(${clamp(p, 0, 1.2)})` }}>
                    <Check size={24} />
                  </div>
                </div>
              );
            })}
          </div>
        </Phone>
      </div>

      {/* NEVER LEAVES THE PHONE — on "phone.", the word the headline boxes */}
      <div style={{ ...abs({ left: STK_L, top: STK_T }), transformOrigin: "30% 40%", opacity: clamp(slam * 2.5), transform: `rotate(${lerp(-12, -6, tilt)}deg) scale(${lerp(1.6, 1, slam)})` }}>
        <div style={{ position: "relative", boxSizing: "border-box", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 24, padding: "24px 30px", boxShadow: "0 34px 60px -24px rgba(151,83,60,.6)" }}>
          <Ticks s={18} off={-12} color={C.peachD} k={pop(t, A.phone + 0.14, 0.26)} />
          <div style={{ fontFamily: DISPLAY, fontSize: 56, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.95, color: C.ink }}>
            NEVER LEAVES
            <br />
            THE PHONE
          </div>
        </div>
      </div>

      {/* 1 phone / 5 devices / 0 cloud */}
      <div
        style={{
          ...abs({ left: SPEC_L, top: SPEC_T }),
          width: SPEC_W,
          boxSizing: "border-box",
          background: C.card,
          border: `2px solid ${C.cardLine}`,
          borderRadius: 30,
          boxShadow: SHADOW,
          padding: "22px 24px",
          opacity: card,
          transform: `translateY(${(1 - card) * 40}px)`,
        }}
      >
        {SPECS.map(([n, l], i) => (
          <div key={l} style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: i === 0 ? 0 : 14 }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 54, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.9, color: C.ink }}>{n}</span>
            <span style={{ fontFamily: MONO, fontSize: 21, color: C.sub }}>{l}</span>
          </div>
        ))}
        <div style={{ height: 2, background: C.cardLine, margin: "16px 0 12px" }} />
        <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: "0.1em", color: C.lead }}>LOCAL ONLY</div>
      </div>

      {/* the app's mark, tucked at the phone's top-left so the device reads as the product */}
      <div style={{ ...abs({ left: 60, top: 1520 }), opacity: 0.9 }}>
        <ChipMark size={64} color={C.lead} weight={10} />
      </div>
    </div>
  );
};
