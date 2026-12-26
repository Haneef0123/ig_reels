import React from "react";
import { C, MONO, abs, clamp, eIn, eOut, fill, lerp, ramp } from "../../../theme/lib";
import { Bar, Card } from "../../../theme/ui";
import { Dashboard } from "../parts";
import { S } from "../script";

/**
 * 1 · THE SCREEN — "Your app looks like AI built it."
 *
 * The vibecoded dashboard rises from below the frame with a 5° settle, tilted -1.7°, and keeps drifting (the camera
 * never stops). The word "AI" gets the chip in the headline, not the stage. It leaves by pushing INTO the screen —
 * the card scales up about the welcome row and fades under the audit crop, which is already at that scale (Tells
 * enters on the same frame), so the cut is a push, not a cut.
 */

const IN_END = 0.62;
const OUT_A = S.tells - 0.16; // 1.70 — the push starts
const OUT_B = S.tells + 0.06; // 1.92 — Tells owns the frame

export const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > S.tells + 0.12) return null;

  const enter = eOut(ramp(t, 0, IN_END));
  const out = eIn(ramp(t, OUT_A, OUT_B));
  const drift = ramp(t, 0, OUT_A);
  const push = lerp(1, 1.9, out);

  return (
    <div
      style={{
        ...fill,
        transformOrigin: "540px 980px",
        transform: `scale(${push})`,
        opacity: 1 - eIn(ramp(t, OUT_A + 0.04, OUT_B)),
      }}
    >
      <div
        style={{
          ...abs({ left: 40, top: 636, width: 1000 }),
          transform: `translateY(${(1 - enter) * 420}px) rotate(${lerp(4.6, -1.7, eOut(ramp(t, 0, 0.9)))}deg)`,
          transformOrigin: "50% 0",
        }}
      >
        <Card w={1000} style={{ boxSizing: "border-box" }}>
          <Bar title="vibe.app/dashboard" />
          <div style={{ height: 736 }}>
            <Dashboard />
          </div>
        </Card>
        <div style={{ ...abs({ left: 34, top: 856 }), fontFamily: MONO, fontSize: 24, color: C.lead, opacity: clamp(ramp(t, 0.5, 0.8) * 2) }}>
          BEFORE · ILLUSTRATIVE SCREEN · <span style={{ color: C.peachD }}>EXAMPLE DATA</span>
        </div>
      </div>
      {/* the slow warm pulse that makes the card feel alive without moving it */}
      <div
        style={{
          ...abs({ left: 300, top: 700, width: 640, height: 420, borderRadius: "50%" }),
          background: "radial-gradient(closest-side,rgba(244,168,132,.16),rgba(244,168,132,0))",
          opacity: drift * (0.6 + 0.4 * Math.sin(t * 2.2)),
        }}
      />
    </div>
  );
};
