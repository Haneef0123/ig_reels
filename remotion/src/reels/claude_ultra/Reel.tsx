import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, Headline, KeywordCta, ReelAudio, Stage, Wipe } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, abs, clamp, eBack, pop, ramp } from "../../theme/lib";
import { A, BED, CAM, CHROME, HB, KEY, LINK, MARKS, VOICE, WORDS as WORDLIST, cues, darkW, salmonW } from "./script";
import { Apply } from "./scenes/Apply";
import { Offer } from "./scenes/Offer";
import { Plan } from "./scenes/Plan";
import { Usage } from "./scenes/Usage";
import { Zero } from "./scenes/Zero";

/**
 * claude_ultra × haneefbuilds — 9:16, ~22 s, the reference reel's script verbatim.
 *
 * Look: house haneefbuilds (paper grid, one salmon accent, white UI cards, mono labels, two-tone headline).
 * Motion: camera never settles; every scene exits in a move that becomes the next — push into the $200 → full salmon $0 →
 * frame collapses into the Ultra row → push into 10× → lights out → APPLY. slam → salmon wipe → keyword CTA + follow.
 * No hard cuts, no crossfades. Every event keys to a spoken word (script.tsx), so a new take re-times the film.
 */

/* ================================================================ CTA: Comment FREE + follow (the last two lines) */
const Cta: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.comment - 0.36) return null;
  // "follow this account for useful AI stuff every day" — a follow chip inside the comments card's title row,
  // so it never fights the card's own bottom row or the footer.
  const bar = pop(t, A.follow - 0.08, 0.3);
  const nudge = ramp(t, A.account, A.account + 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, transform: "translateY(16px)" }}>
      <KeywordCta t={t} keyword="FREE" a={A.comment - 0.36} slam={A.slam} send={A.send} end={A.end} link={LINK} />
      <div style={{ ...abs({ right: 100, top: 1034, height: 56 }), display: "flex", alignItems: "center", gap: 14, opacity: clamp(bar * 2), transform: `translateY(${(1 - eBack(clamp(bar))) * 18}px) scale(${0.9 + 0.1 * eBack(clamp(bar)) + Math.sin(nudge * Math.PI) * 0.05})`, transformOrigin: "100% 50%" }}>
        <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub, whiteSpace: "nowrap" }}>@haneefbuilds.ai</span>
        <span style={{ background: C.peach, border: `2px solid ${C.peachLn}`, borderRadius: 30, padding: "9px 22px", fontFamily: DISPLAY, fontSize: 25, fontWeight: 800, whiteSpace: "nowrap" }}>Follow</span>
      </div>
    </div>
  );
};

/* ================================================================ picture */
const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.comment - 0.3, text: "● recreated demo · not affiliated with Anthropic" }} />
          <Headline t={t} words={WORDLIST} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Offer t={t} />
      <Zero t={t} />
      <Plan t={t} />
      <Usage t={t} />
      <Apply t={t} />
      <Wipe t={t} a={A.comment - 0.52} b={A.comment - 0.12} />
      <Cta t={t} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const ClaudeUltraReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDLIST} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
