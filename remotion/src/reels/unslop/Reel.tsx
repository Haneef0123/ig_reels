import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe } from "../../theme/kit";
import { C, FPS } from "../../theme/lib";
import { A, BED, CAM, CHROME, HB, KEY, KEYWORD, LINK, MARKS, S, VOICE, WORDS, cues, darkW, salmonW } from "./script";
import { Audit } from "./scenes/Audit";
import { Dark } from "./scenes/Dark";
import { Direction } from "./scenes/Direction";
import { Hook } from "./scenes/Hook";
import { Install } from "./scenes/Install";
import { Name } from "./scenes/Name";
import { Passes } from "./scenes/Passes";
import { Repo } from "./scenes/Repo";
import { Same } from "./scenes/Same";
import { Tells } from "./scenes/Tells";
import { Three } from "./scenes/Three";

/**
 * unslop × haneefbuilds — 9:16, ~29.7 s. The reference reel's story (a free anti-AI-slop design skill that audits a
 * vibecoded screen, picks a design direction and rebuilds it in nine passes) rebuilt in the house look: paper grid, one
 * salmon accent, white cards, mono labels, two-tone headline, one full-salmon beat (the name) and one dark beat
 * ("Designed.").
 *
 * Motion: no cuts. The screen rises → push into it → redlines → tell cards pan → 3/3 → push into the title → full
 * salmon name → the panel becomes the terminal → fly-up to the repo card → collapse into the audit sheet → rows fly
 * up, direction card rises → push into the 3×3 pass grid → grid collapses into the before/after card → push into the
 * after panel, lights out → "Designed." → salmon diagonal wipe → keyword CTA.
 *
 * Every event is keyed to a spoken word (script.tsx), so a new take re-times the whole film with no scene edits.
 */

const Cta: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.cta - 0.1) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: "translateY(16px)" }}>
      <KeywordCta t={t} keyword={KEYWORD} a={S.cta - 0.06} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </div>
  );
};

/** The one dark beat's backdrop, driven by darkW so the headline's ink turns cream with it. */
const LightsOut: React.FC<{ t: number }> = ({ t }) => {
  const w = darkW(t);
  if (w <= 0) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: w }}>
      <DarkBg t={t} />
    </div>
  );
};

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: S.cta + 0.1, text: "● recreated demo · not affiliated with unslop" }} />
          <Headline t={t} words={WORDS} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Hook t={t} />
      <Tells t={t} />
      <Three t={t} />
      <Name t={t} />
      <Install t={t} />
      <Repo t={t} />
      <Audit t={t} />
      <Direction t={t} />
      <Passes t={t} />
      <Same t={t} />
      <Cta t={t} />
      <LightsOut t={t} />
      <Dark t={t} />
      <Wipe t={t} a={S.cta + 0.12} b={S.cta + 0.4} />
    </Stage>
  );
};


export type ReelProps = { music?: "bed" | "none" };

export const UnslopReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
