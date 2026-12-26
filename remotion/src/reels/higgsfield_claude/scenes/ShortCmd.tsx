import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, MONO, abs, clamp, eIn, eOut, fill, pop, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, ws } from "../script";
import { Caret, ClaudeCard, Hf, PromptBox, typed } from "../ui_hf";

/**
 * 8 · THE COMMAND — "Just type /shortstudio and it'll work." (words 112–117)
 *
 * One Claude card (1000 wide at 40, 650, −1°). Whip-pans in at A.type. On "type" (113) the "/" lands and the slash
 * autocomplete opens above the prompt; "/shortstudio" types until 114 + 0.4 and the second row dims once the text no
 * longer matches it ("/shortst"). "+ my_reel.mp4" pops on "and" (115), green "✓ it works" on "work" (117).
 * Out: the whole card pushes ×3 into the prompt box (A.three − 0.34 → − 0.04) while the reel goes dark (darkW).
 */

const CMD = "/shortstudio";
const CARD = { x: 40, y: 680, w: 1000, h: 600 };
const LIST_TOP = 120; // card-local
const BOX_TOP = 326;
const BOX_C = { x: 540, y: CARD.y + BOX_TOP + 72 }; // stage-space centre of the prompt box — the push-in aims here

const ROWS = [
  { cmd: "/shortstudio", note: "edit reels · cut every word" },
  { cmd: "/shorts-captions", note: "captions only" },
];

const typeA = () => ws(113);
const typeB = () => ws(114) + 0.4;

export const ShortCmd: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.type - 0.4 || t > A.three + 0.05) return null;

  const enter = eOut(ramp(t, A.type - 0.36, A.type - 0.02)); // whip-pan in from the right
  const push = eIn(ramp(t, A.three - 0.34, A.three - 0.04)); // into the prompt box

  const p = ramp(t, typeA(), typeB());
  const text = typed(CMD, p);
  const listIn = (i: number) => eOut(ramp(t, typeA() - 0.05 + i * 0.07, typeA() + 0.22 + i * 0.07));
  const dim = ramp(text.length, 7, 8); // "/shortst" no longer matches /shorts-captions
  const reelTag = pop(t, ws(115) - 0.05);
  const works = pop(t, ws(117) - 0.05);

  return (
    <div
      style={{
        ...fill,
        transformOrigin: `${BOX_C.x}px ${BOX_C.y}px`,
        transform: `translateX(${1400 * (1 - enter)}px) scale(${1 + 2 * push})`,
        opacity: 1 - push,
      }}
    >
      <div style={{ ...abs({ left: CARD.x, top: CARD.y }), transformOrigin: "500px 300px", transform: `scale(${1 + 0.03 * ramp(t, A.type, A.three)}) rotate(${-1 + Math.sin(t * 0.9) * 0.35}deg)` }}>
        <ClaudeCard w={CARD.w} style={{ height: CARD.h, boxSizing: "border-box" }}>
          {/* slash-command autocomplete */}
          <div
            style={{
              ...abs({ left: 40, right: 40, top: LIST_TOP, height: 184 }),
              boxSizing: "border-box",
              border: `2px solid ${C.cardLine}`,
              borderRadius: 22,
              padding: 10,
              opacity: clamp(listIn(0) * 2),
              transform: `translateY(${(1 - listIn(0)) * 24}px)`,
            }}
          >
            {ROWS.map((r, i) => (
              <div
                key={r.cmd}
                style={{
                  height: 80,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "0 20px",
                  borderRadius: 14,
                  background: i ? "transparent" : C.peachLt,
                  opacity: clamp(listIn(i) * 2) * (i ? 1 - 0.5 * dim : 1),
                  transform: `translateY(${(1 - listIn(i)) * 14}px)`,
                }}
              >
                <span style={{ filter: i ? `grayscale(${dim})` : undefined, opacity: i ? 1 - 0.35 * dim : 1, display: "inline-flex" }}>
                  <Hf size={44} />
                </span>
                <span style={{ fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.peachInk, whiteSpace: "nowrap" }}>{r.cmd}</span>
                <span style={{ fontFamily: MONO, fontSize: 24, color: C.lead, marginLeft: "auto", whiteSpace: "nowrap" }}>{r.note}</span>
              </div>
            ))}
          </div>

          {/* the prompt */}
          <div style={{ ...abs({ left: 40, right: 40, top: BOX_TOP }) }}>
            <PromptBox size={52} style={{ padding: 30, height: 144, boxSizing: "border-box", display: "flex", alignItems: "center", whiteSpace: "nowrap" }}>
              <span style={{ color: C.peachInk }}>{text}</span>
              <Caret t={t} />
              {text.length === 0 && <span style={{ color: C.lead, fontSize: 40, opacity: 0.7 }}>Reply to Claude…</span>}
            </PromptBox>
          </div>

          {/* attachment + result */}
          <div style={{ ...abs({ left: 40, top: 494 }), display: "flex", gap: 14 }}>
            <span style={{ transform: `scale(${reelTag})`, opacity: clamp(reelTag * 3), transformOrigin: "0 50%" }}>
              <Tag text="+ my_reel.mp4" />
            </span>
            <span style={{ transform: `scale(${works})`, opacity: clamp(works * 3), transformOrigin: "0 50%" }}>
              <Tag text="✓ it works" kind="green" />
            </span>
          </div>
        </ClaudeCard>
      </div>
    </div>
  );
};

export const shortCmdCues = (): Cue[] => [
  { t: typeA() - 0.05, sfx: "pop_small", vol: 0.24 }, // autocomplete opens on "/"
  ...Array.from({ length: 6 }, (_, i) => ({ t: typeA() + ((typeB() - typeA()) * i) / 6, sfx: "type_tick", vol: 0.18, len: 0.2 })),
  { t: ws(115) - 0.05, sfx: "pop_small", vol: 0.24 }, // + my_reel.mp4
  { t: ws(117) - 0.05, sfx: "ding", vol: 0.32 }, // ✓ it works
];
