import React from "react";
import { AbsoluteFill } from "remotion";
import { DarkBg, Stage, type CamKey } from "../../theme/kit";
import { C, DISPLAY, MONO, abs } from "../../theme/lib";
import { Tag } from "../../theme/ui";

/**
 * nvidia_ceo covers: 1080x1920, key content inside the central 1080x1080 crop (y 420–1500).
 * Numbers are the ones on screen in the reel: −28% through Fri Nov 20, +37% intraday high Nov 23 (CNBC); 11 days = Nov 12 → Nov 23.
 */
const CAM: CamKey[] = [[0, 1, 0, 0]];

const Handle: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div style={{ ...abs({ left: 0, right: 0, top: 1740 }), textAlign: "center", fontFamily: MONO, fontSize: 26, letterSpacing: "0.3em", color: dark ? "#9A948B" : C.sub }}>HANEEFBUILDS.AI</div>
);

const Sticker: React.FC<{ text: string; top: number; size?: number; rot?: number }> = ({ text, top, size = 52, rot = -3 }) => (
  <div style={{ ...abs({ left: 0, right: 0, top }), textAlign: "center" }}>
    <span style={{ display: "inline-block", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 18, padding: "14px 34px", fontFamily: DISPLAY, fontWeight: 800, fontSize: size, letterSpacing: "-0.025em", color: C.ink, transform: `rotate(${rot}deg)`, boxShadow: "0 22px 40px -20px rgba(151,83,60,.5)" }}>{text}</span>
  </div>
);

const Chip: React.FC<{ children: React.ReactNode; pad?: number }> = ({ children, pad = 14 }) => (
  <span style={{ position: "relative", display: "inline-block", padding: `0 ${pad}px` }}>
    <span style={{ ...abs({ left: 0, right: 0, top: 12, bottom: 14 }), background: C.peach, borderRadius: 22, transform: "rotate(-1.5deg)" }} />
    <span style={{ position: "relative" }}>{children}</span>
  </span>
);

/* ================================================================ A · the numbers */
export const CoverA: React.FC = () => (
  <AbsoluteFill>
    <Stage t={0} cam={CAM}>
      <div style={{ ...abs({ left: 0, right: 0, top: 520 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.28em", color: C.sub }}>NVIDIA · 11 DAYS</div>
      <div style={{ ...abs({ left: 0, right: 0, top: 570 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 220, lineHeight: 1, letterSpacing: "-0.065em", color: C.lead }}>−28%</div>
      <div style={{ ...abs({ left: 0, right: 0, top: 790 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 340, lineHeight: 1, letterSpacing: "-0.07em", color: C.ink }}>
        <Chip pad={28}>+37%</Chip>
      </div>
      <div style={{ ...abs({ left: 90, right: 90, top: 1190 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 600, fontSize: 52, lineHeight: 1.14, letterSpacing: "-0.03em", color: C.lead }}>
        one person left, then returned.
        <br />
        <span style={{ color: C.ink, fontWeight: 800 }}>does your project have one?</span>
      </div>
      <Sticker text="key-person risk" top={1370} />
      <div style={{ ...abs({ left: 0, right: 0, top: 1480 }), textAlign: "center", fontFamily: MONO, fontSize: 22, color: C.lead }}>NVDA · Nov 12–23 · source: CNBC · +37% = intraday high</div>
      <Handle />
    </Stage>
  </AbsoluteFill>
);

/* ================================================================ B · the question */
export const CoverB: React.FC = () => (
  <AbsoluteFill>
    <Stage t={0} cam={CAM}>
      <div style={{ ...abs({ left: 0, right: 0, top: 500 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.28em", color: C.sub }}>KEY-PERSON RISK</div>
      <div style={{ ...abs({ left: 50, right: 50, top: 570 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, lineHeight: 1.0, letterSpacing: "-0.06em", color: C.lead }}>
        If you're out
        <br />
        for a week,
        <br />
        <span style={{ color: C.ink }}>does it</span>
        <br />
        <span style={{ color: C.ink }}>
          <Chip pad={22}>still run?</Chip>
        </span>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1230, display: "flex", gap: 18, justifyContent: "center" }) }}>
        <Tag text="NVDA −28%" size={34} />
        <Tag text="then +37%" size={34} />
        <Tag text="11 days" size={34} />
      </div>
      <Sticker text="Nvidia just showed why" top={1330} size={52} />
      <div style={{ ...abs({ left: 0, right: 0, top: 1465 }), textAlign: "center", fontFamily: MONO, fontSize: 22, color: C.lead }}>NVDA · Nov 12–23 · source: CNBC · +37% = intraday high</div>
      <Handle />
    </Stage>
  </AbsoluteFill>
);

/* ================================================================ C · dark pop */
export const CoverC: React.FC = () => (
  <AbsoluteFill style={{ background: C.dark }}>
    <DarkBg t={0} />
    <div style={{ ...abs({ left: 0, right: 0, top: 500 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.3em", color: "#9A948B" }}>NVIDIA · 11 DAYS</div>
    <div style={{ ...abs({ left: 0, right: 0, top: 560 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 262, lineHeight: 0.95, letterSpacing: "-0.07em", color: C.cream }}>
      One
      <br />
      person
      <span style={{ display: "inline-block", width: 48, height: 48, background: C.peach, marginLeft: 12, borderRadius: 5 }} />
    </div>
    <div style={{ ...abs({ left: 0, right: 0, top: 1130, display: "flex", gap: 24, justifyContent: "center" }) }}>
      {[
        ["−28%", "out"],
        ["+37%", "back"],
      ].map(([n, l]) => (
        <div key={n} style={{ background: "rgba(255,255,255,.08)", border: "2px solid rgba(255,255,255,.14)", borderRadius: 28, padding: "20px 40px", textAlign: "center" }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 96, letterSpacing: "-0.05em", color: C.cream, lineHeight: 1 }}>{n}</div>
          <div style={{ fontFamily: MONO, fontSize: 26, color: "#A39D94", marginTop: 6 }}>{l}</div>
        </div>
      ))}
    </div>
    <Sticker text="does your project have one?" top={1340} size={46} rot={-2} />
    <div style={{ ...abs({ left: 0, right: 0, top: 1470 }), textAlign: "center", fontFamily: MONO, fontSize: 22, color: "#8A8780" }}>NVDA · Nov 12–23 · source: CNBC · +37% = intraday high</div>
    <Handle dark />
  </AbsoluteFill>
);
