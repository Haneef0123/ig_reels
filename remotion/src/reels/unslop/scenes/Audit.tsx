import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 6 · THE AUDIT — "It audits every tell first."
 *
 * The repo card is still collapsing when this sheet grows out of the same point (0.30 → 1 about 540,860, settled at
 * 1°), so the audit is what the collapse became rather than a cut. The six rows are the repo's own findings: each ✕
 * stamp lands on a spoken beat (`audits` then every 0.14 s), rising 14 px and fading in, and a thin salmon line reads
 * down the card once between the first and last row. The green tag at `first` is the only thing that is not a fault.
 * It leaves by the rows flying up in a 0.03 s stagger while the sheet tilts down and fades — that upward drift is the
 * gap the direction card rises into.
 */

const LEFT = 60;
const TOP = 640;
const W = 960; // 60 + 960 = 1020, inside the 1040 edge
const ORIGIN = "540px 860px";

const IN_A = S.audit - 0.34; // 13.08 — the repo card has started collapsing
const IN_B = 13.44; // full size on the collapse
const OUT_A = 14.86;
const OUT_B = S.direction + 0.06; // 15.16 — the sheet is gone as the direction card takes the frame

const SCAN_A = 13.75;
const SCAN_B = 14.55;

const ROWS: { sign: string; at: string }[] = [
  { sign: "purple → violet gradient", at: "hero" },
  { sign: "colored glow behind cards", at: "stats" },
  { sign: "emoji in nav labels", at: "sidebar" },
  { sign: "“New 🚀” badges", at: "pills" },
  { sign: "glowing chart bars", at: "revenue" },
  { sign: "uneven 13px rhythm", at: "spacing" },
  
];

export const Audit: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B) return null;

  /* ---- the sheet: grow out of the repo collapse, breathe, tilt away ---- */
  const enter = eOut(ramp(t, IN_A, IN_B));
  const alive = ramp(t, IN_B, OUT_A);
  const out = eIn(ramp(t, OUT_A, OUT_B - 0.02));
  const s = lerp(0.3, 1, enter) * lerp(1, 1.006, alive);
  const rot = lerp(3.2, 1, enter) + 4.5 * out; // lands at the house 1°
  const dy = 2 * alive + 16 * out; // tilts down as it leaves
  const opacity = 1 - out;

  /* ---- the read: one salmon line down the sheet ---- */
  const scan = eInOut(ramp(t, SCAN_A, SCAN_B));
  const scanOn = ramp(t, SCAN_A, SCAN_A + 0.1) * (1 - ramp(t, SCAN_B - 0.1, SCAN_B));

  const found = eOut(ramp(t, A.first, A.first + 0.3)); // "first" — 6 signs found

  return (
    <div style={{ ...abs({ inset: 0 }), transformOrigin: ORIGIN, transform: `translateY(${dy}px) scale(${s}) rotate(${rot}deg)`, opacity }}>
      <div style={{ ...abs({ left: LEFT, top: TOP, width: W }) }}>
        <Card w={W} style={{ boxSizing: "border-box" }}>
          {/* a header of its own: no traffic lights, just the file being read */}
          <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", borderBottom: `2px solid ${C.soft}` }}>
            <span style={{ fontFamily: MONO, fontSize: 26, fontWeight: 500, letterSpacing: "0.1em", color: C.peachD }}>AUDIT</span>
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>screens/dashboard.tsx</span>
          </div>

          <div style={{ padding: "30px 40px 32px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {ROWS.map((r, i) => {
                const at = A.audits + i * 0.14; // 13.82, then every 0.14 s
                const rowIn = eOut(ramp(t, at, at + 0.24));
                const rowOut = eIn(ramp(t, OUT_A + i * 0.03, OUT_A + i * 0.03 + 0.2));
                const stamp = pop(t, at, 0.26);
                return (
                  <div
                    key={r.sign}
                    style={{
                      height: 62,
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      opacity: 1 - rowOut,
                      transform: `translateY(${(1 - rowIn) * 14 - rowOut * 80}px)`,
                    }}
                  >
                    {/* before its word, the row is a grey bar the audit has not read yet */}
                    <div style={{ ...abs({ left: -6, right: -6, top: 12, bottom: 12 }), borderRadius: 10, background: C.soft, opacity: 0.55 * (1 - rowIn), pointerEvents: "none" }} />
                    <span
                      style={{
                        display: "inline-grid",
                        placeItems: "center",
                        width: 34,
                        height: 34,
                        borderRadius: 17,
                        background: C.peach,
                        color: C.ink,
                        fontFamily: MONO,
                        fontWeight: 700,
                        fontSize: 22,
                        flex: "none",
                        opacity: clamp(stamp * 3),
                        transform: `scale(${stamp})`,
                      }}
                    >
                      ✕
                    </span>
                    <span style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 600, color: C.ink, opacity: clamp(rowIn * 1.5) }}>{r.sign}</span>
                    <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 21, color: C.lead, whiteSpace: "nowrap", opacity: clamp(rowIn * 1.5) }}>{r.at}</span>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 22, height: 58, display: "flex", alignItems: "center", opacity: clamp(found * 2.2), transform: `translateY(${(1 - found) * 10}px) scale(${lerp(0.92, 1, found)})`, transformOrigin: "0 50%" }}>
              <Tag text="✓ 6 signs found · nothing changed yet" kind="green" size={26} />
            </div>
          </div>

          {/* the sheet reading itself: a thin salmon line top → bottom, once */}
          <div style={{ ...abs({ left: 0, right: 0, top: `${scan * 100}%`, height: 3, background: C.peach, opacity: 0.5 * scanOn, boxShadow: `0 0 18px ${C.peach}` }) }} />
        </Card>

        {/* the rim the collapsing repo card hands over */}
        <div style={{ ...abs({ inset: 0 }), border: `3px solid ${C.peach}`, borderRadius: 30, opacity: 1 - ramp(t, IN_A, IN_A + 0.22), pointerEvents: "none" }} />
      </div>
    </div>
  );
};
