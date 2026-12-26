import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage } from "../../theme/kit";
import { C, FPS } from "../../theme/lib";
import { A, BED, CAM, CHROME, HB, KEY, LINK, MARKS, S, VOICE, WORDS as WORDLIST, cues, darkW, salmonW } from "./script";
import { Actions } from "./scenes/Actions";
import { Code } from "./scenes/Code";
import { Hook } from "./scenes/Hook";
import { Memory } from "./scenes/Memory";
import { Name } from "./scenes/Name";
import { Price } from "./scenes/Price";
import { Sync } from "./scenes/Sync";

/**
 * off_grid_pro × haneefbuilds — 9:16, ~29 s, script v3 (feature-led, price last).
 *
 * Look: house haneefbuilds — paper grid, one salmon accent, white cards, mono labels, two-tone headline; two full
 * salmon beats (the name, the code) and one dark beat (the keyword CTA). Disclosure is on screen the whole time in the
 * footer (● paid partnership · recreated demo) because the spoken disclosure line was cut on the owner's call.
 * Motion: no cuts. The phone climbs and whips left → the salmon name → the frame collapses into the memory card → whip
 * right into the actions card → fly up into the sync card → the price card pushes up over it → into the salmon $30 →
 * dip to dark under the CTA.
 * Every picture and sound event is keyed to a spoken word (script.tsx), so a new take re-times the whole film.
 */

/* ================================================================ CTA: Comment PRO */
const Cta: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.cta - 0.6) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: "translateY(16px)" }}>
      <KeywordCta t={t} keyword="PRO" a={S.cta - 0.56} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </div>
  );
};

/* ================================================================ the dark beat under the CTA */
const Dark: React.FC<{ t: number }> = ({ t }) => {
  const w = darkW(t);
  if (w <= 0) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: w }}>
      <DarkBg t={t} />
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
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} footer="● paid partnership · recreated demo" />
          <Headline t={t} words={WORDLIST} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Hook t={t} />
      <Name t={t} />
      <Memory t={t} />
      <Actions t={t} />
      <Sync t={t} />
      <Price t={t} />
      <Code t={t} />
      <Dark t={t} />
      <Cta t={t} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const OffGridProReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDLIST} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
