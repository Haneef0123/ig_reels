import React from "react";
import { AbsoluteFill } from "remotion";
import { Stage, type CamKey } from "../../theme/kit";
import { C, DISPLAY, MONO, abs } from "../../theme/lib";
import { RepoIcon, Star, Tag } from "../../theme/ui";

/** Scroll-stopping covers: 1080x1920, key content inside the central 1080x1080 crop (y 420–1500). */

const PICKS: [string, string, string][] = [
  ["HyperFrames", "87.6K", "HTML → video"],
  ["GSAP skills", "18.8K", "official easing"],
  ["Blender MCP", "35.2K", "3D scenes"],
  ["Video Shotcraft", "21.9K", "product promos"],
];
const CAM: CamKey[] = [[0, 1, 0, 0]];

const Handle: React.FC = () => (
  <div style={{ ...abs({ left: 0, right: 0, top: 1740 }), textAlign: "center", fontFamily: MONO, fontSize: 26, letterSpacing: "0.3em", color: C.sub }}>HANEEFBUILDS.AI</div>
);

const Sticker: React.FC<{ text: string; top: number; size?: number }> = ({ text, top, size = 42 }) => (
  <div style={{ ...abs({ left: 0, right: 0, top }), textAlign: "center" }}>
    <span style={{ display: "inline-block", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 16, padding: "12px 28px", fontFamily: DISPLAY, fontWeight: 800, fontSize: size, letterSpacing: "-0.02em", transform: "rotate(-3deg)", boxShadow: "0 22px 40px -20px rgba(151,83,60,.5)" }}>{text}</span>
  </div>
);

/* ================================================================ A · type first */
export const CoverA: React.FC = () => (
  <AbsoluteFill>
    <Stage t={0} cam={CAM}>
      <div style={{ ...abs({ left: 0, right: 0, top: 540 }), textAlign: "center", fontFamily: MONO, fontSize: 24, letterSpacing: "0.28em", color: C.sub }}>MOTION · REPOS</div>
      <div style={{ ...abs({ left: 60, right: 60, top: 600 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 176, lineHeight: 0.92, letterSpacing: "-0.06em" }}>
        <div>
          20{" "}
          <span style={{ position: "relative", display: "inline-block" }}>
            <span style={{ ...abs({ left: -12, right: -12, top: 10, bottom: 16 }), background: C.peach, borderRadius: 18, transform: "rotate(-2deg)" }} />
            <span style={{ position: "relative" }}>FREE</span>
          </span>
        </div>
        <div>REPOS</div>
      </div>
      <div style={{ ...abs({ left: 100, right: 100, top: 960 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 600, fontSize: 46, lineHeight: 1.18, color: C.lead }}>
        that turn Claude into
        <br />
        <span style={{ color: C.ink, fontWeight: 800 }}>a motion studio</span>
      </div>
      {PICKS.map(([name, stars], i) => (
        <div key={name} style={{ ...abs({ left: 36 + i * 256, top: 1130, width: 240, height: 190 }), background: C.card, border: `3px solid ${C.peachLn}`, borderRadius: 22, padding: "14px 16px", boxShadow: "0 18px 36px -24px rgba(151,83,60,.5)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <RepoIcon size={22} />
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{String(i + 1).padStart(2, "0")}</span>
          </div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, lineHeight: 1.05, marginTop: 8 }}>{name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}><Star size={22} /><span style={{ fontFamily: MONO, fontSize: 22 }}>{stars}</span></div>
        </div>
      ))}
      <Sticker text="only 4 matter" top={1370} />
      <Handle />
    </Stage>
  </AbsoluteFill>
);

/* ================================================================ B · number first */
export const CoverB: React.FC = () => (
  <AbsoluteFill>
    <Stage t={0} cam={CAM}>
      <div style={{ ...abs({ left: 0, right: 0, top: 540 }), textAlign: "center", fontFamily: MONO, fontSize: 24, letterSpacing: "0.28em", color: C.sub }}>FREE GITHUB REPOS</div>
      <div style={{ ...abs({ left: 0, right: 0, top: 600 }), display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontFamily: DISPLAY, fontWeight: 800, fontSize: 330, lineHeight: 1, letterSpacing: "-0.07em" }}>
        <span>20</span>
        <span style={{ fontSize: 170, color: C.peachLn }}>→</span>
        <span style={{ color: C.peachInk }}>4</span>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 960 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 52, letterSpacing: "-0.02em" }}>repos worth your time</div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1030 }), textAlign: "center", fontFamily: DISPLAY, fontSize: 38, color: C.sub }}>for Claude's motion studio</div>
      {PICKS.map(([name], i) => (
        <div key={name} style={{ ...abs({ left: 120, top: 1140 + i * 74, width: 840, height: 62 }), display: "flex", alignItems: "center", gap: 14, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 16, padding: "0 18px" }}>
          <span style={{ fontFamily: MONO, fontSize: 22, color: C.peachInk, width: 34 }}>{String(i + 1).padStart(2, "0")}</span>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 30 }}>{name}</span>
          <span style={{ marginLeft: "auto" }}><Tag text="pick" kind="salmon" size={18} /></span>
        </div>
      ))}
      <Handle />
    </Stage>
  </AbsoluteFill>
);

/* ================================================================ C · picks first */
export const CoverC: React.FC = () => (
  <AbsoluteFill>
    <Stage t={0} cam={CAM}>
      <div style={{ ...abs({ left: 0, right: 0, top: 540 }), textAlign: "center", fontFamily: MONO, fontSize: 24, letterSpacing: "0.28em", color: C.sub }}>20 FREE REPOS · 4 PICKS</div>
      <div style={{ ...abs({ left: 60, right: 60, top: 590 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 108, lineHeight: 1, letterSpacing: "-0.05em" }}>
        a motion studio
        <br />
        <span style={{ fontSize: 108 }}>for Claude</span>
      </div>
      {PICKS.map(([name, stars], i) => (
        <div key={name} style={{ ...abs({ left: 60 + (i % 2) * 490, top: 830 + Math.floor(i / 2) * 240, width: 470, height: 220 }), background: C.card, border: `3px solid ${C.peachLn}`, borderRadius: 26, padding: "18px 22px", boxShadow: "0 22px 44px -28px rgba(151,83,60,.5)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <RepoIcon size={24} />
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ marginLeft: "auto" }}><Tag text="pick" kind="salmon" size={18} /></span>
          </div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, lineHeight: 1.05, marginTop: 8 }}>{name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}><Star size={26} /><span style={{ fontFamily: MONO, fontSize: 24 }}>{stars}</span></div>
        </div>
      ))}
      <Sticker text="out of 20" top={1360} size={40} />
      <Handle />
    </Stage>
  </AbsoluteFill>
);
