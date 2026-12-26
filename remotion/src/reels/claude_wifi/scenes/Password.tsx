import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { A } from "../script";
import { Check } from "../ui_wifi";

/**
 * Password — "All you have to do is type your router's admin password."
 *
 * The login card arrives from the right as the router card leaves to the left. Ten dots land one per beat from
 * A.password + 0.55, the caret keeps time, the cursor crosses the card and presses Connect on A.type + 0.5, and the
 * button commits to green with a ✓ and a `connected` chip. The caption states the one thing worth saying out loud:
 * the password is typed by the person, Claude never touches it. Out: the card swells to 1.15 and fades while the
 * magnifier sweeps in over it.
 */

const L = 90;
const T = 650;
const W = 900;
const T0 = A.password + 0.55; // first dot
const DOT = 0.07;
/** Connect lands on A.type + 0.5 — but never before the last dot has landed (the voice can outrun the form). */
const PRESS = Math.max(A.type + 0.5, T0 + 10 * DOT + 0.14);
const BTN_H = 104;

export const Password: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.password - 0.32 || t > A.detective + 0.02) return null;

  const enter = eOut(ramp(t, A.password - 0.32, A.password + 0.04));
  const exit = eIn(ramp(t, A.detective - 0.44, A.detective - 0.1));

  const focus = ramp(t, T0 - 0.25, T0 + 0.05);
  const dots = Math.min(10, Math.floor(Math.max(0, (t - T0) / DOT) + 0.00001));

  const press = Math.sin(ramp(t, PRESS - 0.12, PRESS + 0.12) * Math.PI);
  const conn = eOut(ramp(t, PRESS + 0.12, PRESS + 0.3));
  const chip = pop(t, PRESS + 0.34, 0.3);

  // the cursor crosses the card and lands on the button's right half
  const cp = eOut(ramp(t, PRESS - 0.46, PRESS - 0.06));
  const cx = lerp(900, 664, cp) + Math.sin(t * 0.9) * 3;
  const cy = lerp(720, 536, cp) + Math.cos(t * 1.1) * 3;
  const cvis = ramp(t, PRESS - 0.46, PRESS - 0.36);

  const blink = Math.floor(t * 2.4) % 2 === 0;
  const caretOn = t >= T0 - 0.12 && (blink || dots < 10);

  const field = (label: string, node: React.ReactNode, peach: number) => (
    <div>
      <div style={{ height: 26, fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", textTransform: "uppercase", color: C.sub }}>{label}</div>
      <div
        style={{
          marginTop: 6,
          height: 96,
          borderRadius: 18,
          background: C.soft,
          border: `2px solid ${peach > 0.5 ? C.peachLn : C.cardLine}`,
          boxShadow: `0 0 0 ${4 * peach}px rgba(244,168,132,.16)`,
          display: "flex",
          alignItems: "center",
          padding: "0 28px",
          boxSizing: "border-box",
        }}
      >
        {node}
      </div>
    </div>
  );

  return (
    <div
      style={{
        ...abs({ left: L, top: T, width: W }),
        transform: `translateX(${(1 - enter) * 1250}px) rotate(${lerp(1.6, 0, enter)}deg) scale(${1 + 0.15 * exit})`,
        transformOrigin: "50% 42%",
        opacity: clamp(ramp(t, A.password - 0.28, A.password - 0.12) * 1.8) * (1 - 0.97 * exit),
      }}
    >
      <Card w={W} style={{ padding: "44px 48px 40px" }}>
        <div style={{ position: "relative" }}>
          {/* header */}
          <div style={{ display: "flex", alignItems: "center", height: 60 }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 52, fontWeight: 800, letterSpacing: "-0.035em", color: C.ink }}>Router admin</span>
            <span style={{ marginLeft: "auto", display: "inline-flex", transform: `scale(${clamp(pop(t, A.password + 0.02, 0.3), 0, 1.2)})`, transformOrigin: "100% 50%" }}>
              <Tag text="DHCP · WPA2" size={26} />
            </span>
          </div>
          <div style={{ height: 42, fontFamily: MONO, fontSize: 30, color: C.sub }}>192.168.1.1</div>

          {/* user */}
          <div style={{ marginTop: 34 }}>
            {field(
              "user",
              <span style={{ fontFamily: DISPLAY, fontSize: 34, fontWeight: 600, color: C.lead }}>admin</span>,
              0,
            )}
          </div>

          {/* password */}
          <div style={{ marginTop: 22 }}>
            {field(
              "password",
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                {Array.from({ length: 10 }, (_, i) => {
                  const at = T0 + i * DOT;
                  if (i >= dots) return null;
                  const p = clamp(pop(t, at, 0.16), 0, 1.2);
                  return <span key={i} style={{ width: 20, height: 20, borderRadius: 10, background: C.ink, flex: "none", opacity: clamp(p * 3), transform: `scale(${p})` }} />;
                })}
                {caretOn ? <span style={{ width: 3, height: 42, background: C.peach, marginLeft: 6, flex: "none" }} /> : null}
              </div>,
              focus,
            )}
          </div>

          {/* connect */}
          <div style={{ position: "relative", marginTop: 34 }}>
            <div style={{ position: "relative", height: BTN_H, transform: `scale(${1 - 0.07 * press})`, transformOrigin: "50% 50%" }}>
              <div style={{ ...abs({ inset: 0 }), background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 22, boxSizing: "border-box", opacity: 1 - conn }} />
              <div style={{ ...abs({ inset: 0 }), background: C.green, border: "3px solid #2E9A3F", borderRadius: 22, boxSizing: "border-box", opacity: conn }} />
              <div style={{ ...abs({ inset: 0 }), display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
                <span style={{ ...abs({ inset: 0 }), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 38, fontWeight: 800, letterSpacing: "-0.02em", color: C.ink, opacity: 1 - conn }}>Connect</span>
                <span style={{ ...abs({ inset: 0 }), display: "flex", alignItems: "center", justifyContent: "center", gap: 14, opacity: conn }}>
                  <Check size={38} color="#fff" />
                  <span style={{ fontFamily: DISPLAY, fontSize: 38, fontWeight: 800, letterSpacing: "-0.02em", color: "#fff" }}>Connected</span>
                </span>
              </div>
            </div>

            {/* connected chip — pops above the button's right end */}
            <div style={{ ...abs({ right: 26, top: -28 }), transform: `scale(${clamp(chip, 0, 1.2)})`, transformOrigin: "100% 100%", opacity: clamp(chip * 3) }}>
              <Tag text="connected" kind="green" size={24} />
            </div>

            {/* cursor */}
            <div style={{ ...abs({ left: cx, top: cy }), opacity: cvis, transform: `scale(${1 - 0.12 * press})` }}>
              <svg width={64} height={64} viewBox="0 0 24 24">
                <path d="M4 2l15 9-6.5 1.6L16 20l-3 1.4-3.4-7.3L4 18z" fill={C.ink} stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </Card>

      {/* the true bit, said plainly */}
      <div
        style={{
          marginTop: 26,
          textAlign: "center",
          fontFamily: MONO,
          fontSize: 24,
          color: C.sub,
          opacity: clamp(ramp(t, A.type - 0.1, A.type + 0.14) * 2) * (1 - clamp(exit * 4)),
          transform: `translateY(${(1 - eOut(ramp(t, A.type - 0.1, A.type + 0.14))) * 10}px)`,
        }}
      >
        you type it · Claude never touches the password
      </div>
    </div>
  );
};
