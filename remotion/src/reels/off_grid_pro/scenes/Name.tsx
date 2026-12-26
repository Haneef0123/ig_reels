import React from "react";
import { C, DISPLAY, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Pill, Ticks } from "../../../theme/ui";
import { A, S } from "../script";
import { ChipMark } from "./PhoneUi";

/**
 * 2 · THE NAME — the first full-salmon beat: Off Grid AI Pro, selected, with its real repo under it.
 *
 * It does not start: the hook's phone whips left and this panel opens from the top of the frame at scale 0.34, squares
 * off to full bleed, and then the name itself arrives as three word smears ("Off Grid" on "Off", "AI Pro." on "AI"),
 * the selection corners popping on "Pro." — the word the headline boxes. The repo pill and the free/paid split land
 * just after. It leaves by collapsing toward its own centre as the memory card rises under it.
 */

/* ---------------------------------------------------------------- geometry (stage px, straight from the style frame) */
const BOX_L = 64;
const BOX_T = 784;
const BOX_W = 952;
const BOX_H = 452;
const CHIP_T = 600;
const PILL_T = 1290;
const SPLIT_T = 1384;
const TAGS_T = 1452;

/* ---------------------------------------------------------------- timing */
const IN_A = S.name - 0.3;
const IN_B = IN_A + 0.34;
const OFF_AT = A.off; // "Off Grid"
const AI_AT = ws14();
const PRO_AT = A.pro; // the corners + the repo line
const OUT_A = S.memory - 0.34;
const OUT_B = S.memory - 0.02;
function ws14() {
  return A.pro - 0.22; // "AI" lands a beat before "Pro."
}

const SM = 0.22;

export const Name: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B + 0.05) return null;

  const enter = eOut(ramp(t, IN_A, IN_B));
  const drift = ramp(t, IN_A, OUT_A);
  const outP = ramp(t, OUT_A, OUT_B);
  const collapse = eIn(outP);
  const spin = Math.sin(outP * Math.PI) * -7;
  const s = lerp(0.34, 1, enter) * lerp(1, 1.03, drift) * lerp(1, 0.34, collapse);
  const boxOn = clamp(ramp(t, IN_A + 0.2, IN_A + 0.42));
  const ticks = pop(t, PRO_AT, 0.3);

  const smear = (at: number): React.CSSProperties => {
    const e = eOut(ramp(t, at, at + SM));
    return { opacity: clamp(e * 2.5), transform: `translateX(${(1 - e) * 240}px) scaleX(${1 + (1 - e) * 0.4})` };
  };
  const land = (at: number): React.CSSProperties => {
    const e = eOut(ramp(t, at, at + 0.28));
    return { opacity: e, transform: `translateY(${(1 - e) * 22}px)` };
  };

  return (
    <div
      style={{
        ...fill,
        transformOrigin: "540px 1000px",
        transform: `scale(${s}) rotate(${spin}deg)`,
        borderRadius: lerp(46, 0, enter),
        overflow: "hidden",
        background: SALMON_BG,
        boxShadow: enter < 1 ? "0 40px 90px -30px rgba(151,83,60,.55)" : "none",
      }}
    >
      <div style={{ ...fill, ...SALMON_GRID }} />
      <div style={{ ...fill, transform: `translateY(${-10 * drift}px)` }}>
        <div style={{ ...abs({ left: 0, right: 0, top: CHIP_T }), display: "flex", justifyContent: "center" }}>
          <ChipMark size={140} color={C.ink} />
        </div>

        <div style={{ ...abs({ left: BOX_L, top: BOX_T }), width: BOX_W, height: BOX_H, transform: "rotate(-1deg)" }}>
          <div style={{ ...fill, boxSizing: "border-box", border: `4px solid ${C.peachD}`, borderRadius: 16, opacity: boxOn }} />
          <Ticks s={30} off={-15} color={C.peachD} k={ticks} />
          <div style={{ ...fill, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 186, lineHeight: 0.88, letterSpacing: "-0.065em", color: C.ink }}>
            <div style={smear(OFF_AT)}>Off Grid</div>
            <div style={smear(AI_AT)}>
              AI Pro
              <span style={{ display: "inline-block", width: 30, height: 30, borderRadius: 5, background: C.peachD, marginLeft: 12 }} />
            </div>
          </div>
        </div>

        <div style={{ ...abs({ left: 0, right: 0, top: PILL_T }), textAlign: "center", ...land(PRO_AT + 0.12) }}>
          <Pill text="github.com/off-grid-ai/OGAM" dot={C.peachD} size={29} style={{ padding: "16px 30px" }} />
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: SPLIT_T }), textAlign: "center", fontFamily: MONO, fontSize: 24, letterSpacing: "0.2em", color: C.peachD, ...land(PRO_AT + 0.18) }}>
          FREE APP · PRO IS THE PAID PART
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: TAGS_T }), textAlign: "center", ...land(PRO_AT + 0.24) }}>
          <span style={{ display: "inline-flex", gap: 14 }}>
            {["memory", "actions", "sync"].map((k) => (
              <span key={k} style={{ display: "inline-flex", alignItems: "center", borderRadius: 30, padding: "10px 24px", fontFamily: MONO, fontSize: 26, background: "rgba(255,255,255,.55)", color: C.peachD, border: `2px solid ${C.peachD}44` }}>
                {k}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
};
