import React from "react";
import { C, DISPLAY, SALMON_BG, SALMON_GRID, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Pill, Ticks } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 4 · THE NAME — "So I pointed unslop at it." The reel's ONE full-salmon beat.
 *
 * It is not a cut: the 3/3 card is still pushing in when a salmon panel with a 46 px radius grows from scale 0.36 about
 * (540, 940), then squares off to the full frame — so the card the camera pushed through BECOMES the salmon beat. The
 * parent paints nothing salmon itself; this panel is the backdrop for its whole 1.0 s.
 *
 * The word is a text selection: a peach box with four corner squares. The word smears in on A.name (8.84), the corners
 * pop 0.2 s later, and the two white pills land after it. Nothing is painted before the panel starts to open.
 * It leaves by collapsing to 0.30 about (540, 780) with a −8° spin — the terminal card (Install) grows out of that
 * exact point on the same 0.30 s, so the two moves are one.
 */

/* ---------------------------------------------------------------- geometry (stage px) */
const BOX_L = 64;
const BOX_T = 660;
const BOX_W = 952;
const BOX_H = 430;
const PILL_T = 1178; // under the selection box (bottom 1090)

/* ---------------------------------------------------------------- timing */
const IN_A = S.name + 0.2; // 8.50 — the panel starts to open (the 3/3 push owns the frame before this)
const IN_B = S.name + 0.52; // 8.82 — full frame, radius 0 (salmonW is at 1 by 8.84)
const SM = 0.22; // the word's smear
const OUT_A = 9.32; // the panel starts collapsing into the terminal
const OUT_B = 9.62; // scale 0.30 — the terminal card is at the same size here
const OUT_F = 9.6; // completely clear
const OUT_NULL = S.install + 0.05; // 9.67

export const Name: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_NULL) return null;

  const enter = eOut(ramp(t, IN_A, IN_B));
  const drift = ramp(t, IN_A, OUT_A); // 0 → 1 across the beat: 10 px up, 1.00 → 1.02, never settles
  const outP = ramp(t, OUT_A, OUT_B);
  const collapse = eIn(outP);
  const spin = Math.sin(outP * Math.PI) * -8; // one hump: 0 → −8° → 0
  const s = lerp(0.36, 1, enter) * lerp(1, 1.02, drift) * lerp(1, 0.3, collapse);

  const boxOn = clamp(ramp(t, IN_A + 0.06, IN_B - 0.02)); // the border opens WITH the panel — never an empty box
  const ticks = pop(t, A.name + 0.2, 0.3); // the selection corners

  const e = eOut(ramp(t, A.name, A.name + SM));
  const smear: React.CSSProperties = { opacity: clamp(e * 2.5), transform: `translateX(${(1 - e) * 260}px) scaleX(${1 + (1 - e) * 0.4})` };

  /** A pill that simply lands: 22 px lift + fade, no stretch. */
  const land = (at: number): React.CSSProperties => {
    const p = eOut(ramp(t, at, at + 0.28));
    return { opacity: p, transform: `translateY(${(1 - p) * 22}px)` };
  };

  return (
    <div
      style={{
        ...fill,
        transformOrigin: "540px 940px",
        transform: `scale(${s}) rotate(${spin}deg)`,
        opacity: 1 - ramp(t, OUT_A, OUT_F),
        borderRadius: lerp(46, 0, enter),
        overflow: "hidden",
        background: SALMON_BG,
        boxShadow: enter < 1 ? "0 40px 90px -30px rgba(151,83,60,.55)" : "none",
      }}
    >
      <div style={{ ...fill, ...SALMON_GRID }} />

      <div style={{ ...fill, transform: `translateY(${-10 * drift}px)` }}>
        {/* the word, held in a selection box */}
        <div style={{ ...abs({ left: BOX_L, top: BOX_T }), width: BOX_W, height: BOX_H, transform: "rotate(-1deg)", transformOrigin: "50% 50%" }}>
          <div style={{ ...fill, boxSizing: "border-box", border: `4px solid ${C.peachD}`, borderRadius: 16, opacity: boxOn }} />
          <Ticks s={30} off={-15} color={C.peachD} k={ticks} />
          <div style={{ ...fill, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 250, lineHeight: 1, letterSpacing: "-0.065em", color: C.ink, ...smear }}>unslop</div>
        </div>

        {/* what it costs and who runs it */}
        <div style={{ ...abs({ left: 0, right: 0, top: PILL_T }), display: "flex", justifyContent: "center", gap: 18 }}>
          <div style={land(A.name + 0.28)}>
            <Pill text="free · CC BY 4.0" dot={C.peachD} size={30} />
          </div>
          <div style={land(A.name + 0.4)}>
            <Pill text="Claude Code · Codex" dot={C.peach} size={30} />
          </div>
        </div>
      </div>
    </div>
  );
};
