import React from "react";
import { AbsoluteFill } from "remotion";
import { DarkBg, Stage, type CamKey } from "../../theme/kit";
import { C, DISPLAY, MONO, abs } from "../../theme/lib";
import { Av, Tag, Ticks } from "../../theme/ui";

/**
 * cv_ats covers: 1080x1920, key content inside the central 1080x1080 grid crop (y 420–1500).
 * 62 → 87 is the owner's real, observed ATS score (reels/cv_ats/facts.md).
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

const Strike: React.FC<{ text: string; rot: number }> = ({ text, rot }) => (
  <span style={{ position: "relative", display: "inline-block", background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 18, padding: "10px 26px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, letterSpacing: "-0.03em", color: C.lead, transform: `rotate(${rot}deg)`, boxShadow: "0 16px 30px -18px rgba(70,58,46,.4)" }}>
    {text}
    <span style={{ ...abs({ left: 18, right: 18, top: "50%", height: 6 }), background: C.peachLn, borderRadius: 3, transform: "rotate(-4deg)" }} />
  </span>
);

/* ================================================================ A · the score */
export const CoverA: React.FC = () => (
  <AbsoluteFill>
    <Stage t={0} cam={CAM}>
      <div style={{ ...abs({ left: 0, right: 0, top: 500 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.28em", color: C.sub }}>MY CV · ATS SCORE</div>
      <div style={{ ...abs({ left: 0, right: 0, top: 560 }), display: "flex", justifyContent: "center", alignItems: "center", gap: 30, fontFamily: DISPLAY, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.07em" }}>
        <span style={{ fontSize: 230, color: C.lead }}>62</span>
        <span style={{ fontSize: 150, color: C.peachLn }}>→</span>
        <span style={{ fontSize: 330, color: C.ink }}>
          <Chip pad={26}>87</Chip>
        </span>
      </div>
      <div style={{ ...abs({ left: 80, right: 80, top: 960 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 600, fontSize: 76, lineHeight: 1.08, letterSpacing: "-0.04em", color: C.lead }}>
        Your CV isn't bad.
        <br />
        <span style={{ color: C.ink, fontWeight: 800 }}>It's average.</span>
      </div>
      <Sticker text="fix 5 things, not 50" top={1200} size={54} />
      <div style={{ ...abs({ left: 0, right: 0, top: 1350, display: "flex", gap: 16, justifyContent: "center" }) }}>
        <Tag text="paste the job ad" size={30} />
        <Tag text="10 min" size={30} />
      </div>
      <Handle />
    </Stage>
  </AbsoluteFill>
);

/* ================================================================ B · the hook */
export const CoverB: React.FC = () => (
  <AbsoluteFill>
    <Stage t={0} cam={CAM}>
      <div style={{ ...abs({ left: 0, right: 0, top: 480 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.28em", color: C.sub }}>WHY YOUR CV GETS SKIPPED</div>
      <div style={{ ...abs({ left: 40, right: 40, top: 540 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 132, lineHeight: 1.0, letterSpacing: "-0.06em", color: C.lead }}>
        Nobody rejects
        <br />
        your CV for
        <br />
        <span style={{ color: C.ink }}>
          being <Chip pad={20}>bad</Chip>
        </span>
      </div>
      <div style={{ ...abs({ left: 60, right: 60, top: 990, display: "flex", flexWrap: "wrap", gap: 22, justifyContent: "center" }) }}>
        <Strike text="Results-driven" rot={-3} />
        <Strike text="Passionate" rot={2} />
        <Strike text="Detail-oriented" rot={-1.5} />
      </div>
      <Sticker text="it's this. fix it in 10 min" top={1300} size={52} rot={2} />
      <Handle />
    </Stage>
  </AbsoluteFill>
);

/* ================================================================ C · dark, the average stamp */
const bar = (w: number, o = 1) => <div style={{ height: 18, width: `${w}%`, borderRadius: 9, background: "#DAD6CF", opacity: o, marginTop: 16 }} />;
export const CoverC: React.FC = () => (
  <AbsoluteFill>
    <Stage t={0} cam={CAM}>
      <DarkBg t={0} />
      <div style={{ ...abs({ left: 0, right: 0, top: 470 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.28em", color: "#9A948B" }}>WHAT THE RECRUITER SEES</div>
      <div style={{ ...abs({ left: 300, top: 540, width: 480, height: 620 }), background: C.card, borderRadius: 30, padding: "40px 38px", transform: "rotate(-2deg)", boxShadow: "0 40px 80px -30px rgba(0,0,0,.6)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Av t="you" size={84} bg="#EDE9E3" />
          <div style={{ flex: 1 }}>
            {bar(80)}
            {bar(50, 0.7)}
          </div>
        </div>
        <div style={{ marginTop: 34, padding: "10px 14px", borderRadius: 10, background: "#E4E0DA", fontFamily: MONO, fontSize: 32, lineHeight: 1.35, fontWeight: 600, color: C.lead }}>Results-driven professional with…</div>
        {bar(94, 0.6)}
        {bar(86, 0.6)}
        {bar(70, 0.6)}
        {bar(90, 0.5)}
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 800 }), textAlign: "center" }}>
        <span style={{ position: "relative", display: "inline-block", padding: "8px 40px", border: `5px solid ${C.peachLn}`, background: C.peach, borderRadius: 14, fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, letterSpacing: "-0.05em", color: C.ink, transform: "rotate(-9deg)", boxShadow: "0 30px 60px -24px rgba(0,0,0,.6)" }}>
          <Ticks s={22} off={-14} />
          AVERAGE
        </span>
      </div>
      <div style={{ ...abs({ left: 80, right: 80, top: 1230 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 600, fontSize: 70, lineHeight: 1.08, letterSpacing: "-0.04em", color: "#9A948B" }}>
        AI wrote it that way.
        <br />
        <span style={{ color: C.cream, fontWeight: 800 }}>Here's the fix.</span>
      </div>
      <Handle dark />
    </Stage>
  </AbsoluteFill>
);
