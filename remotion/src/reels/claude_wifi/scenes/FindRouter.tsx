import React from "react";
import { C, MONO, abs, clamp, eIn, eInOut, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { A } from "../script";
import { RouterGlyph } from "../ui_wifi";

/**
 * FindRouter — "Claude finds your router on its own."
 *
 * One white card rises from below while the router glyph keeps rising inside it (a second, 200 px lag, so the card
 * arrives as a room and the router arrives as the thing in it). A salmon scan arc sweeps a full turn and lands on
 * "finds", the three faint rings breathe the whole time, and the green `found` tag + the typed 192.168.1.1 land on
 * the same word. Out: the card slides left and shrinks to 0.9 while the login card enters from the right.
 */

const L = 100;
const T = 660;
const W = 880;
/** card content width: 880 − 2×2 border − 2×40 padding */
const IW = W - 4 - 80;
const HERO_H = 500;
const CX = IW / 2; // 398 — hero centre
const CY = 235;
const FOUND = A.router + 0.34;
const OUT = A.password - 0.44;

export const FindRouter: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.router - 0.38 || t > A.password + 0.02) return null;

  const rise = eOut(ramp(t, A.router - 0.38, A.router + 0.04));
  const riseGlyph = eOut(ramp(t, A.router - 0.3, A.router + 0.24));
  const exit = eIn(ramp(t, OUT, A.password - 0.1));
  const foundP = ramp(t, FOUND, FOUND + 0.16);
  const scanP = eInOut(ramp(t, A.router - 0.45, FOUND + 0.08));

  const typedP = ramp(t, A.router + 0.12, A.router + 0.36);
  const n = Math.floor(typedP * 11 + 0.0001);
  const typed = "192.168.1.1".slice(0, n);
  /** the pill is already there while the scan runs — empty, with a searching pulse, until the address lands */
  const pillP = ramp(t, A.router - 0.3, A.router - 0.1);
  const labelP = ramp(t, FOUND, FOUND + 0.14);
  const rowP = ramp(t, A.router + 0.5, A.router + 0.66);

  // the scan arc turns ~1.1 revolutions and settles on the found beat, then only breathes
  const ang = -110 + 400 * scanP + (t > FOUND ? Math.sin((t - FOUND) * 1.6) * 3 : 0);
  const arcOp = clamp(ramp(t, A.router - 0.5, A.router - 0.28)) * lerp(1, 0.4, foundP);
  const ping = ramp(t, FOUND, FOUND + 0.5);
  const drift = Math.sin(t * 0.8) * 0.3;

  return (
    <div
      style={{
        ...abs({ left: L, top: T, width: W }),
        transform: `translateY(${(1 - rise) * 820}px) translateX(${-1180 * exit}px) scale(${1 - 0.1 * exit}) rotate(${-1 + drift}deg)`,
        transformOrigin: "50% 45%",
        opacity: clamp(ramp(t, A.router - 0.38, A.router - 0.2) * 1.6) * (1 - 0.9 * exit),
      }}
    >
      <Card w={W} style={{ padding: "30px 40px 34px" }}>
        {/* header */}
        <div style={{ display: "flex", alignItems: "center", height: 52 }}>
          <span style={{ fontFamily: MONO, fontSize: 26, color: C.sub }}>router · living room</span>
          <div style={{ position: "relative", width: 190, height: 48, marginLeft: "auto" }}>
            <span style={{ ...abs({ right: 0, top: 0 }), display: "inline-flex", opacity: 1 - clamp(foundP * 3) }}>
              <Tag text="searching" size={26} />
            </span>
            <span
              style={{
                ...abs({ right: 0, top: 0 }),
                display: "inline-flex",
                transformOrigin: "100% 50%",
                transform: `scale(${clamp(pop(t, FOUND, 0.28), 0, 1.2)})`,
                opacity: clamp(foundP * 3),
              }}
            >
              <Tag text="found" kind="green" size={26} />
            </span>
          </div>
        </div>

        {/* router + scan */}
        <div style={{ position: "relative", height: HERO_H, marginTop: 0 }}>
          <svg width={480} height={480} style={abs({ left: CX - 240, top: CY - 240 })}>
            {[132, 168, 204].map((r, k) => (
              <circle
                key={r}
                cx={240}
                cy={240}
                r={r}
                fill="none"
                stroke={C.peachLn}
                strokeWidth={2}
                opacity={0.09 + 0.09 * Math.sin(t * 1.1 + k * 1.6)}
              />
            ))}
            <circle
              cx={240}
              cy={240}
              r={lerp(126, 252, eOut(ping))}
              fill="none"
              stroke={C.peach}
              strokeWidth={4}
              opacity={0.5 * (1 - ping)}
            />
            {arcOp > 0 ? (
              <g transform={`rotate(${ang} 240 240)`}>
                <circle
                  cx={240}
                  cy={240}
                  r={184}
                  fill="none"
                  stroke={C.peach}
                  strokeWidth={10}
                  strokeLinecap="round"
                  strokeDasharray="196 1160"
                  opacity={arcOp}
                />
              </g>
            ) : null}
          </svg>

          <div style={{ position: "absolute", left: (IW - 620) / 2, top: 58, transform: `translateY(${(1 - riseGlyph) * 200}px)` }}>
            <RouterGlyph w={620} />
          </div>
        </div>

        {/* address pill */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              height: 66,
              minWidth: 430,
              padding: "0 28px",
              borderRadius: 34,
              background: C.soft,
              border: `2px solid ${C.cardLine}`,
              opacity: clamp(pillP * 2),
              transform: `translateY(${(1 - eOut(pillP)) * 14}px)`,
            }}
          >
            <span style={{ fontFamily: MONO, fontSize: 30, letterSpacing: "0.03em", color: C.ink }}>{typed}</span>
            {n === 0 ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 9, marginLeft: 2 }}>
                {[0, 1, 2].map((k) => (
                  <span key={k} style={{ width: 9, height: 9, borderRadius: 5, background: C.lead, opacity: 0.25 + 0.5 * Math.max(0, Math.sin(t * 3.2 - k * 0.7)) }} />
                ))}
              </span>
            ) : null}
            {n > 0 && n < 11 && t < A.router + 0.44 ? (
              <span style={{ display: "inline-block", width: 3, height: 32, background: C.peach, marginLeft: 3 }} />
            ) : null}
            <span style={{ fontFamily: MONO, fontSize: 30, color: C.sub, marginLeft: 10, opacity: labelP }}>· found</span>
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 7,
                background: C.green,
                marginLeft: 12,
                transform: `scale(${pop(t, FOUND + 0.04, 0.3)})`,
                opacity: labelP,
              }}
            />
          </div>
        </div>

        {/* admin page opens */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            height: 30,
            marginTop: 22,
            fontFamily: MONO,
            fontSize: 24,
            color: C.sub,
            opacity: clamp(rowP * 2),
            transform: `translateY(${(1 - eOut(rowP)) * 10}px)`,
          }}
        >
          <span style={{ width: 10, height: 10, background: C.peach, flex: "none" }} />
          admin page open
        </div>
      </Card>
    </div>
  );
};
