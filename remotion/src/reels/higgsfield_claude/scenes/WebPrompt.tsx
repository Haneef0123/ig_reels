import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, abs, clamp, eBack, eIn, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, ws } from "../script";
import { Caret, ClaudeCard, PromptBox, SiteThumb } from "../ui_hf";

/**
 * 5 · NO. 1 WEBSITE — "Number one, build a website. Because all you have to do is pick five websites that you love,"
 *
 * In: grows out of the List's row-1 rect (scale .5 → 1 about (540, 735)) while the List pushes into that row.
 * Inside: five dashed slots wait; on "pick five websites" the five SiteThumbs pop into them one by one (fanned
 * (i−2)·2.5°); the prompt types from A.one + 0.3 to ws(54) with a caret; "5 references" pops after the thumbs,
 * "1 prompt" when the typing lands. Out: whip-pan left at A.builds.
 */

const L = 40;
const T = 650;
const CW = 1000;
const ORIGIN = { x: 540, y: 735 }; // List row-1 centre (hand-off contract)

const LINES = ["here are 5 sites I love.", "build mine in this look,", "make every image with", "higgsfield"];
const TOTAL = LINES.reduce((n, l) => n + l.length, 0);

const typeA = () => A.one + 0.3;
const typeB = () => Math.min(ws(54), A.builds - 0.5); // done before the whip even on a tight gap
const thumbAt = (i: number) => ws(50) - 0.12 + i * 0.08; // "pick five websites"
const refsAt = () => thumbAt(4) + 0.22;
const promptAt = () => typeB() + 0.02;

export const WebPrompt: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.one - 0.4 || t > A.builds + 0.05) return null;

  const grow = eOut(ramp(t, A.one - 0.2, A.one + 0.2));
  const whip = eIn(ramp(t, A.builds - 0.36, A.builds - 0.02));
  const drift = Math.sin(t * 0.9) * 0.35;

  const n = Math.round(TOTAL * ramp(t, typeA(), typeB()));
  let left = n;

  return (
    <div
      style={{
        ...abs({ inset: 0 }),
        transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px`,
        transform: `translateX(${-1400 * whip}px) scale(${lerp(0.5, 1, grow)})`,
        opacity: clamp(ramp(t, A.one - 0.2, A.one - 0.04)),
      }}
    >
      <div style={{ ...abs({ left: L, top: T }), transform: `rotate(${-1 + drift}deg)` }}>
        <ClaudeCard w={CW}>
          <div style={{ padding: "48px 40px 44px" }}>
            {/* five references: dashed slots, then the thumbs pop in */}
            <div style={{ display: "flex", gap: 14, justifyContent: "center", height: 150, marginBottom: 44 }}>
              {[0, 1, 2, 3, 4].map((i) => {
                const p = pop(t, thumbAt(i));
                const vis = clamp(ramp(t, thumbAt(i), thumbAt(i) + 0.08));
                return (
                  <div key={i} style={{ position: "relative", width: 176, height: 129, transform: `rotate(${(i - 2) * 2.5}deg) translateY(${Math.abs(i - 2) * 8}px)` }}>
                    <div style={{ ...abs({ inset: 0 }), borderRadius: 14, border: `3px dashed ${C.cardLine}`, opacity: 1 - vis }} />
                    <div style={{ ...abs({ inset: 0 }), opacity: vis, transform: `scale(${p}) translateY(${(1 - p) * 20}px)` }}>
                      <SiteThumb i={i} w={176} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* the prompt types itself */}
            <PromptBox size={44}>
              {LINES.map((line, li) => {
                const k = clamp(left, 0, line.length);
                left -= line.length;
                return (
                  <div key={li} style={{ display: "flex", alignItems: "center", whiteSpace: "pre", minHeight: "1.5em" }}>
                    <span style={{ width: "1.2em", color: C.peachInk, flex: "none" }}>{li === 0 ? ">" : ""}</span>
                    <span>{line.slice(0, k)}</span>
                    {caretLine(n) === li ? <Caret t={t} /> : null}
                  </div>
                );
              })}
            </PromptBox>

            <div style={{ display: "flex", gap: 14, marginTop: 26, height: 50 }}>
              {[
                { text: "5 references", at: refsAt() },
                { text: "1 prompt", at: promptAt() },
              ].map((g) => {
                const p = eBack(ramp(t, g.at, g.at + 0.3));
                return (
                  <span key={g.text} style={{ display: "inline-flex", transformOrigin: "0 50%", transform: `scale(${clamp(p, 0, 2)})`, opacity: clamp(ramp(t, g.at, g.at + 0.08)) }}>
                    <Tag text={g.text} size={28} />
                  </span>
                );
              })}
            </div>
          </div>
        </ClaudeCard>
      </div>
    </div>
  );
};

/** The line the caret sits on after n typed characters: the first line whose end is at or past n. */
const caretLine = (n: number) => {
  let end = 0;
  for (let i = 0; i < LINES.length; i++) if ((end += LINES[i].length) >= n) return i;
  return LINES.length - 1;
};

export const webPromptCues = (): Cue[] => [
  ...Array.from({ length: Math.floor(TOTAL / 2) }, (_, k) => ({ t: lerp(typeA(), typeB(), (k * 2 + 1) / TOTAL), sfx: "type_tick", vol: 0.14, len: 0.2 })),
  ...[0, 1, 2, 3, 4].map((i) => ({ t: thumbAt(i), sfx: "pop_small", vol: 0.26 })),
  { t: refsAt(), sfx: "pop_small", vol: 0.22 },
  { t: promptAt(), sfx: "pop_small", vol: 0.22 },
  { t: A.builds - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // whip-pan to the result
];
