import React from "react";
import { C, DISPLAY, MONO, clamp, eIn, eInOut, eOut, fill, lerp, mix, ramp } from "../../../theme/lib";
import { Card, ClaudeMark, Cursor } from "../../../theme/ui";
import { A } from "../script";

/**
 * 4 · THE APP — "Open the Claude desktop app, switch to code" — the window.
 *
 * The strip of steps slides off left and this window arrives from the right on the same beat, so the two moves
 * read as one camera push. Inside: the sidebar rows stack in, then the cursor glides onto `Code` and clicks it on
 * A.code (the tab dips 1 → 0.86 → 1 and fills salmon), and the composer lights up with `desktop app · Code`.
 * Out: the whole window pushes into the composer (1.9×, fading) — the prompt card rises under that push.
 */

const L = 60,
  T = 620,
  W = 960;
const BAR_H = 76,
  SIDE_W = 250,
  BODY_H = 640;

const PANE_L = L + 2 + SIDE_W; // 312
const PANE_W = W - SIDE_W; // 710
const COMPOSER_TOP = T + 2 + BAR_H + BODY_H - 24 - 160; // 1154
/** The composer centre in stage px — the push ends here. */
const CX = PANE_L + 26 + (PANE_W - 52) / 2; // 667
const CY = COMPOSER_TOP + 80; // 1234

const NAV = ["New chat", "Chats", "Projects", "Artifacts", "Customize"];

export const Desktop: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.app - 0.36 || t > A.say + 0.02) return null;

  const enter = eOut(ramp(t, A.app - 0.36, A.app + 0.0)); // slides in from the right
  const push = eIn(ramp(t, A.say - 0.42, A.say - 0.08)); // through the composer
  const tabs = eOut(ramp(t, A.app + 0.06, A.app + 0.3));
  const fillP = ramp(t, A.code - 0.02, A.code + 0.14); // Code turns salmon on the click
  const glide = eInOut(ramp(t, A.code - 0.26, A.code - 0.02));
  const press = Math.sin(ramp(t, A.code, A.code + 0.24) * Math.PI); // 0 → 1 → 0
  const composer = eOut(ramp(t, A.app + 0.2, A.app + 0.46)); // the composer is part of the app, not the click

  return (
    <div style={{ ...fill, transform: `translateX(${(1 - enter) * 1240}px)` }}>
      <div style={{ ...fill, transformOrigin: `${CX}px ${CY}px`, transform: `scale(${lerp(1, 1.9, push)})`, opacity: clamp(1 - push * 1.08) }}>
        <div style={{ position: "absolute", left: L, top: T }}>
          <Card w={W} style={{ height: BAR_H + BODY_H }}>
            {/* window bar */}
            <div style={{ position: "relative", height: BAR_H, display: "flex", alignItems: "center", padding: "0 30px", borderBottom: "2px solid #EFECE7" }}>
              {["#EE9A92", "#EED38E", "#CFCBC4"].map((c) => (
                <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c, marginRight: 9 }} />
              ))}
              <div style={{ position: "absolute", left: 0, right: 0, textAlign: "center", fontFamily: MONO, fontSize: 28, fontWeight: 500, color: "#3A3833" }}>Claude</div>
            </div>

            <div style={{ position: "relative", height: BODY_H, display: "flex" }}>
              {/* sidebar */}
              <div style={{ position: "relative", width: SIDE_W, borderRight: "2px solid #EFECE7", padding: "18px 18px 0", boxSizing: "border-box" }}>
                {NAV.map((n, i) => {
                  const at = A.app + 0.04 + i * 0.05;
                  const p = eOut(ramp(t, at, at + 0.28));
                  const dim = i >= 3;
                  const active = i === 1;
                  return (
                    <div
                      key={n}
                      style={{
                        height: 52,
                        borderRadius: 14,
                        padding: "0 16px",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        background: active ? C.soft : "transparent",
                        fontFamily: DISPLAY,
                        fontSize: 26,
                        fontWeight: active ? 700 : 500,
                        color: dim ? C.lead : C.ink,
                        opacity: clamp(p * 2.4) * (dim ? 0.82 : 1),
                        transform: `translateX(${(1 - p) * -18}px)`,
                      }}
                    >
                      <span style={{ width: 8, height: 8, borderRadius: 4, background: active ? C.peach : dim ? "#D6D2CB" : C.cardLine, flex: "none" }} />
                      {n}
                    </div>
                  );
                })}

                <div
                  style={{
                    position: "absolute",
                    left: 18,
                    right: 18,
                    bottom: 20,
                    height: 52,
                    borderRadius: 26,
                    border: `2px solid #F2C9B4`,
                    background: C.peachLt,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    fontFamily: DISPLAY,
                    fontSize: 24,
                    fontWeight: 800,
                    color: C.ink,
                    opacity: clamp(ramp(t, A.app + 0.26, A.app + 0.5) * 2.4),
                  }}
                >
                  <span style={{ color: C.peachD }}>+</span> New chat
                </div>
              </div>

              {/* chat pane */}
              <div style={{ position: "relative", width: W - SIDE_W, height: BODY_H }}>
                <div style={{ display: "flex", gap: 12, padding: "18px 26px 0", opacity: tabs }}>
                  {["Chat", "Code"].map((tab) => {
                    const code = tab === "Code";
                    const f = code ? fillP : 1 - fillP;
                    const sf = code ? press : 0;
                    return (
                      <span
                        key={tab}
                        style={{
                          height: 54,
                          padding: "0 26px",
                          borderRadius: 27,
                          display: "inline-flex",
                          alignItems: "center",
                          fontFamily: DISPLAY,
                          fontSize: 26,
                          fontWeight: code ? 800 : 600,
                          background: code ? mix(C.soft, C.peach, fillP) : mix(C.peach, C.soft, fillP),
                          border: `2px solid ${code ? mix(C.cardLine, C.peachLn, fillP) : C.cardLine}`,
                          color: mix(C.sub, C.ink, f),
                          transform: `scale(${1 - 0.14 * sf})`,
                          transformOrigin: `50% 50%`,
                        }}
                      >
                        {tab}
                      </span>
                    );
                  })}
                </div>

                {/* a real new chat, so the pane is not blank */}
                <div style={{ position: "absolute", left: 26, right: 26, top: 96 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: clamp(composer * 2.2) }}>
                    <ClaudeMark size={54} color={C.peachInk} />
                    <div>
                      <div style={{ fontFamily: DISPLAY, fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>Hey, Haneef.</div>
                      <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 4 }}>your slow Wi-Fi · start here</div>
                    </div>
                  </div>
                  {["Fix my slow Wi-Fi", "Read my router settings", "Block a stranger on my network"].map((x, i) => {
                    const p2 = eOut(ramp(t, A.app + 0.34 + i * 0.07, A.app + 0.58 + i * 0.07));
                    return (
                      <div key={x} style={{ marginTop: 14, border: `2px solid ${C.cardLine}`, borderRadius: 16, padding: "12px 18px", display: "flex", alignItems: "center", gap: 12, fontFamily: DISPLAY, fontSize: 24, fontWeight: 600, color: C.ink, background: "#FCFBF9", opacity: clamp(p2 * 2.4), transform: `translateY(${(1 - p2) * 10}px)` }}>
                        <span style={{ color: C.peachInk, fontWeight: 800 }}>→</span> {x}
                      </div>
                    );
                  })}
                </div>

                {/* composer */}
                <div
                  style={{
                    position: "absolute",
                    left: 26,
                    right: 26,
                    top: BODY_H - 24 - 160,
                    height: 160,
                    boxSizing: "border-box",
                    border: `2px solid ${C.cardLine}`,
                    borderRadius: 22,
                    background: "#FCFBF9",
                    padding: "20px 24px",
                    display: "flex",
                    flexDirection: "column",
                    opacity: clamp(composer * 2.2),
                  }}
                >
                  <div style={{ fontFamily: MONO, fontSize: 28, color: C.lead }}>Ask Claude…</div>
                  <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{fillP > 0.5 ? "desktop app · Code" : "desktop app · Chat"}</span>
                    <span style={{ width: 46, height: 46, borderRadius: 23, background: fillP > 0.5 ? C.peach : "#E9E5DE", display: "grid", placeItems: "center", flex: "none" }}>
                      <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={fillP > 0.5 ? C.ink : C.lead} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 19V5M5 12l7-7 7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* the click on Code */}
        <div style={{ position: "absolute", left: lerp(640, 498, glide), top: lerp(906, 738, glide), opacity: clamp(ramp(t, A.code - 0.28, A.code - 0.16) * 1.6) }}>
          <Cursor size={54} />
        </div>
      </div>
    </div>
  );
};
