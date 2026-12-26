import React from "react";
import { DarkBg } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { A } from "../script";

/**
 * APPLY. — the one dark beat of the reel (A.simple → A.comment, ~1.1 s).
 * The previous card's lights go out, one word slams, two mono lines of real program facts sit under it.
 * Restraint on purpose: no card, no strip, no second accent — the salmon full stop is the only colour.
 */

const SIZE = 262; // measured to clear the 1080 frame with its salmon full stop
const EYEBROW = "CLAUDE FOR OPEN SOURCE";

export const Apply: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.simple - 0.42 || t > A.comment - 0.16) return null;
  const on = ramp(t, A.simple - 0.4, A.simple - 0.3) * (1 - ramp(t, A.comment - 0.36, A.comment - 0.2)); // in at lights-out, out under the wipe
  const eye = eOut(ramp(t, A.simple - 0.1, A.simple + 0.12)); // label settles
  const slam = ramp(t, A.simple - 0.02, A.simple + 0.2); // 0.22 s, 1.9 → 1
  const dot = Math.max(0, pop(t, A.simple + 0.2, 0.24)); // the full stop lands after the word
  const l1 = eOut(ramp(t, A.simple + 0.16, A.simple + 0.36));
  const l2 = eOut(ramp(t, A.simple + 0.26, A.simple + 0.46));
  const dolly = lerp(1, 1.05, ramp(t, A.simple - 0.1, A.comment));
  return (
    <div style={{ ...fill, opacity: on }}>
      <DarkBg t={t} />
      <div style={{ ...fill, transformOrigin: "540px 960px", transform: `scale(${dolly})` }}>
        {/* eyebrow */}
        <div
          style={{
            ...abs({ left: 0, right: 0, top: 646, height: 42 }),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: MONO,
            fontSize: 30,
            letterSpacing: `${lerp(0.44, 0.34, eye)}em`,
            color: "#9A948B",
            whiteSpace: "nowrap",
            opacity: clamp(eye * 1.4),
            filter: `blur(${(1 - eye) * 8}px)`,
          }}
        >
          {EYEBROW}
        </div>

        {/* APPLY. */}
        <div
          style={{
            ...abs({ left: 0, right: 0, top: 706, height: 300 }),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${lerp(1.9, 1, eOut(slam))})`,
            opacity: clamp(slam * 3),
            transformOrigin: "540px 856px",
          }}
        >
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: SIZE, letterSpacing: "-0.06em", lineHeight: 1, color: C.cream }}>APPLY</span>
          <span style={{ display: "inline-block", width: 48, height: 48, background: C.peach, borderRadius: 6, marginLeft: 18, flex: "none", transform: `scale(${dot})` }} />
        </div>

        {/* the truth under the word */}
        <div style={{ ...abs({ left: 0, right: 0, top: 1100, height: 46 }), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 26, color: "#E9E2DC", whiteSpace: "nowrap", opacity: clamp(l1 * 1.6), transform: `translateY(${(1 - l1) * 16}px)` }}>10,000 recipients · rolling review</div>
        <div style={{ ...abs({ left: 0, right: 0, top: 1152, height: 42 }), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 24, color: "#9A948B", whiteSpace: "nowrap", opacity: clamp(l2 * 1.6), transform: `translateY(${(1 - l2) * 14}px)` }}>approved applicants only</div>
      </div>
    </div>
  );
};
