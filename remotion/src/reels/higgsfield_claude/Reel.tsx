import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, Headline, KeywordCta, ReelAudio, Stage, Wipe } from "../../theme/kit";
import { C, FPS } from "../../theme/lib";
import { A, BED, CAM, CHROME, HB, KEY, KEYWORD, LINK, MARKS, VOICE, WORDS, cues, darkW, salmonW } from "./script";
import { BlackFriday, blackFridayCues } from "./scenes/BlackFriday";
import { Clock, clockCues } from "./scenes/Clock";
import { Commands, commandsCues } from "./scenes/Commands";
import { Connect, connectCues } from "./scenes/Connect";
import { Credits, creditsCues } from "./scenes/Credits";
import { Film, filmCues } from "./scenes/Film";
import { Generate, generateCues } from "./scenes/Generate";
import { GtaAd, gtaAdCues } from "./scenes/GtaAd";
import { List, listCues } from "./scenes/List";
import { Reels, reelsCues } from "./scenes/Reels";
import { ShortCmd, shortCmdCues } from "./scenes/ShortCmd";
import { Trial, trialCues } from "./scenes/Trial";
import { WebPrompt, webPromptCues } from "./scenes/WebPrompt";
import { WebResult, webResultCues } from "./scenes/WebResult";

/**
 * higgsfield_claude × haneefbuilds — 9:16, ~63 s, the reference reel's script verbatim (keyword → HIGGSFIELD).
 * Look: house haneefbuilds. Motion: camera never settles; every scene exits in a move that becomes the next.
 * One salmon beat (Credits) and one dark beat (Film, painted in the overlay above the grain).
 */

const allCues = () => [
  ...cues(),
  ...clockCues(), ...generateCues(), ...creditsCues(), ...listCues(), ...webPromptCues(), ...webResultCues(),
  ...reelsCues(), ...shortCmdCues(), ...filmCues(), ...gtaAdCues(), ...commandsCues(), ...connectCues(),
  ...trialCues(), ...blackFridayCues(),
];

const Cta: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.cta - 0.5) return null;
  return <KeywordCta t={t} keyword={KEYWORD} a={A.cta - 0.5} slam={A.slam} send={A.send} end={A.end} link={LINK} />;
};

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Film t={t} />
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta - 0.3, text: "● recreated demo · not affiliated with Higgsfield or Anthropic" }} />
          <Headline t={t} words={WORDS} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <CameraMotionBlur shutterAngle={180} samples={16}>
        <Clock t={t} />
        <Generate t={t} />
        <Credits t={t} />
        <List t={t} />
        <WebPrompt t={t} />
        <WebResult t={t} />
        <Reels t={t} />
        <ShortCmd t={t} />
        <GtaAd t={t} />
        <Commands t={t} />
        <Connect t={t} />
        <Trial t={t} />
        <BlackFriday t={t} />
      </CameraMotionBlur>
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <Cta t={t} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const HiggsfieldClaudeReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Picture />
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? BED : undefined} cues={allCues()} />
  </AbsoluteFill>
);
