import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, FPS } from "../../theme/lib";
import { A, BED, CHROME, HB, KEY, KEYWORD, LINK, MARKS, VOICE, WORDS, cues, darkW, salmonW } from "./script";
import { Hook } from "./scenes/Hook";
import { NameRepo } from "./scenes/NameRepo";
import { Analogy, Chunks } from "./scenes/Analogy";
import { Proof, Season } from "./scenes/Proof";
import { UseCases, Where } from "./scenes/UseCases";

/** TEMP wiring: Hook + NameRepo only, for early still checks. The other beats are added once their scenes land. */

const CAM: CamKey[] = [
  [0, 1.05, 0, 12],
  [A.name, 1.01, -6, 0],
  [A.full, 1.04, 6, -6],
  [A.analogy, 1.0, 0, 0],
  [A.end, 1.04, 0, -12],
];

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome
            t={t}
            rows={CHROME}
            salmon={salmonW}
            dark={darkW}
            footer={t > A.name - 0.25 && t < A.full - 0.12 ? "" : "● recreated demo"}
            endFooter={{ from: A.cta, text: "● recreated demo · not affiliated with Google" }}
          />
          <Headline t={t} words={WORDS} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Hook t={t} />
      <NameRepo t={t} />
      <Analogy t={t} />
      <Chunks t={t} />
      <Season t={t} />
      <Proof t={t} />
      <UseCases t={t} />
      <Where t={t} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <KeywordCta t={t} keyword={KEYWORD} a={A.cta - 0.5} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const TimesfmReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={120} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
