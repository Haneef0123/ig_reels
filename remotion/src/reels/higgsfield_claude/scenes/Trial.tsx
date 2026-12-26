import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, ws } from "../script";
import { ArtBottle, ArtDuel, ArtSunset } from "../ui_hf";

/**
 * 13 · TRIAL — "If you're new, you get three days of free unlimited generation." (185–195)
 * Callback to the Clock card. In: whip-pan from the right. "new users" tag on "new" (187); "3" slams on "three" (190),
 * HRS counts 0→72 with ticks, "days" on 191, then the clock counts down one tick a second; "free" chip on 193; the
 * generation strip pops tiles from "free" on (and keeps going, scrolling left); ∞ + "unlimited" on 194.
 * Out: fly-up at A.sale.
 */

const THREE = ws(190);
const CD = THREE + 0.45; // countdown starts: first second ticks off at CD + 1
const T0 = ws(193) - 0.05; // first generation tile
const DT = clamp((ws(195) - ws(193)) / 4, 0.1, 0.2);
const SLOT = 104; // 92 tile + 12 gap
const SLOTS = 7;
const pad2 = (n: number) => String(n).padStart(2, "0");

const Thumb: React.FC<{ k: number }> = ({ k }) => (
  <div style={{ width: 92, height: 92, borderRadius: 14, overflow: "hidden", flex: "none" }}>
    {k % 3 === 0 ? (
      <ArtSunset w={92} h={92} id={`tr${k}`} />
    ) : k % 3 === 1 ? (
      <div style={{ width: 92, height: 92, background: "linear-gradient(160deg,#F7D9B8,#E9926E)", display: "grid", placeItems: "center" }}>
        <ArtBottle w={62} h={74} />
      </div>
    ) : (
      <ArtDuel w={92} h={92} />
    )}
  </div>
);

export const Trial: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.newUser - 0.4 || t > A.sale + 0.05) return null;
  const enter = eOut(ramp(t, A.newUser - 0.36, A.newUser - 0.02));
  const exit = eIn(ramp(t, A.sale - 0.36, A.sale - 0.02));
  const drift = Math.sin(t * 0.9) * 0.35;
  const push = lerp(1, 1.03, ramp(t, A.newUser, A.sale));

  const slam = ramp(t, THREE - 0.05, THREE + 0.17);
  const days = pop(t, ws(191) - 0.05);
  const free = pop(t, ws(193) - 0.05);
  const inf = pop(t, ws(194) - 0.05);
  const newU = pop(t, ws(187) - 0.05);

  // clock: 00:00:00 → HRS counts to 72 on "three" → counts down one second at a time
  const hrsUp = Math.round(72 * eOut(ramp(t, THREE - 0.05, THREE + 0.4)));
  const left = 72 * 3600 - Math.max(0, Math.floor(t - CD));
  const clock = t < CD + 1 ? [hrsUp, 0, 0] : [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60];

  // generation strip: tile k pops at T0 + k·DT; once 7 are in, the strip slides one slot per new tile
  const u = (t - T0) / DT;
  const n = Math.min(60, Math.floor(u));
  const s = n - 1 + eOut(clamp((u - n) / 0.6));
  const scroll = Math.max(0, s - (SLOTS - 1)) * SLOT;

  return (
    <div style={{ ...fill, transform: `translate(${1400 * (1 - enter)}px, ${-1500 * exit}px)`, opacity: clamp(1 - exit * 4) }}>
      <div
        style={{
          ...abs({ left: 70, top: 650, width: 940 }),
          boxSizing: "border-box",
          padding: "46px 56px 44px",
          background: C.card,
          border: `2px solid ${C.cardLine}`,
          borderRadius: 30,
          boxShadow: "0 34px 70px -24px rgba(70,58,46,.30), 0 10px 24px -8px rgba(70,58,46,.12)",
          transformOrigin: "50% 40%",
          transform: `scale(${push}) rotate(${1.2 + drift}deg)`,
        }}
      >
        <div style={{ fontFamily: MONO, fontSize: 28, letterSpacing: "0.14em", color: C.lead }}>NEW USERS · FREE</div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 24, marginTop: 10, height: 250 }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 300, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.82, color: C.ink, opacity: clamp(slam * 3), transform: `scale(${lerp(1.9, 1, eOut(slam))})`, transformOrigin: "50% 80%" }}>3</span>
          <span style={{ fontFamily: DISPLAY, fontSize: 110, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, paddingBottom: 14, color: C.ink, opacity: clamp(days * 3), transform: `translateY(${(1 - days) * 24}px)` }}>days</span>
          <span style={{ marginBottom: 22, background: C.peach, borderRadius: 18, padding: "0 22px", fontFamily: DISPLAY, fontSize: 92, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.12, color: C.ink, opacity: clamp(free * 3), transform: `scale(${free}) rotate(-2deg)`, transformOrigin: "20% 60%" }}>free</span>
        </div>

        <div style={{ display: "flex", gap: 18, marginTop: 30 }}>
          {clock.map((v, i) => (
            <div key={i} style={{ flex: 1, textAlign: "center", background: C.ink, color: C.peach, borderRadius: 18, padding: "16px 0", fontFamily: MONO, fontSize: 84, fontWeight: 700, lineHeight: 1.1 }}>
              {pad2(v)}
              <div style={{ fontSize: 20, color: "#9a948b", letterSpacing: "0.2em", lineHeight: 1.4 }}>{["HRS", "MIN", "SEC"][i]}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 20, marginTop: 30, height: 92 }}>
          <div style={{ position: "relative", width: SLOTS * SLOT - 12, height: 92, overflow: "hidden", flex: "none" }}>
            {Array.from({ length: Math.max(0, n + 1) }, (_, k) => k)
              .filter((k) => k >= n - SLOTS - 1)
              .map((k) => {
                const p = pop(t, T0 + k * DT, 0.24);
                return (
                  <div key={k} style={{ ...abs({ left: k * SLOT - scroll, top: 0 }), opacity: clamp(ramp(t, T0 + k * DT, T0 + k * DT + 0.08)), transform: `scale(${lerp(0.4, 1, p)})` }}>
                    <Thumb k={k} />
                  </div>
                );
              })}
          </div>
          <div style={{ width: 92, height: 92, borderRadius: 14, background: C.ink, color: C.peach, display: "grid", placeItems: "center", fontFamily: MONO, fontSize: 64, fontWeight: 700, opacity: clamp(inf * 3), transform: `scale(${inf})` }}>∞</div>
        </div>

        <div style={{ height: 2, background: "#EFECE7", margin: "32px 0 24px" }} />
        <div style={{ display: "flex", gap: 14, height: 56 }}>
          <span style={{ display: "inline-flex", opacity: clamp(newU * 3), transform: `scale(${newU})`, transformOrigin: "0 50%" }}>
            <Tag text="new users" />
          </span>
          <span style={{ display: "inline-flex", opacity: clamp(inf * 3), transform: `scale(${inf})`, transformOrigin: "0 50%" }}>
            <Tag text="unlimited" kind="green" />
          </span>
        </div>
      </div>
    </div>
  );
};

export const trialCues = (): Cue[] => {
  const out: Cue[] = [
    { t: A.newUser - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // whip-pan in from Connect
    { t: ws(187) - 0.03, sfx: "pop_small", vol: 0.2 }, // new users tag
    { t: THREE - 0.03, sfx: "pop", vol: 0.34 }, // "3" slams
    ...Array.from({ length: 6 }, (_, i) => ({ t: THREE + i * 0.07, sfx: "type_tick", vol: 0.16, len: 0.2 })), // HRS 0→72
    { t: ws(193) - 0.03, sfx: "pop", vol: 0.3 }, // free chip
    { t: ws(194) - 0.03, sfx: "pop_small", vol: 0.26 }, // ∞ + unlimited
  ];
  for (let k = 1; CD + k < A.sale - 0.3; k++) out.push({ t: CD + k, sfx: "type_tick", vol: 0.14, len: 0.2 }); // countdown seconds
  for (let k = 0; k < 10 && T0 + k * DT < A.sale - 0.36; k++) out.push({ t: T0 + k * DT + 0.02, sfx: "pop_small", vol: 0.18 }); // tiles
  return out;
};
