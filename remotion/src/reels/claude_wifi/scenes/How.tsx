import React from "react";
import { C, DISPLAY, MONO, clamp, eBack, eIn, eOut, fill, ramp } from "../../../theme/lib";
import { Card } from "../../../theme/ui";
import { A } from "../script";
import { Bolt, RouterGlyph } from "../ui_wifi";

/**
 * 3 · THE METHOD — "Here's how it works." — the paper 3-step strip.
 *
 * The salmon poster has just collapsed to a tile where this strip stands, so the three cards pop straight out of
 * that spot, left to right on the beat (A.how + 0.09 each), joined by two salmon arrows. Out: the strip grows 1.22
 * and slides left while fading, so the desktop window arriving from the right reads as one push, not a cut.
 */

const CARD_W = 300,
  CARD_H = 340,
  TOP = 700;
const XS = [70, 400, 730];

const ListIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={C.peachInk} strokeWidth={1.9} strokeLinecap="round">
    <path d="M3 7h18M3 12h18M3 17h18" />
    <circle cx="8" cy="7" r="2.6" fill={C.card} />
    <circle cx="16" cy="12" r="2.6" fill={C.card} />
    <circle cx="11" cy="17" r="2.6" fill={C.card} />
  </svg>
);

const STEPS: { n: string; label: string; icon: React.ReactNode }[] = [
  { n: "1", label: "find the router", icon: <RouterGlyph w={112} /> },
  { n: "2", label: "read every setting", icon: <ListIcon size={62} /> },
  { n: "3", label: "fix what's slow", icon: <Bolt size={60} /> },
];

const Arrow: React.FC<{ x: number; p: number }> = ({ x, p }) => (
  <svg width={35} height={26} viewBox="0 0 35 26" style={{ position: "absolute", left: x, top: TOP + CARD_H / 2 - 13, opacity: p }}>
    <path d="M2 13 H24" stroke={C.peachLn} strokeWidth={5} strokeLinecap="round" />
    <path d="M17 6 L26 13 L17 20" stroke={C.peachLn} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const How: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.how - 0.34 || t > A.app + 0.02) return null;

  const out = eIn(ramp(t, A.app - 0.4, A.app - 0.08)); // grows and slides left, into the desktop window
  const arrowIn = eOut(ramp(t, A.how + 0.16, A.how + 0.4));

  return (
    <div style={{ ...fill, transformOrigin: "380px 830px", transform: `translateX(${-460 * out}px) scale(${1 + 0.22 * out})`, opacity: 1 - out }}>
      <Arrow x={XS[0] + CARD_W} p={arrowIn} />
      <Arrow x={XS[1] + CARD_W} p={arrowIn} />

      {STEPS.map((s, i) => {
        const at = A.how + i * 0.09;
        const p = ramp(t, at, at + 0.34);
        const k = eBack(p);
        return (
          <div
            key={s.n}
            style={{
              position: "absolute",
              left: XS[i],
              top: TOP,
              opacity: clamp(p * 2.6),
              transform: `scale(${k}) translateY(${(1 - eOut(p)) * 26}px)`,
              transformOrigin: "50% 60%",
            }}
          >
            <Card w={CARD_W} style={{ height: CARD_H, padding: "22px 22px 20px", display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.1em", color: C.peachD }}>{s.n}</span>
              <div style={{ height: 74, display: "flex", alignItems: "center", marginTop: 8 }}>{s.icon}</div>
              <div style={{ marginTop: 10, fontFamily: DISPLAY, fontSize: 30, fontWeight: 800, lineHeight: 1.16, letterSpacing: "-0.025em", color: C.ink }}>{s.label}</div>
            </Card>
          </div>
        );
      })}
    </div>
  );
};
