import React from "react";
import { C, DISPLAY, MONO } from "../../theme/lib";

/**
 * Shared picture parts for unslop. The "before" screen is illustrative and greyscale on purpose: this theme allows
 * exactly one accent (salmon), so the slop tells are named in the redlines, never shown in purple. Every number on it is
 * example data and is tagged as such on screen.
 */

/** The vibecoded dashboard: light lavender glass, purple gradients, emoji labels, glow. 896 × 736 (scenes scale it). */
export const Dashboard: React.FC = () => {
  const nav: [string, string][] = [["🏠", "Overview"], ["📥", "Inbox"], ["🚀", "Projects"], ["👥", "Customers"], ["🧾", "Invoices"], ["📊", "Reports"]];
  const kpis: [string, string, string, string][] = [
    ["💳 PAID THIS MONTH", "$48,210", "🔥 +12%!!", "#7C3AED"],
    ["⏱ OVERDUE", "07", "✅ 3 less!!", "#16A34A"],
  ];
  const small: [string, string, string][] = [
    ["👥 ACTIVE USERS", "128", "🚀 4 new"],
    ["📉 CHURN · Q3", "2.1%", "✨ looking good"],
  ];
  return (
    <div style={{ width: 996, height: 736, display: "flex", background: "linear-gradient(150deg,#FBF7FF,#F1EAFF 55%,#E9E2FF)", position: "relative", overflow: "hidden", fontFamily: DISPLAY }}>
      <div style={{ position: "absolute", right: -90, top: -110, width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(167,139,250,.55),rgba(167,139,250,0))" }} />
      <div style={{ position: "absolute", left: 120, bottom: -150, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(236,72,153,.22),rgba(236,72,153,0))" }} />

      {/* sidebar */}
      <div style={{ width: 232, flex: "none", background: "linear-gradient(180deg,rgba(255,255,255,.86),rgba(255,255,255,.62))", borderRight: "1px solid #E9D5FF", padding: "18px 14px", display: "flex", flexDirection: "column", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 9, background: "linear-gradient(135deg,#A78BFA,#6D28D9)", display: "grid", placeItems: "center", color: "#fff", fontSize: 14, boxShadow: "0 6px 16px -4px rgba(124,58,237,.7)" }}>✦</div>
          <div style={{ fontWeight: 800, fontSize: 16, color: "#3B0764" }}>vibe.app</div>
          <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.06em", padding: "2px 6px", borderRadius: 999, background: "linear-gradient(90deg,#8B5CF6,#6366F1)", color: "#fff" }}>PRO</div>
          <div style={{ marginLeft: "auto", fontSize: 12 }}>🔔</div>
        </div>
        <div style={{ marginTop: 12, height: 34, borderRadius: 11, background: "#fff", border: "1px solid #E9D5FF", display: "flex", alignItems: "center", gap: 6, padding: "0 10px", fontSize: 12, color: "#7C3AED", boxShadow: "3px 3px 16px rgba(146,111,255,.22),-3px 3px 16px rgba(108,137,255,.22),-3px -3px 16px rgba(107,174,255,.22),3px -3px 16px rgba(255,193,74,.22)" }}>
          <span>🔍</span> Search anything...
          <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 9, border: "1px solid #E9D5FF", borderRadius: 4, padding: "1px 4px", color: "#A78BFA" }}>⌘K</span>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em", color: "#A78BFA", margin: "14px 0 6px 4px" }}>NAVIGATION</div>
        {nav.map(([e, n], i) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, height: 32, padding: "0 10px", borderRadius: 9, marginBottom: 3, fontSize: 13, color: i === 0 ? "#fff" : "#5B21B6", fontWeight: i === 0 ? 700 : 500, background: i === 0 ? "linear-gradient(90deg,#7C3AED,#6366F1)" : "transparent", boxShadow: i === 0 ? "0 8px 20px -8px rgba(124,58,237,.85)" : "none" }}>
            <span style={{ fontSize: 12 }}>{e}</span>
            {n}
            {i === 1 ? <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 9, padding: "1px 6px", borderRadius: 999, background: "#EC4899", color: "#fff" }}>12</span> : null}
            {i === 2 ? <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 9, padding: "1px 6px", borderRadius: 999, background: "#F3E8FF", border: "1px solid #E9D5FF", color: "#7C3AED" }}>New 🚀</span> : null}
          </div>
        ))}
        <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em", color: "#A78BFA", margin: "12px 0 6px 4px" }}>PLANS</div>
        {[["🌐 Enterprise", "18"], ["💼 Business", "64"], ["⚡ Pro", "210"], ["🌱 Starter", "480"]].map(([n, c]) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, height: 26, padding: "0 10px", fontSize: 12, color: "#6D28D9" }}>
            {n}
            <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 9, padding: "1px 6px", borderRadius: 999, background: "#F3E8FF", border: "1px solid #E9D5FF", color: "#7C3AED" }}>{c}</span>
          </div>
        ))}
        <div style={{ marginTop: "auto", padding: "10px 12px", borderRadius: 11, background: "linear-gradient(135deg,#7C3AED,#EC4899)", boxShadow: "0 10px 24px -10px rgba(124,58,237,.9)" }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: "#fff" }}>Upgrade to Pro ✨</div>
          <div style={{ fontSize: 9, color: "#F5D0FE", marginTop: 1 }}>Unlock AI superpowers</div>
        </div>
      </div>

      {/* main */}
      <div style={{ flex: 1, padding: "18px 22px", position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.08em", color: "#A78BFA" }}>📊 OVERVIEW · DEMO DATA</div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
            <span style={{ fontSize: 10, padding: "4px 10px", borderRadius: 999, background: "rgba(255,255,255,.85)", border: "1px solid #E9D5FF", color: "#6D28D9", whiteSpace: "nowrap" }}>✨ Introducing 2.0</span>
          </div>
        </div>
        <div style={{ marginTop: 6, fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, background: "linear-gradient(90deg,#6D28D9,#A855F7 45%,#6366F1)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Welcome back, Damir! 👋</div>
        <div style={{ marginTop: 4, fontSize: 14, color: "#6D28D9", opacity: 0.85 }}>Here’s what’s happening with your business today ✨</div>

        <div style={{ display: "flex", gap: 22, marginTop: 14 }}>
          {kpis.map(([lab, num, delta, col]) => (
            <div key={lab} style={{ flex: 1, padding: "12px 14px", borderRadius: 14, background: "linear-gradient(180deg,rgba(255,255,255,.95),rgba(246,240,255,.9))", border: "1px solid #E9D5FF", boxShadow: "0 14px 34px -18px rgba(124,58,237,.55),inset 0 1px 0 #fff" }}>
              <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em", color: "#7C3AED" }}>{lab}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#3B0764", letterSpacing: "-0.03em" }}>{num}</div>
              <div style={{ fontSize: 10, color: col, fontWeight: 700 }}>{delta}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          {small.map(([lab, num, delta]) => (
            <div key={lab} style={{ flex: 1, padding: "10px 14px", borderRadius: 12, background: "rgba(255,255,255,.8)", border: "1px solid #EDE0FF", boxShadow: "0 10px 26px -18px rgba(124,58,237,.45)" }}>
              <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em", color: "#8B5CF6" }}>{lab}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#3B0764" }}>{num}</div>
              <div style={{ fontSize: 10, color: "#7C3AED" }}>{delta}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 10, padding: "12px 16px 8px", borderRadius: 14, background: "linear-gradient(180deg,rgba(255,255,255,.95),rgba(248,243,255,.9))", border: "1px solid #E9D5FF", boxShadow: "0 16px 40px -22px rgba(124,58,237,.55)" }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em", color: "#7C3AED" }}>📈 REVENUE</span>
            <span style={{ marginLeft: "auto", fontSize: 9, color: "#16A34A", fontWeight: 700 }}>📈 +4.2% this month!!</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#3B0764", letterSpacing: "-0.03em" }}>$124,860.40</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 128, marginTop: 6 }}>
            {[52, 72, 58, 92, 66, 80, 48].map((h, i) => (
              <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: "7px 7px 2px 2px", background: "linear-gradient(180deg,#DDD6FE,#A855F7 55%,#7C3AED)", boxShadow: "0 0 18px rgba(139,92,246,.45)" }} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
            {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => (
              <div key={d} style={{ flex: 1, textAlign: "center", fontFamily: MONO, fontSize: 8, color: "#A78BFA" }}>{d}</div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center" }}>
          {[["INV-2048", "Paid"], ["INV-2047", "Overdue"]].map(([id, st]) => (
            <div key={id} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 9, background: "rgba(255,255,255,.8)", border: "1px solid #EDE0FF", fontSize: 10, color: "#5B21B6" }}>
              🧾 {id}
              <span style={{ fontFamily: MONO, fontSize: 8, padding: "1px 5px", borderRadius: 999, background: st === "Paid" ? "#DCFCE7" : "#FEF3C7", color: st === "Paid" ? "#15803D" : "#B45309" }}>{st}</span>
            </div>
          ))}
          <div style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 999, fontSize: 10, color: "#6D28D9", background: "rgba(255,255,255,.85)", border: "1px solid #E9D5FF", boxShadow: "0 8px 20px -12px rgba(124,58,237,.6)" }}>✨ AI insights <span>→</span></div>
        </div>
      </div>
    </div>
  );
};

/** A salmon redline tag with an ✕, as used over the before screen. */
export const Redline: React.FC<{ text: string; rot?: number; scale?: number; style?: React.CSSProperties }> = ({ text, rot = 0, scale = 1, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      background: C.peach,
      color: C.ink,
      fontFamily: MONO,
      fontSize: 26,
      padding: "10px 20px",
      borderRadius: 14,
      boxShadow: "0 16px 32px -12px rgba(151,83,60,.6)",
      whiteSpace: "nowrap",
      transform: `rotate(${rot}deg) scale(${scale})`,
      ...style,
    }}
  >
    <span style={{ display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 17, background: C.card, fontWeight: 700, fontSize: 22 }}>✕</span>
    {text}
  </div>
);

/** The nine passes, in the repo's order (README "Passes", SKILL.md step 5). */
export const PASSES = ["SPACING", "COLOR", "ICONS", "COPY", "TYPE", "LAYOUT", "DETAILS", "VISUALS", "MOTION"];
