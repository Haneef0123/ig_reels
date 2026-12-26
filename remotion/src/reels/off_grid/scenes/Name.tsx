import React from "react";
import { C, DISPLAY, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Pill, Star, Ticks } from "../../../theme/ui";
import { A, S } from "../script";
import { ChipMark } from "./Phone";

/**
 * 3 · THE NAME — the reel's one full-salmon beat: Off Grid AI, selected, with its real repo under it.
 *
 * It does not start: it is the privacy card opening up. A salmon panel with the card's own 46 px radius grows from
 * scale 0.36 about (540, 1010) — the exact centre the card was pushing into — and squares off to the full frame, so the
 * white card becomes the salmon beat with no cut. The parent paints the salmon backdrop; this layer only carries the
 * panel that morphs into it.
 *
 * The name itself is a text selection: a peach box with four corner squares, each word smeared in on its own word
 * ("Off" · "Grid" together, then "AI"), the corners popping on "AI," and the repo pill + MIT line landing just after.
 * It leaves by collapsing back toward its own centre and spinning slightly — the repo card grows out of that same spot.
 */

/* ---------------------------------------------------------------- geometry (stage px, straight from the S.s3 frame) */
const BOX_L = 64;
const BOX_T = 790;
const BOX_W = 952;
const BOX_H = 470;
const CHIP_T = 606; // the chip mark, under the tag row
const PILL_T = 1330; // the repo pill
const MIT_T = 1428; // MIT · OPEN SOURCE · FREE
const STAR_T = 1500; // ★ 3,451 stars

/* ---------------------------------------------------------------- timing */
/** The panel starts opening while the privacy card is still pushing in (4.79) — nothing paints before that. */
const IN_A = S.name - 0.16; // 4.79
const IN_B = IN_A + 0.36; // 5.15 — full frame, no radius
const SM = 0.22; // one word's smear
const OFF_AT = A.off; // 5.18 — "Off Grid"
const GRID_AT = A.grid; // 5.50 — "AI"
const AI_AT = A.ai; // 5.72 — the selection corners pop
const LINKS = A.ai + 0.16; // 5.88 — the pill and the MIT line
const STAR_AT = LINKS + 0.06; // and the star count closes the block
/** Exit: the panel collapses toward the repo card's slot. */
const OUT_A = S.repo - 0.34; // 6.09
const OUT_B = S.repo; // 6.43 — scale 0.30
const OUT_F = S.repo - 0.02; // 6.41 — completely clear, the repo card owns the frame
const OUT_NULL = S.repo + 0.05; // 6.48

export const Name: React.FC<{ t: number }> = ({ t }) => {
  /**
   * The scene's window is S.name-0.4 → S.repo+0.05; the first 0.24 s of it (4.55 → 4.79) belongs to the privacy card's
   * push and the parent's salmon weight, so this layer paints nothing until the panel starts to open.
   */
  if (t < IN_A || t > OUT_NULL) return null;

  const enter = eOut(ramp(t, IN_A, IN_B));
  const drift = ramp(t, IN_A, OUT_A); // 0 → 1 across the beat: scale 1.00 → 1.04, the block lifts 10 px
  const outP = ramp(t, OUT_A, OUT_B); // raw 0 → 1, for the spin
  const collapse = eIn(outP);
  const spin = Math.sin(outP * Math.PI) * -8; // one hump: 0 → −8° → 0
  const fade = ramp(t, OUT_A, OUT_F);
  const s = lerp(0.36, 1, enter) * lerp(1, 1.04, drift) * lerp(1, 0.3, collapse);
  const boxOn = clamp(ramp(t, IN_A + 0.22, IN_A + 0.44)); // the empty box opens with the panel — no blank salmon
  const ticks = pop(t, AI_AT, 0.3);

  /** A word smeared in on its own word: a long translate + horizontal stretch, gone in a fifth of a second. */
  const smear = (at: number): React.CSSProperties => {
    const e = eOut(ramp(t, at, at + SM));
    return { opacity: clamp(e * 2.5), transform: `translateX(${(1 - e) * 260}px) scaleX(${1 + (1 - e) * 0.4})` };
  };
  /** A line that simply lands: 22 px lift + fade, no stretch. */
  const land = (at: number): React.CSSProperties => {
    const e = eOut(ramp(t, at, at + 0.28));
    return { opacity: e, transform: `translateY(${(1 - e) * 22}px)` };
  };

  return (
    <div
      style={{
        ...fill,
        transformOrigin: "540px 1010px",
        transform: `scale(${s}) rotate(${spin}deg)`,
        opacity: 1 - fade,
        borderRadius: lerp(46, 0, enter),
        overflow: "hidden",
        // the panel that morphs into the beat (the parent's own salmon weight catches it at full frame)
        background: SALMON_BG,
        boxShadow: enter < 1 ? "0 40px 90px -30px rgba(151,83,60,.55)" : "none",
      }}
    >
      <div style={{ ...fill, ...SALMON_GRID }} />

      <div style={{ ...fill, transform: `translateY(${-10 * drift}px)` }}>
        {/* the app's mark, centred under the tag row */}
        <div style={{ ...abs({ left: 0, right: 0, top: CHIP_T }), display: "flex", justifyContent: "center" }}>
          <ChipMark size={140} color={C.ink} />
        </div>

        {/* the name, held in a selection box */}
        <div style={{ ...abs({ left: BOX_L, top: BOX_T }), width: BOX_W, height: BOX_H, transformOrigin: "50% 50%", transform: "rotate(-1deg)" }}>
          <div style={{ ...fill, boxSizing: "border-box", border: `4px solid ${C.peachD}`, borderRadius: 16, opacity: boxOn }} />
          <Ticks s={30} off={-15} color={C.peachD} k={ticks} />
          <div
            style={{
              ...fill,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              fontFamily: DISPLAY,
              fontWeight: 800,
              fontSize: 188,
              lineHeight: 0.88,
              letterSpacing: "-0.065em",
              color: C.ink,
            }}
          >
            <div style={smear(OFF_AT)}>Off Grid</div>
            <div style={smear(GRID_AT)}>
              AI
              <span style={{ display: "inline-block", width: 30, height: 30, borderRadius: 5, background: C.peachD, marginLeft: 14 }} />
            </div>
          </div>
        </div>

        {/* where it lives */}
        <div style={{ ...abs({ left: 0, right: 0, top: PILL_T }), textAlign: "center", ...land(LINKS) }}>
          <Pill text="github.com/off-grid-ai/OGAM" dot={C.peachD} size={30} style={{ padding: "16px 30px" }} />
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: MIT_T }), textAlign: "center", fontFamily: MONO, fontSize: 25, letterSpacing: "0.2em", color: C.peachD, ...land(LINKS + 0.06) }}>
          MIT · OPEN SOURCE · FREE
        </div>
        <div
          style={{
            ...abs({ left: 0, right: 0, top: STAR_T }),
            textAlign: "center",
            fontFamily: DISPLAY,
            fontSize: 30,
            fontWeight: 800,
            color: C.peachD,
            ...land(STAR_AT),
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 22 }}>
            <Star size={40} />
            3,451 stars
          </span>
        </div>
      </div>
    </div>
  );
};
