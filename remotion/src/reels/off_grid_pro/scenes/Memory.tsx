import React from "react";
import { C, DISPLAY, MONO, SHADOW, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 3 · THE MEMORY — every screen, meeting and mail becomes one searchable store, on the device.
 *
 * The card grows out of the centre the salmon name panel collapsed into (scale 0.86 → 1), so the two beats are one
 * move. The search field types the question the voice implies, then the four captured rows land on their own spoken
 * words — screen, meeting, email, becomes — never on a timer. It leaves by whipping LEFT as the actions card arrives
 * from the right, so the frame is never empty between them.
 */

/* ---------------------------------------------------------------- geometry (stage px, straight from style frame 3) */
const CL = 56;
const CT = 636;
const CW = 968;

/* ---------------------------------------------------------------- timing */
const IN_A = S.memory - 0.34;
const IN_B = S.memory;
const TYPE_A = A.every + 0.06;
const TYPE_B = A.screen + 0.02;
const OUT_A = S.actions - 0.34;
const OUT_B = S.actions;

const QUERY = "what did Acme say about thursday";

const Ic: React.FC<{ d: React.ReactNode }> = ({ d }) => (
  <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={C.peachInk} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

const ROWS: { at: number; k: string; v: string; d: string; icon: React.ReactNode }[] = [
  { at: A.screen, k: "SCREEN", v: "pricing page · 4 min", d: "tuesday", icon: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M9 20h6M12 16v4" /></> },
  { at: A.meeting, k: "MEETING", v: "weekly sync · 38 min", d: "tuesday", icon: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></> },
  { at: A.email, k: "MAIL", v: "Acme invoice · thread", d: "wednesday", icon: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></> },
  { at: A.becomes, k: "DOC", v: "rollout plan · v3", d: "wednesday", icon: <><path d="M6 3h8l4 4v14H6z" /><path d="M9 12h6M9 16h4" /></> },
];

export const Memory: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B + 0.05) return null;

  const enter = eOut(ramp(t, IN_A, IN_B));
  const leave = eIn(ramp(t, OUT_A, OUT_B));
  const drift = ramp(t, IN_B, OUT_A);
  const typed = Math.floor(ramp(t, TYPE_A, TYPE_B) * QUERY.length);

  return (
    <div style={{ ...fill, transform: `translateX(${-1500 * leave}px)` }}>
      <div
        style={{
          ...abs({ left: CL, top: CT }),
          width: CW,
          background: C.card,
          border: `2px solid ${C.cardLine}`,
          borderRadius: 30,
          boxShadow: SHADOW,
          transformOrigin: "50% 0%",
          transform: `rotate(${lerp(-0.9, -0.4, drift)}deg) scale(${lerp(0.86, 1, enter)}) translateY(${(1 - enter) * 70}px) translateX(${-26 * leave}px)`,
          opacity: clamp(enter * 2.2),
        }}
      >
        <div style={{ padding: "36px 44px 0", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em", color: C.ink }}>Memory</div>
          <div style={{ marginLeft: "auto" }}>
            <Tag text="local" kind="salmon" size={26} />
          </div>
        </div>

        <div style={{ margin: "20px 44px 0", border: `2px solid ${C.peachLn}`, borderRadius: 20, padding: "15px 22px", display: "flex", alignItems: "center", gap: 14, background: "#FBF8F4" }}>
          <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={C.peachInk} strokeWidth={2.6} strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M16 16l5 5" />
          </svg>
          <span style={{ fontFamily: MONO, fontSize: 25, color: C.ink }}>
            {QUERY.slice(0, typed)}
            <span style={{ color: C.peachLn, opacity: 0.55 + 0.45 * Math.sin(t * 9) }}>|</span>
          </span>
        </div>

        <div style={{ padding: "20px 44px 0", display: "flex", flexDirection: "column", gap: 12 }}>
          {ROWS.map((r) => {
            const p = pop(t, r.at, 0.26);
            return (
              <div
                key={r.k}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  background: "#F7F5F2",
                  border: "2px solid #EFECE7",
                  borderRadius: 22,
                  padding: "18px 26px",
                  opacity: clamp(p * 2.4),
                  transform: `translateY(${(1 - clamp(p, 0, 1.1)) * 24}px)`,
                }}
              >
                <span style={{ display: "grid", placeItems: "center", width: 62, height: 62, borderRadius: 18, background: C.card, border: `2px solid ${C.cardLine}`, flex: "none" }}>
                  <Ic d={r.icon} />
                </span>
                <div>
                  <div style={{ fontFamily: MONO, fontSize: 19, letterSpacing: "0.14em", color: C.lead }}>{r.k}</div>
                  <div style={{ fontFamily: DISPLAY, fontSize: 38, fontWeight: 800, letterSpacing: "-0.02em", marginTop: 2, color: C.ink }}>{r.v}</div>
                </div>
                <div style={{ fontFamily: MONO, marginLeft: "auto", fontSize: 19, color: "#A9A49C" }}>{r.d}</div>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "24px 44px 32px" }}>
          <Tag text="example data" kind="grey" size={26} />
          <div style={{ fontFamily: MONO, fontSize: 22, color: "#5A574F" }}>one store · searchable · never synced up</div>
        </div>
      </div>
    </div>
  );
};
