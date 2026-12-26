import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DISPLAY, HEADER, MONO, abs, fill } from "../../theme/lib";
import { ClaudeMark } from "../../theme/ui";
import { STYLES, type StyleId } from "./art/rocket";
import { Thumb } from "./art/Thumb";

/**
 * Cover art for the STYLES reel (V1). Hierarchy: CLAUDE is the hero, the ten art styles are the co-primary promise,
 * one highlighted rocket is the proof in between, and the other nine sit small underneath it.
 *   tall   1080×1920 — the Reels tab / feed cover
 *   square 1080×1080 — the profile grid, composed rather than cropped
 */

const BG = (): React.ReactElement => (
  <>
    <div style={{ ...fill, background: `linear-gradient(176deg,${C.paper},${C.paper2})` }} />
    <div style={{ ...abs({ inset: 0 }), backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`, backgroundSize: "64px 64px" }} />
    <div style={{ ...abs({ left: -160, top: 380, width: 1400, height: 1200 }), background: "radial-gradient(closest-side,rgba(240,190,160,.34),rgba(240,190,160,0))" }} />
  </>
);

const Brand: React.FC<{ y: number; size?: number }> = ({ y, size = 24 }) => (
  <div style={{ ...abs({ left: 0, right: 0, top: y }), textAlign: "center", fontFamily: HEADER, fontSize: size, letterSpacing: "0.45em", color: C.lead, opacity: 0.9 }}>
    HANEEFBUILDS.AI
  </div>
);

/** ✳ CLAUDE — the hero. */
const Hero: React.FC<{ y: number; size: number }> = ({ y, size }) => (
  <div style={{ ...abs({ left: 0, right: 0, top: y }), display: "flex", justifyContent: "center", alignItems: "center", gap: size * 0.06 }}>
    <ClaudeMark size={size * 0.52} color={C.peachInk} />
    <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: size, lineHeight: 0.94, letterSpacing: "-0.05em", color: C.ink }}>CLAUDE</span>
  </div>
);

const Subline: React.FC<{ y: number; size: number; text?: string }> = ({ y, size, text = "can animate anything." }) => (
  <div style={{ ...abs({ left: 0, right: 0, top: y }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 600, fontSize: size, letterSpacing: "-0.03em", color: C.lead }}>
    {text}
  </div>
);

/** The one rocket we show big: neon, because it is the only style that reads at 120 px. */
const HeroTile: React.FC<{ w: number; h: number; left: number; top: number; id?: StyleId }> = ({ w, h, left, top, id = "neon" }) => (
  <div style={{ ...abs({ left, top }), width: w, height: h, background: C.card, borderRadius: 26, padding: 12, boxShadow: "0 44px 80px -34px rgba(70,58,46,.5), 0 12px 26px -10px rgba(70,58,46,.2)", transform: "rotate(-1.4deg)" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 16, overflow: "hidden" }}>
      <Thumb id={id} style={{ objectFit: "cover", objectPosition: "50% 48%" }} />
    </div>
  </div>
);

/** 10 ART STYLES — co-primary: a full-bleed salmon band with the count set in display type. */
const StylesBand: React.FC<{ y: number; h: number; size: number }> = ({ y, h, size }) => (
  <div style={{ ...abs({ left: -20, top: y }), width: 1120, height: h, background: C.peach, borderTop: `3px solid ${C.peachLn}`, borderBottom: `3px solid ${C.peachLn}`, boxShadow: "0 24px 50px -24px rgba(151,83,60,.55)", display: "flex", alignItems: "center", justifyContent: "center", gap: size * 0.28, transform: "rotate(-1.2deg)" }}>
    <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: size * 1.35, letterSpacing: "-0.05em", color: C.ink, lineHeight: 1 }}>10</span>
    <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: size, letterSpacing: "-0.04em", color: C.ink, lineHeight: 1 }}>ART STYLES</span>
  </div>
);

/** The other nine, small: proof of range without competing with the hero. */
const Strip: React.FC<{ y: number; tw: number; th: number; gap: number; names?: boolean }> = ({ y, tw, th, gap, names = false }) => {
  const left = (1080 - (tw * 10 + gap * 9)) / 2;
  return (
    <>
      {STYLES.map((s, i) => (
        <div key={s.id} style={{ ...abs({ left: left + i * (tw + gap), top: y }), width: tw, height: th, background: C.card, borderRadius: 10, padding: 4, boxShadow: "0 10px 20px -10px rgba(70,58,46,.4)" }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 7, overflow: "hidden" }}>
            <Thumb id={s.id} style={{ objectFit: "cover", objectPosition: "50% 46%" }} />
          </div>
        </div>
      ))}
      {names ? (
        <>
          {[0, 5].map((start) => (
            <div key={start} style={{ ...abs({ left: 0, right: 0, top: y + th + 14 + (start === 5 ? 28 : 0) }), textAlign: "center", fontFamily: MONO, fontSize: 19, letterSpacing: "0.16em", color: C.peachD }}>
              {STYLES.slice(start, start + 5).map((s) => s.short.replace(" CUT-OUT", "")).join("  ·  ")}
            </div>
          ))}
        </>
      ) : null}
    </>
  );
};

const Cta: React.FC<{ y: number; size?: number }> = ({ y, size = 24 }) => (
  <div style={{ ...abs({ left: 70, right: 70, top: y }), display: "flex", justifyContent: "center", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: size, letterSpacing: "0.1em", color: C.sub }}>
    <span style={{ color: C.peachInk }}>COMMENT</span>
    <span style={{ background: C.peach, color: C.ink, fontWeight: 500, borderRadius: 8, padding: "4px 12px", letterSpacing: "0.14em" }}>STYLES</span>
    <span>· GET THE 10 PROMPTS</span>
  </div>
);

/** 9:16 — CLAUDE hero, one rocket, the count. */
export const CoverTall: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <BG />
    <Brand y={138} />
    <Hero y={196} size={214} />
    <Subline y={424} size={54} />
    <HeroTile w={792} h={880} left={144} top={520} />
    <StylesBand y={1404} h={128} size={86} />
    <Strip y={1584} tw={88} th={104} gap={9} names />
    <Cta y={1800} />
  </AbsoluteFill>
);

/** 1:1 — same hierarchy, tighter; composed for the grid, not cropped from the tall cut. */
export const CoverSquare: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <BG />
    <Brand y={40} size={20} />
    <Hero y={84} size={132} />
    <Subline y={228} size={38} />
    <HeroTile w={470} h={440} left={306} top={300} />
    <StylesBand y={700} h={96} size={60} />
    <Strip y={832} tw={84} th={100} gap={8} />
    <Cta y={968} size={21} />
  </AbsoluteFill>
);
