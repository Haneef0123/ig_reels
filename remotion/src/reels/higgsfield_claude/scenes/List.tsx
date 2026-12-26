import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Ticks } from "../../../theme/ui";
import { A, ws } from "../script";
import { ROW1, ROW1_ROT } from "./Credits";

/**
 * 4 · THE LIST — "Here are the top four things that you should do before it goes paid." (words 23–36).
 * Row 1 is the Credits card that collapsed into its slot (appears at A.list − 0.1, highlighted salmon: salmon tile,
 * scale 1.03, −0.8°). Rows 2–4 pop on "four" (ws 27), "things" (ws 28) and just after. Selection ticks pop round row 1
 * on "should" (ws 31). Out: push into row 1 (×2.6 about (540, 735), fading) over A.one − 0.34 → A.one − 0.04.
 */

const ROWS: [string, string][] = [
  ["build a website", "5 sites you love → yours"],
  ["edit all your reels", "Higgsfield Short Studio"],
  ["a 4K film scene", "Higgsfield Seedance 2.5"],
  ["a GTA inspired ad", "one product photo"],
];
const GAP = 60;
const PX = ROW1.x + ROW1.w / 2,
  PY = ROW1.y + ROW1.h / 2; // (540, 735)

export const List: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.list - 0.4 || t > A.one + 0.05) return null;

  const push = eIn(ramp(t, A.one - 0.34, A.one - 0.04));
  const drift = Math.sin(t * 0.9) * 0.35;
  const sel = pop(t, ws(31) - 0.05, 0.3);
  const ats = [A.list - 0.1, ws(26) - 0.05, ws(27) - 0.05, ws(28) - 0.05];

  return (
    <div style={{ ...fill, transformOrigin: `${PX}px ${PY}px`, transform: `scale(${lerp(1, 2.6, push)})`, opacity: clamp(1 - push * 1.2) }}>
      {ROWS.map(([title, sub], i) => {
        const first = i === 0;
        const at = ats[i];
        if (t < at) return null;
        const p = first ? 1 : pop(t, at, 0.32);
        const o = first ? clamp(ramp(t, at, at + 0.12)) : clamp(ramp(t, at, at + 0.1));
        const rot = first ? ROW1_ROT(t) : drift * 0.6;
        return (
          <div
            key={title}
            style={{
              ...abs({ left: ROW1.x, top: ROW1.y + i * (ROW1.h + GAP), width: ROW1.w, height: ROW1.h }),
              transformOrigin: "50% 50%",
              transform: `translateY(${first ? 0 : (1 - eOut(ramp(t, at, at + 0.3))) * 60}px) scale(${(first ? 1.03 : 1) * (first ? 1 : lerp(0.7, 1, p))}) rotate(${rot}deg)`,
              opacity: o,
            }}
          >
            <Card w={ROW1.w} style={{ height: ROW1.h, borderColor: first ? "#F2C9B4" : C.cardLine, overflow: "visible", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 30, padding: "0 40px" }}>
              <span style={{ display: "grid", placeItems: "center", width: 100, height: 100, borderRadius: 24, background: first ? C.peach : C.soft, fontFamily: DISPLAY, fontWeight: 800, fontSize: 56, color: C.ink, flex: "none" }}>{i + 1}</span>
              <div>
                <div style={{ fontFamily: DISPLAY, fontSize: 64, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: C.ink, whiteSpace: "nowrap" }}>{title}</div>
                <div style={{ fontFamily: MONO, fontSize: 28, color: C.sub, marginTop: 8, whiteSpace: "nowrap" }}>{sub}</div>
              </div>
              {first && sel > 0 ? <Ticks s={22} off={-12} k={sel} /> : null}
            </Card>
          </div>
        );
      })}
    </div>
  );
};

/** Collapse whoosh is in creditsCues. Row 1 lands, three row pops, the selection ticks, then the push into row 1. */
export const listCues = (): Cue[] => [
  { t: A.list - 0.1, sfx: "pop_small", vol: 0.26 },
  { t: ws(26) - 0.05, sfx: "pop", vol: 0.3 },
  { t: ws(27) - 0.05, sfx: "pop", vol: 0.3 },
  { t: ws(28) - 0.05, sfx: "pop", vol: 0.28 },
  { t: ws(31) - 0.05, sfx: "pop_small", vol: 0.24 },
  { t: A.one - 0.38, sfx: "whoosh_fast", vol: 0.46 },
];
