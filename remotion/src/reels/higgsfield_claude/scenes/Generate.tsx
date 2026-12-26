import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, MONO, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Pill, Tag } from "../../../theme/ui";
import { A, ws } from "../script";
import { ArtBottle, ArtDuel, ArtSunset, ClaudeCard, Hf, UserMsg } from "../ui_hf";
import { SalmonBg } from "./Credits";

/**
 * 2 · THE NEWS — "Three days to generate unlimited images and videos on Claude" (words 5–14).
 * Rises in (fly-up) at A.gen. A Claude chat: the ask, then the higgsfield tool row pops on "generate" (ws 8) with a
 * salmon "● generating" tag while the empty slots shimmer; sunset pops on "images" (ws 10), perfume on "and" (ws 11),
 * the wide film tile on "videos" (ws 12); the tag flips to green "✓ done" as that last tile lands.
 * Out: push into the card (×2.4 about its centre, fading) while salmon arrives (salmonW) for Credits at A.paid.
 */

const L = 40,
  T = 640,
  CW = 1000,
  CH = 950;
const CX = L + CW / 2,
  CY = T + CH / 2;
const TW = 452,
  TH = 270,
  FH = 226; // tile sizes (two squares-ish + one wide)

const Slot: React.FC<{ t: number; at: number; w: number; h: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ t, at, w, h, children, style }) => {
  const p = pop(t, at - 0.05, 0.32);
  const on = t >= at - 0.05;
  const shimmer = ((t * 0.9) % 1) * (w + 400) - 200;
  const gen = t >= ws(8) - 0.05; // shimmer only once the tool is running
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 20, overflow: "hidden", background: C.soft, ...style }}>
      {gen && !on ? <div style={{ ...abs({ top: 0, bottom: 0, left: shimmer - 100, width: 200 }), background: "linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.9),rgba(255,255,255,0))" }} /> : null}
      {on ? <div style={{ ...abs({ inset: 0 }), transform: `scale(${lerp(0.6, 1, p)})`, opacity: clamp(ramp(t, at - 0.05, at + 0.07)) }}>{children}</div> : null}
    </div>
  );
};

export const Generate: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.gen - 0.4 || t > A.paid + 0.05) return null;

  const rise = eOut(ramp(t, A.gen - 0.36, A.gen - 0.02));
  const push = eIn(ramp(t, A.paid - 0.34, A.paid - 0.04));
  const drift = Math.sin(t * 0.9) * 0.35;

  const tool = pop(t, ws(8) - 0.05, 0.3);
  const doneAt = ws(12) + 0.22;
  const done = ramp(t, doneAt, doneAt + 0.2);
  const tagImg = pop(t, ws(10) - 0.05, 0.28);
  const tagVid = pop(t, ws(12) - 0.05, 0.28);

  return (
    <>
      {t < A.paid - 0.04 ? <SalmonBg t={t} /> : null}
      <div style={{ ...fill, transformOrigin: `${CX}px ${CY}px`, transform: `translateY(${1500 * (1 - rise)}px) scale(${lerp(1, 2.4, push)})`, opacity: clamp(1 - push * 1.2) }}>
        <div style={{ ...abs({ left: L, top: T }), transformOrigin: "50% 50%", transform: `rotate(${-1.2 + drift + (1 - rise) * 4}deg)` }}>
          <ClaudeCard w={CW} style={{ height: CH }}>
            <div style={{ padding: "26px 40px 0" }}>
              <UserMsg>make a sunset poster, a perfume ad and a film shot</UserMsg>

              <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 20, height: 58, fontFamily: MONO, fontSize: 28, color: "#5A574F" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 16, opacity: clamp(tool * 2), transform: `translateX(${(1 - tool) * -20}px)` }}>
                  <Hf size={44} />
                  <span>higgsfield · generate_image ×3</span>
                </span>
                <span style={{ marginLeft: "auto", position: "relative", height: 54, width: 230, transform: `scale(${t > ws(8) - 0.05 ? lerp(0.6, 1, tool) : 0})`, transformOrigin: "100% 50%" }}>
                  <span style={{ ...abs({ right: 0, top: 0 }), opacity: 1 - clamp(done * 3), transform: `scale(${1 - 0.3 * clamp(done * 3)})`, transformOrigin: "100% 50%" }}>
                    <Tag text="● generating" kind="salmon" size={26} />
                  </span>
                  <span style={{ ...abs({ right: 0, top: 0 }), opacity: done, transform: `scale(${lerp(0.7, 1, pop(t, doneAt, 0.26))})`, transformOrigin: "100% 50%" }}>
                    <Tag text="✓ done" kind="green" size={26} />
                  </span>
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: `${TW}px ${TW}px`, gap: 16, marginTop: 22 }}>
                <Slot t={t} at={ws(10)} w={TW} h={TH}>
                  <ArtSunset w={TW} h={TH} id="gen" />
                </Slot>
                <Slot t={t} at={ws(11)} w={TW} h={TH}>
                  <div style={{ width: TW, height: TH, background: `linear-gradient(160deg,${C.peachLt},${C.peach} 70%,${C.peachLn})`, display: "grid", placeItems: "center" }}>
                    <ArtBottle w={180} h={216} />
                  </div>
                </Slot>
                <Slot t={t} at={ws(12)} w={TW * 2 + 16} h={FH} style={{ gridColumn: "span 2" }}>
                  <ArtDuel w={TW * 2 + 16} h={FH} />
                  <div style={{ ...abs({ left: 20, bottom: 18 }) }}>
                    <Pill text="video · 5 s" dot={C.peachLn} size={22} />
                  </div>
                </Slot>
              </div>

              <div style={{ display: "flex", gap: 14, marginTop: 24 }}>
                <Tag text="example output" size={22} style={{ color: C.lead }} />
                <span style={{ display: "inline-flex", opacity: clamp(tagImg * 2), transform: `scale(${t > ws(10) - 0.05 ? tagImg : 0})` }}>
                  <Tag text="images" size={28} />
                </span>
                <span style={{ display: "inline-flex", opacity: clamp(tagVid * 2), transform: `scale(${t > ws(12) - 0.05 ? tagVid : 0})` }}>
                  <Tag text="video" size={28} />
                </span>
              </div>
            </div>
          </ClaudeCard>
        </div>
      </div>
    </>
  );
};

/** Rise whoosh is clockCues' exit. Tool row, three tiles, done, then the push into salmon with a low impact. */
export const generateCues = (): Cue[] => [
  { t: ws(8) - 0.05, sfx: "pop_small", vol: 0.28 },
  { t: ws(10) - 0.05, sfx: "pop", vol: 0.32 },
  { t: ws(11) - 0.05, sfx: "pop", vol: 0.3 },
  { t: ws(12) - 0.05, sfx: "pop", vol: 0.34 },
  { t: ws(12) + 0.22, sfx: "pop_small", vol: 0.24 }, // ✓ done
  { t: A.paid - 0.38, sfx: "whoosh_fast", vol: 0.46 },
  { t: A.paid - 0.04, sfx: "impact", vol: 0.3 },
];
