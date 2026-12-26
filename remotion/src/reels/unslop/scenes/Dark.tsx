import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Star } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 11 · DESIGNED — the reel's one dark beat.
 *
 * The push into the after panel has gone black; the parent paints DarkBg, this layer only carries content. A mono
 * eyebrow fades in, then `Designed` SLAMS on A.designed — 1.9 → 1 over 0.22 s with a salmon flash burning off in
 * 0.18 s — and the star pill lands under it. The 46 px salmon square is the full stop.
 *
 * It does not animate out: the parent's salmon wipe covers it, so the content holds (a 3 px push) to the last frame.
 */

const IN_A = S.dark - 0.02; // 26.04
const OUT_NULL = S.cta + 0.2; // 26.82 — the wipe owns the frame from here
const EYE_A = S.dark + 0.02; // 26.08
const EYE_B = S.dark + 0.14; // 26.20 — the eyebrow is in before the slam
const SLAM = A.designed; // 26.32
const PILL_AT = SLAM + 0.14; // 26.46
const STILL_A = S.cta - 0.02; // 26.60 — from here it only holds

export const Dark: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_NULL) return null;

  /* ---- eyebrow ---- */
  const eye = eOut(ramp(t, EYE_A, EYE_B));

  /* ---- the word ---- */
  const on = clamp(ramp(t, SLAM, SLAM + 0.12) * 3); // ×3: opaque within 4 frames of the hit
  const slam = eOut(ramp(t, SLAM, SLAM + 0.22));
  const flash = Math.min(ramp(t, SLAM, SLAM + 0.04), 1 - ramp(t, SLAM + 0.04, SLAM + 0.18));

  /* ---- the pill ---- */
  const land = pop(t, PILL_AT, 0.3);
  const pillOn = clamp(land * 2.5);

  const push = ramp(t, STILL_A, OUT_NULL);

  return (
    <div style={{ ...fill, transform: `translateY(${-3 * push}px)` }}>
      {/* the salmon flash of the hit, burnt off in 0.18 s */}
      <div
        style={{
          ...abs({ left: -80, top: 620, width: 1240, height: 560 }),
          background: "radial-gradient(closest-side,rgba(244,168,132,.62),rgba(244,168,132,0))",
          opacity: 0.95 * flash,
          transform: `scale(${lerp(0.86, 1.1, eOut(ramp(t, SLAM, SLAM + 0.18)))})`,
          pointerEvents: "none",
        }}
      />

      <div style={{ ...abs({ left: 0, right: 0, top: 748 }), display: "flex", justifyContent: "center" }}>
        <span
          style={{
            fontFamily: MONO,
            fontSize: 24,
            lineHeight: 1,
            letterSpacing: "0.34em",
            marginRight: "-0.34em", // cancel the trailing letter-space so the line is truly centred
            color: "#9A948B",
            whiteSpace: "nowrap",
            opacity: eye,
            transform: `translateY(${(1 - eye) * 10}px)`,
          }}
        >
          NINE PASSES LATER
        </span>
      </div>

      <div style={{ ...abs({ left: 0, right: 0, top: 820 }), display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "baseline", opacity: on, transform: `scale(${lerp(1.9, 1, slam)})`, transformOrigin: "50% 55%" }}>
          <span
            style={{
              fontFamily: DISPLAY,
              fontWeight: 800,
              fontSize: 204,
              letterSpacing: "-0.06em",
              lineHeight: 1,
              color: C.cream,
              marginRight: "-0.06em", // kill the trailing letter-space so the square sits 14 px after the last glyph
              whiteSpace: "nowrap",
            }}
          >
            Designed
          </span>
          <span style={{ width: 46, height: 46, flex: "none", marginLeft: 14, background: C.peach }} />
        </div>
      </div>

      <div style={{ ...abs({ left: 0, right: 0, top: 1040 }), display: "flex", justifyContent: "center" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "16px 30px",
            borderRadius: 40,
            background: "rgba(255,255,255,.07)",
            border: "2px solid rgba(255,255,255,.12)",
            color: C.cream,
            fontFamily: MONO,
            fontSize: 26,
            whiteSpace: "nowrap",
            opacity: pillOn,
            transform: `translateY(${(1 - clamp(land)) * 16}px) scale(${lerp(0.92, 1, land)})`,
          }}
        >
          <span>same app ·</span>
          <Star size={30} />
          <span>20,373 stars</span>
        </span>
      </div>
    </div>
  );
};
