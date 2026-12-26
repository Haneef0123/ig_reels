import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Headline, Chrome } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, abs, clamp, eBack, eOut, fill, lerp, pop, ramp } from "../../theme/lib";
import { RepoIcon, Star, Tag } from "../../theme/ui";
import { A, CHROME, HB, KEY, MARKS, WORDS, darkW, salmonW } from "./script";

/** Three hook directions for the 20-repo opener, rendered as style frames for the owner. */
const REPOS = [
  ["HyperFrames", "87.6K", "HTML → video"], ["GSAP skills", "18.8K", "official easing"],
  ["Blender MCP", "35.2K", "3D scenes"], ["Video Shotcraft", "21.9K", "product promos"],
  ["OpenMontage", "82K", "full pipeline"], ["brag", "22.1K", "launch videos"],
  ["Figma Context MCP", "16.3K", "design → code"], ["html-video", "4.9K", "templates"],
  ["Blender Skills", "4.5K", "94 skills"], ["Claude Animated Shorts", "4.4K", "vertical shorts"],
  ["MG Styles 15", "3.8K", "style library"], ["Figma Console MCP", "3.4K", "design system"],
  ["Motion Skills", "2K", "56 skills"], ["Motionmaxxing", "1.7K", "polish pass"],
  ["Motion Video Kit", "1.4K", "critic loop"], ["Remotion Skill", "1.2K", "React video"],
  ["motion2code", "0.4K", "video → code"], ["three.js", "119K", "WebGL"], ["Manim", "96.7K", "math"], ["Remotion", "74.6K", "React video"],
] as const;

const Sticker: React.FC<{ t: number; top: number }> = ({ t, top }) => {
  const p = pop(t, 0.9, 0.3);
  return (
    <div style={{ ...abs({ left: 0, right: 0, top }), textAlign: "center", transform: `scale(${lerp(1.5, 1, eOut(p))})`, opacity: clamp(p * 2) }}>
      <span style={{ display: "inline-block", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 14, padding: "12px 26px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, letterSpacing: "-0.02em" }}>20 repos → 1 studio</span>
    </div>
  );
};

const Frame: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: `linear-gradient(176deg,${C.paper},${C.paper2})` }}>
    <div style={{ ...abs({ inset: -400 }), backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`, backgroundSize: "64px 64px" }} />
    {children}
    <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} />
    <Headline t={t} words={WORDS} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
  </AbsoluteFill>
);

/* ================================================================ A · hierarchy: 4 big + 16 compact */
export const HookA: React.FC<{ t: number }> = ({ t }) => {
  const p = (i: number, at = 0.1) => pop(t, at + i * 0.025, 0.26);
  return (
    <Frame t={t}>
      {REPOS.slice(0, 4).map(([name, stars, sub], i) => (
        <div key={name} style={{ ...abs({ left: 56 + (i % 2) * 482, top: 640 + Math.floor(i / 2) * 208, width: 466, height: 196 }), background: C.card, border: `3px solid ${C.peachLn}`, borderRadius: 24, padding: "18px 20px", transform: `scale(${p(i)})`, opacity: clamp(p(i) * 3), boxShadow: "0 18px 34px -22px rgba(151,83,60,.45)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <RepoIcon size={24} />
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ marginLeft: "auto" }}><Tag text="pick" kind="salmon" size={20} /></span>
          </div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, letterSpacing: "-0.03em", lineHeight: 1.05, marginTop: 6 }}>{name}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 8 }}>
            <Star size={26} />
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.ink }}>{stars}</span>
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>· {sub}</span>
          </div>
        </div>
      ))}
      <div style={{ ...abs({ left: 56, right: 56, top: 1080 }), display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ flex: 1, height: 2, background: C.cardLine }} />
        <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.sub }}>THE OTHER 16</span>
        <span style={{ flex: 1, height: 2, background: C.cardLine }} />
      </div>
      {["OpenMontage", "brag", "Figma MCP", "html-video", "Blender Skills", "Animated Shorts", "MG Styles 15", "Figma Console", "Motion Skills", "Motionmaxxing", "Motion Kit", "Remotion Skill", "motion2code", "three.js", "Manim", "Remotion"].map((name, i) => (
        <div key={name} style={{ ...abs({ left: 58 + (i % 4) * 244, top: 1128 + Math.floor(i / 4) * 70, width: 232, height: 58 }), display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,.7)", border: `2px solid ${C.cardLine}`, borderRadius: 16, padding: "0 14px", opacity: clamp(p(i + 6, 0.3) * 3) }}>
          <RepoIcon size={18} />
          <span style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 600, whiteSpace: "nowrap" }}>{name}</span>
        </div>
      ))}
      <Sticker t={t} top={1500} />
    </Frame>
  );
};

/* ================================================================ B · marquee: two drifting rows of 10 */
export const HookB: React.FC<{ t: number }> = ({ t }) => {
  const rows = [REPOS.slice(0, 10), REPOS.slice(10)];
  const drift = (t * 42) % 300;
  return (
    <Frame t={t}>
      {rows.map((row, r) => (
        <div key={r} style={{ ...abs({ left: 0, right: 0, top: 690 + r * 150 }), height: 130, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: r ? -300 + drift : -drift, top: 0, display: "flex", gap: 16 }}>
            {[...row, ...row].map(([name, stars], i) => {
              const pick = r === 0 && i < 4;
              return (
                <div key={`${name}-${i}`} style={{ width: 300, height: 120, background: pick ? C.card : "rgba(255,255,255,.62)", border: `2px solid ${pick ? C.peachLn : C.cardLine}`, borderRadius: 18, padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <RepoIcon size={18} />
                    <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{stars}</span>
                    {pick ? <span style={{ marginLeft: "auto" }}><Tag text="pick" kind="salmon" size={18} /></span> : null}
                  </div>
                  <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 26, letterSpacing: "-0.02em", marginTop: 5, whiteSpace: "nowrap" }}>{name}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <div style={{ ...abs({ left: 120, right: 120, top: 1010 }), textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 22, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 26, boxShadow: "0 30px 60px -34px rgba(70,58,46,.4)", padding: "20px 34px" }}>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 76, letterSpacing: "-0.05em" }}>20</span>
          <span style={{ fontFamily: DISPLAY, fontSize: 40, color: C.lead }}>→</span>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 76, letterSpacing: "-0.05em", color: C.peachInk }}>4</span>
          <span style={{ fontFamily: MONO, fontSize: 24, color: C.sub, textAlign: "left", lineHeight: 1.3 }}>repos<br />worth your time</span>
        </div>
      </div>
      <Sticker t={t} top={1230} />
    </Frame>
  );
};

/* ================================================================ C · ranked: 4 rows + 16 mini */
export const HookC: React.FC<{ t: number }> = ({ t }) => {
  const p = (i: number, at = 0.1) => pop(t, at + i * 0.03, 0.26);
  return (
    <Frame t={t}>
      {REPOS.slice(0, 4).map(([name, stars, sub], i) => (
        <div key={name} style={{ ...abs({ left: 60, top: 640 + i * 122, width: 960, height: 110 }), display: "flex", alignItems: "center", gap: 20, background: C.card, border: `2px solid ${i === 0 ? C.peachLn : C.cardLine}`, borderRadius: 22, padding: "0 24px", transform: `translateX(${(1 - eOut(p(i))) * 60}px)`, opacity: clamp(p(i) * 3), boxShadow: i === 0 ? "0 18px 34px -24px rgba(151,83,60,.45)" : "none" }}>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, color: C.peachInk, width: 54 }}>{String(i + 1).padStart(2, "0")}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, letterSpacing: "-0.03em", lineHeight: 1 }}>{name}</div>
            <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 5 }}>{sub}</div>
          </div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Star size={24} /><span style={{ fontFamily: MONO, fontSize: 22 }}>{stars}</span></span>
          <Tag text="pick" kind="salmon" size={20} />
        </div>
      ))}
      <div style={{ ...abs({ left: 60, top: 1150 }), fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.sub }}>THE OTHER 16</div>
      {REPOS.slice(4).map(([name], i) => (
        <div key={name} style={{ ...abs({ left: 60 + (i % 8) * 120, top: 1192 + Math.floor(i / 8) * 112, width: 112, height: 100 }), background: "rgba(255,255,255,.7)", border: `2px solid ${C.cardLine}`, borderRadius: 14, padding: "8px 9px", opacity: clamp(p(i + 4, 0.3) * 3) }}>
          <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{String(i + 5).padStart(2, "0")}</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 22, fontWeight: 700, lineHeight: 1.05, marginTop: 2 }}>{name}</div>
        </div>
      ))}
      <Sticker t={t} top={1480} />
    </Frame>
  );
};

const Lab: React.FC<{ v: "a" | "b" | "c" }> = ({ v }) => {
  const t = useCurrentFrame() / FPS;
  return v === "a" ? <HookA t={t} /> : v === "b" ? <HookB t={t} /> : <HookC t={t} />;
};
export const HookLabA: React.FC = () => <Lab v="a" />;
export const HookLabB: React.FC = () => <Lab v="b" />;
export const HookLabC: React.FC = () => <Lab v="c" />;
export const LAB_FRAMES = 135;
export { A as LAB_A };
