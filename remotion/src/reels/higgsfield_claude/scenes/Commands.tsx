import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, MONO, abs, clamp, eIn, eOut, fill, lerp, mix, pop, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, ws } from "../script";
import { ArtBottle, ClaudeCard, Hf } from "../ui_hf";

/**
 * 11 · COMMANDS — "Here are the commands behind this shot." (169–175)
 * In: whip-pan from the right (GtaAd leaves left). Claude card: product.jpg thumbnail, then the three /…-hf rows pop
 * on "commands" (172) staggered 0.12 s; tags on "this"/"shot". Out: fly-up at A.connect (Connect rises under it).
 */

const ROWS = [
  ["/miami-hf", "sunset boulevard"],
  ["/supercar-hf", "car in the shot"],
  ["/helicopter-hf", "aerial city"],
];
const rowAt = (i: number) => ws(172) - 0.05 + i * 0.12;

export const Commands: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.commands - 0.4 || t > A.connect + 0.05) return null;
  const enter = eOut(ramp(t, A.commands - 0.36, A.commands - 0.02));
  const exit = eIn(ramp(t, A.connect - 0.36, A.connect - 0.02));
  const drift = Math.sin(t * 0.9) * 0.35;
  const push = lerp(1, 1.03, ramp(t, A.commands, A.connect));
  const plus = pop(t, ws(172) - 0.05);
  const tagA = pop(t, ws(174) - 0.05);
  const tagB = pop(t, ws(175) - 0.05);

  return (
    <div style={{ ...fill, transform: `translate(${1400 * (1 - enter)}px, ${-1500 * exit}px)`, opacity: clamp(1 - exit * 4) }}>
      <div style={{ ...abs({ left: 40, top: 650 }), transformOrigin: "50% 40%", transform: `scale(${push}) rotate(${1 + drift}deg)` }}>
        <ClaudeCard w={1000}>
          <div style={{ padding: "36px 40px 40px" }}>
            <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
              <div style={{ width: 180, height: 180, borderRadius: 20, background: "#F2EEE8", display: "grid", placeItems: "center" }}>
                <ArtBottle w={120} h={150} />
              </div>
              <div style={{ fontFamily: MONO, fontSize: 28, lineHeight: 1.4, color: C.sub }}>
                product.jpg
                <div style={{ color: C.ink, opacity: clamp(plus * 2), transform: `translateX(${(1 - plus) * 24}px)` }}>+ 3 commands</div>
              </div>
            </div>
            {ROWS.map(([cmd, what], i) => {
              const p = pop(t, rowAt(i));
              const k = clamp(p);
              const hi = i === 0;
              // the row shell is there from the start (a list waiting to fill); its content pops on "commands"
              return (
                <div
                  key={cmd}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    marginTop: 20,
                    padding: "24px 28px",
                    borderRadius: 20,
                    border: `2px solid ${hi ? mix(C.cardLine, C.peachLn, k) : C.cardLine}`,
                    background: mix(C.soft, hi ? "#FBF8F4" : C.card, k),
                    boxShadow: hi ? `0 0 0 8px rgba(244,168,132,${0.16 * k})` : "none",
                    transform: `scale(${lerp(0.97, 1, p)})`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 20, flex: 1, opacity: clamp(ramp(t, rowAt(i), rowAt(i) + 0.1)), transform: `translateX(${(1 - p) * 40}px)` }}>
                    <Hf size={48} />
                    <span style={{ fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.peachInk }}>{cmd}</span>
                    <span style={{ fontFamily: MONO, fontSize: 24, color: C.lead, marginLeft: "auto" }}>{what}</span>
                  </div>
                </div>
              );
            })}
            <div style={{ display: "flex", gap: 14, marginTop: 26, height: 56 }}>
              <span style={{ display: "inline-flex", opacity: clamp(tagA * 3), transform: `scale(${tagA})`, transformOrigin: "0 50%" }}>
                <Tag text="GTA inspired" kind="salmon" />
              </span>
              <span style={{ display: "inline-flex", opacity: clamp(tagB * 3), transform: `scale(${tagB})`, transformOrigin: "0 50%" }}>
                <Tag text="3 shots" />
              </span>
            </div>
          </div>
        </ClaudeCard>
      </div>
    </div>
  );
};

export const commandsCues = (): Cue[] => [
  { t: A.commands - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // whip-pan in from GtaAd
  ...ROWS.map((_, i) => ({ t: rowAt(i) + 0.02, sfx: "pop", vol: 0.3 })),
  { t: ws(174) - 0.03, sfx: "pop_small", vol: 0.22 },
  { t: ws(175) - 0.03, sfx: "pop_small", vol: 0.22 },
];
