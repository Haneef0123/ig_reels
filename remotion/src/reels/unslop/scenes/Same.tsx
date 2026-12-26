import React from "react";
import { C, DISPLAY, MONO, abs, eIn, eOut, fill, lerp, ramp } from "../../../theme/lib";
import { Bar, Card } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 10 · SAME APP — "Same app."
 *
 * The 3×3 grid has just collapsed: its last tile is this split card, which grows 0.2 → 1 about (540, 980) — the point
 * on its own 50 % line — and settles from a 3° tilt to −1.2°. One browser bar across the top, then a 50 / 50 split:
 * the grey vibecoded screen on the left ("BEFORE · 6 SLOP TELLS"), the same product after nine passes on the right
 * ("AFTER · 9 PASSES"). Both panels wipe in left → right so "Same app." lands on a finished picture.
 *
 * It leaves by pushing INTO the after panel: scale 1 → 4.2 about (780, 1060) while the right panel brightens, then the
 * push goes black — the parent's darkW is already rising, so this is the "lights out" into the Designed beat, no cut.
 */

/* ---------------------------------------------------------------- geometry (stage px) */
const LEFT = 50;
const TOP = 636;
const W = 980; // border-box: 2 + 976 + 2
const HALF = 488; // 976 / 2 — the split is exactly stage x 540, the card's own pivot
const BODY_H = 716;

/* ---------------------------------------------------------------- timing */
const IN_A = S.same - 0.24; // 25.18 — the grid's last tile is this small card
const IN_B = S.same + 0.04; // 25.46 — full size
const SW_A = S.same - 0.12; // 25.30 — the panels start wiping in
const SW_B = A.same - 0.02; // 25.62 — finished, two frames before "Same app."
const OUT_A = S.dark - 0.04; // 26.02 — the push into the after panel
const OUT_B = S.dark + 0.26; // 26.32 — 4.2×, the word "Designed." slams on this frame
const DIM_A = S.dark + 0.14; // 26.20 — lights out
const DIM_B = S.dark + 0.26; // 26.32
const FADE_A = 26.3; // the card is only a dark wash by now
const OUT_NULL = S.dark + 0.28; // 26.34

/** The after panel's three rows. */
const ROWS: [string, string][] = [
  ["Clients", "128"],
  ["Invoices", "14"],
  ["Churn", "2.1%"],
];

/** A left → right wipe: p = 0 hides the panel from the right, p = 1 is whole. */
const clip = (p: number): string => `inset(0 ${(1 - p) * 100}% 0 0)`;

export const Same: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_NULL) return null;

  /* ---- the card: collapse in, breathe, push into the after panel ---- */
  const enter = eOut(ramp(t, IN_A, IN_B));
  // a slow 1.00 → 1.008 breath that returns to exactly 1.000 on OUT_A, so the pivot can move without a jump
  const alive = 1 + 0.008 * Math.min(ramp(t, IN_B, OUT_A - 0.12), 1 - ramp(t, OUT_A - 0.12, OUT_A));
  const push = eIn(ramp(t, OUT_A, OUT_B));
  const s = lerp(0.2, 1, enter) * alive * lerp(1, 3.3, push);
  const settle = lerp(3, -1.2, eOut(ramp(t, IN_A, IN_B)));
  const rot = lerp(settle, 0, eOut(ramp(t, OUT_A - 0.14, OUT_A))); // flat before the pivot moves
  const dy = 2 * ramp(t, IN_B, OUT_A);
  const opacity = 1 - ramp(t, FADE_A, OUT_NULL);

  /* ---- the panels wipe in left → right, then the salmon seam seals them ---- */
  const sweepL = eOut(ramp(t, SW_A, SW_B - 0.06));
  const sweepR = eOut(ramp(t, SW_A + 0.06, SW_B));
  const seam = ramp(t, SW_A + 0.12, SW_B - 0.06);

  /* ---- exit: the after panel brightens, then the push goes dark ---- */
  const bright = 0.6 * ramp(t, OUT_A + 0.02, OUT_A + 0.16);
  const dim = eIn(ramp(t, DIM_A, DIM_B));

  return (
    <div style={{ ...fill, opacity, transformOrigin: t < OUT_A ? "540px 980px" : "780px 1060px", transform: `scale(${s}) rotate(${rot}deg) translateY(${dy}px)` }}>
      <div style={{ ...abs({ left: LEFT, top: TOP, width: W }) }}>
        <Card w={W} style={{ boxSizing: "border-box" }}>
          <Bar title="the same screen" />

          <div style={{ position: "relative", height: BODY_H, display: "flex" }}>
            {/* ---------------------------------------------------------------- BEFORE */}
            <div
              style={{
                width: HALF,
                height: BODY_H,
                flex: "none",
                background: "linear-gradient(150deg,#FBF7FF,#EFE6FF)",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                clipPath: clip(sweepL),
              }}
            >
              {/* compact light-slop screen: lavender glass, purple gradient, emoji labels */}
              <div
                style={{
                  width: 490,
                  height: 640,
                  flex: "none",
                  boxSizing: "border-box",
                  background: "linear-gradient(150deg,#FBF7FF,#F0E8FF 60%,#E9E2FF)",
                  border: "1px solid #E9D5FF",
                  borderRadius: 14,
                  boxShadow: "0 12px 26px -14px rgba(76,29,149,.35)",
                  padding: "16px 18px 12px",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", right: -60, top: -70, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(167,139,250,.6),rgba(167,139,250,0))" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 8, position: "relative" }}>
                  <div style={{ width: 26, height: 26, borderRadius: 8, background: "linear-gradient(135deg,#A78BFA,#6D28D9)", display: "grid", placeItems: "center", color: "#fff", fontSize: 12, flex: "none" }}>✦</div>
                  <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 18, color: "#3B0764" }}>vibe.app</div>
                  <div style={{ fontFamily: MONO, fontSize: 8, padding: "2px 6px", borderRadius: 999, background: "linear-gradient(90deg,#8B5CF6,#6366F1)", color: "#fff" }}>PRO</div>
                  <div style={{ marginLeft: "auto", fontSize: 11 }}>🔔</div>
                </div>

                <div style={{ marginTop: 12, fontFamily: DISPLAY, fontWeight: 800, fontSize: 28, letterSpacing: "-0.03em", lineHeight: 1.1, background: "linear-gradient(90deg,#6D28D9,#A855F7 45%,#6366F1)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                  Welcome back, Damir! 👋
                </div>
                <div style={{ marginTop: 3, fontFamily: DISPLAY, fontSize: 11, color: "#6D28D9", opacity: 0.85 }}>Here’s what’s happening today ✨</div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginTop: 12 }}>
                  {[["💳 PAID", "$48,210"], ["⏱ OVERDUE", "07"], ["👥 USERS", "128"]].map(([k, v]) => (
                    <div key={k} style={{ border: "1px solid #E9D5FF", borderRadius: 11, background: "linear-gradient(180deg,#fff,#F8F3FF)", padding: "8px 10px", boxShadow: "0 10px 24px -18px rgba(124,58,237,.6)" }}>
                      <div style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.08em", color: "#7C3AED" }}>{k}</div>
                      <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 20, color: "#3B0764", letterSpacing: "-0.02em" }}>{v}</div>
                    </div>
                  ))}
                </div>

                <div style={{ flex: 1, minHeight: 0, marginTop: 10, border: "1px solid #E9D5FF", borderRadius: 12, background: "rgba(255,255,255,.8)", padding: "10px 12px", display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "baseline" }}>
                    <div style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em", color: "#7C3AED" }}>📈 REVENUE</div>
                    <div style={{ marginLeft: "auto", fontFamily: DISPLAY, fontSize: 8, color: "#16A34A", fontWeight: 700 }}>📈 +4.2%!!</div>
                  </div>
                  <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 22, color: "#3B0764", letterSpacing: "-0.03em" }}>$124,860.40</div>
                  <div style={{ flex: 1, minHeight: 0, display: "flex", alignItems: "flex-end", gap: 8, marginTop: 6 }}>
                    {[52, 72, 58, 92, 66, 80, 48].map((h, i) => (
                      <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: "6px 6px 2px 2px", background: "linear-gradient(180deg,#DDD6FE,#A855F7 55%,#7C3AED)", boxShadow: "0 0 14px rgba(139,92,246,.4)" }} />
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
                  <div style={{ fontFamily: DISPLAY, fontSize: 9, padding: "4px 9px", borderRadius: 999, background: "rgba(255,255,255,.85)", border: "1px solid #E9D5FF", color: "#6D28D9" }}>✨ AI insights →</div>
                  <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.14em", color: "#7C3AED", marginLeft: "auto" }}>BEFORE · 6 SLOP TELLS</div>
                </div>
              </div>
            </div>

            {/* ---------------------------------------------------------------- AFTER */}
            <div
              style={{
                width: HALF,
                height: BODY_H,
                flex: "none",
                position: "relative",
                background: "#F7F5F1",
                padding: "32px 32px 26px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                clipPath: clip(sweepR),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 26, height: 26, borderRadius: 6, background: C.ink, flex: "none" }} />
                <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, letterSpacing: "-0.03em", color: C.ink }}>ledger</div>
                <div style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 16, letterSpacing: "0.18em", color: C.peachD, whiteSpace: "nowrap" }}>AFTER · 9 PASSES</div>
              </div>

              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, letterSpacing: "-0.03em", lineHeight: 1.1, color: C.ink, marginTop: 40 }}>Welcome back, Damir</div>

              <div style={{ width: 64, height: 3, background: C.peach, marginTop: 18 }} />

              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 84, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink, marginTop: 22 }}>$48,210</div>
              <div style={{ fontFamily: MONO, fontSize: 16, letterSpacing: "0.18em", color: C.sub, marginTop: 6 }}>REVENUE · NOVEMBER</div>

              <div style={{ flex: 1 }} />

              <div style={{ height: 2, background: "#E6E2DB" }} />
              {ROWS.map(([k, v], i) => (
                <div key={k} style={{ display: "flex", alignItems: "baseline", padding: "15px 0", borderBottom: i < ROWS.length - 1 ? "2px solid #EFECE7" : "none" }}>
                  <span style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: 28, color: C.sub }}>{k}</span>
                  <span style={{ marginLeft: "auto", fontFamily: DISPLAY, fontWeight: 800, fontSize: 28, letterSpacing: "-0.02em", color: C.ink }}>{v}</span>
                </div>
              ))}

              {/* the push brightens the panel before the lights go out */}
              <div style={{ ...abs({ inset: 0 }), background: "#FFFDFA", opacity: bright, pointerEvents: "none" }} />
            </div>

            {/* the 4 px seam on the 50 % line — it lands as the two wipes meet */}
            <div style={{ ...abs({ left: HALF - 2, top: 0, width: 4, height: BODY_H }), background: C.peach, opacity: seam }} />
          </div>
        </Card>
      </div>

      {/* lights out: the push ends as a dark wash, so the dark beat opens out of this card */}
      <div style={{ ...fill, background: C.darkD, opacity: dim, pointerEvents: "none" }} />
    </div>
  );
};
