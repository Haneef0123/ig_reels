import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Ticks } from "../../../theme/ui";
import { Dashboard, Redline } from "../parts";
import { A, S } from "../script";

/**
 * 2 · THE AUDIT — "And everyone can tell." → "It's the purple gradient, the glow, the emoji labels."
 *
 * The push out of Hook lands on a 1.85× crop of the same screen; four redlines stamp on, one per word. Then the crop
 * whips left and a strip of three tell cards arrives from the right, panning card to card on each spoken tell (cards
 * 800 wide, 860 apart — the approved spacing). It leaves by flying up as the 3/3 card rises (Three owns that frame).
 *
 * The before screen stays greyscale: the theme allows one accent, so the tells are named, not coloured.
 */

const ZOOM = 1.85;
const ORIGIN = "540px 700px"; // the push lands the screen just under the tag row, not behind the headline

/** Screen-space redline slots over the zoomed crop. */
const REDLINES: { text: string; x: number; y: number; rot: number; at: number }[] = [
  { text: "purple gradient", x: 300, y: 800, rot: -3, at: 0 },
  { text: "colored glow", x: 545, y: 955, rot: 2, at: 0.36 },
  { text: "emoji labels", x: 36, y: 1145, rot: -1.5, at: 0.66 },
  { text: "uneven spacing", x: 556, y: 1287, rot: -2, at: 0.88 },
];

const CARDS = [
  {
    n: "01",
    t: "purple gradient",
    code: "bg-gradient-to-r from-purple-500",
    art: (
      <div style={{ height: 250, borderRadius: 18, background: "linear-gradient(150deg,#FBF7FF,#EFE6FF 60%,#E7E0FF)", display: "grid", placeItems: "center", padding: "0 22px", border: "1px solid #E9D5FF" }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 38, lineHeight: 1.05, letterSpacing: "-0.03em", textAlign: "center", background: "linear-gradient(135deg,#6D28D9,#A855F7 45%,#6366F1)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
          Supercharge Your<br />Workflow With AI ✨
        </div>
      </div>
    ),
  },
  {
    n: "02",
    t: "the glow",
    code: "box-shadow: 0 0 80px",
    art: (
      <div style={{ height: 250, borderRadius: 18, background: "linear-gradient(150deg,#FBF7FF,#EFE6FF)", display: "grid", placeItems: "center", position: "relative", overflow: "hidden", border: "1px solid #E9D5FF" }}>
        <div style={{ position: "absolute", width: 230, height: 230, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(139,92,246,.75),rgba(139,92,246,0))" }} />
        <div style={{ position: "relative", width: 190, borderRadius: 12, background: "linear-gradient(180deg,#fff,#F6F0FF)", border: "1px solid #E9D5FF", boxShadow: "0 0 50px rgba(139,92,246,.55), inset 0 1px 0 #fff", padding: "10px 14px" }}>
          <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em", color: "#7C3AED" }}>💳 PAID THIS MONTH</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 800, color: "#3B0764", letterSpacing: "-0.03em" }}>$48,210</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 10, color: "#7C3AED", fontWeight: 700 }}>🔥 +12%!!</div>
        </div>
      </div>
    ),
  },
  {
    n: "03",
    t: "emoji labels",
    code: "--read-the-label",
    art: (
      <div style={{ height: 250, borderRadius: 18, background: "linear-gradient(150deg,#FBF7FF,#EFE6FF)", display: "flex", flexDirection: "column", gap: 6, justifyContent: "center", padding: "0 22px", border: "1px solid #E9D5FF" }}>
        {[["🏠", "Overview", true], ["📥", "Inbox", false], ["🚀", "Projects", false], ["👥", "Customers", false]].map(([e, n, on]) => (
          <div key={String(n)} style={{ display: "flex", alignItems: "center", gap: 8, height: 36, padding: "0 10px", borderRadius: 9, fontFamily: DISPLAY, fontSize: 15, color: on ? "#fff" : "#5B21B6", background: on ? "linear-gradient(90deg,#7C3AED,#6366F1)" : "rgba(255,255,255,.7)", border: on ? "none" : "1px solid #EDE0FF", boxShadow: on ? "0 8px 20px -8px rgba(124,58,237,.8)" : "none" }}>
            <span>{e}</span>{n}
            {n === "Projects" ? <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 9, padding: "1px 6px", borderRadius: 999, background: "#F3E8FF", color: "#7C3AED" }}>New 🚀</span> : null}
          </div>
        ))}
      </div>
    ),
  },
];

const STRIP_IN_A = 3.04; // after the four redlines have stamped, the crop whips left
const STRIP_IN_B = 3.30; // the strip is here as "It's the…" starts (3.14)
const PAN = 0.4;
const OUT_A = S.three - 0.34; // 5.74
const OUT_B = S.three + 0.04; // 6.12

export const Tells: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.tells - 0.06 || t > OUT_B) return null;

  const cropIn = eOut(ramp(t, S.tells - 0.06, S.tells + 0.14));
  const cropOut = eIn(ramp(t, STRIP_IN_A, STRIP_IN_B));
  const stripIn = eOut(ramp(t, STRIP_IN_A + 0.02, STRIP_IN_B));
  const out = eIn(ramp(t, OUT_A, OUT_B));

  // the strip pans one card per spoken tell
  const pan1 = eInOut(ramp(t, A.glow - 0.08, A.glow + PAN));
  const pan2 = eInOut(ramp(t, A.emoji - 0.08, A.emoji + PAN));
  const shift = 860 * (pan1 + pan2);

  return (
    <div style={{ ...fill, transform: `translateY(${-1500 * out}px)`, opacity: 1 - ramp(t, OUT_A + 0.06, OUT_B) }}>
      {/* the pushed-in screen + its redlines */}
      <div
        style={{
          ...fill,
          transformOrigin: ORIGIN,
          transform: `scale(${lerp(1, ZOOM, cropIn)}) translateX(${-1400 * cropOut}px)`,
          opacity: 1 - ramp(t, STRIP_IN_A - 0.02, STRIP_IN_A + 0.16),
        }}
      >
        <div style={{ ...abs({ left: 40, top: 636, width: 1000 }) }}>
          <Card w={1000}>
            <div style={{ height: 736 }}>
              <Dashboard />
            </div>
          </Card>
        </div>
      </div>

      {/* redlines live in screen space so they stay legible at 26 px, but ride the screen's whip */}
      <div style={{ ...abs({ inset: 0 }), transform: `translateX(${-1400 * cropOut}px)`, opacity: 1 - ramp(t, STRIP_IN_A - 0.02, STRIP_IN_A + 0.16) }}>
        {REDLINES.map((r) => {
          const p = pop(t, A.everyone + r.at, 0.3);
          if (t < A.everyone + r.at) return null;
          return (
            <div key={r.text} style={{ ...abs({ left: r.x, top: r.y }), opacity: clamp(p * 2), transform: `scale(${lerp(1.5, 1, p)})`, transformOrigin: "0 50%" }}>
              <Redline text={r.text} rot={r.rot} />
            </div>
          );
        })}
      </div>

      {/* the tell strip */}
      <div style={{ ...abs({ inset: 0 }), transform: `translateX(${1400 * (1 - stripIn)}px)`, opacity: stripIn > 0 ? 1 : 0 }}>
        {CARDS.map((c, i) => (
          <div key={c.n} style={{ ...abs({ left: 40 + i * 860 - shift, top: 666, width: 800 }) }}>
            <Card w={800} style={{ boxSizing: "border-box" }}>
              <div style={{ padding: "28px 34px 32px" }}>
                <div style={{ display: "flex", alignItems: "baseline" }}>
                  <span style={{ fontFamily: MONO, fontSize: 24, color: C.peachD }}>{c.n} / 03</span>
                  <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: C.lead }}>sign of slop</span>
                </div>
                <div style={{ fontFamily: DISPLAY, fontSize: 62, fontWeight: 800, letterSpacing: "-0.04em", marginTop: 10, lineHeight: 1, color: C.ink }}>{c.t}</div>
                <div style={{ marginTop: 26 }}>{c.art}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20 }}>
                  <span style={{ display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 17, background: C.peach, fontFamily: MONO, fontWeight: 700, fontSize: 22 }}>✕</span>
                  <span style={{ fontFamily: MONO, fontSize: 21, color: C.sub }}>{c.code}</span>
                </div>
              </div>
            </Card>
            {/* the selection ticks on the card the camera has centred */}
            <div style={{ ...abs({ inset: -14 }), opacity: 0.9 }}>
              <Ticks s={16} off={-14} k={i === 0 ? 1 : i === 1 ? pan1 : pan2} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
