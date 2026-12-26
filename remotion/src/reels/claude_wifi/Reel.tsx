import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, FPS } from "../../theme/lib";
import { A, BED, CHROME, HB, KEY, KEYWORD, LINK, MARKS, VOICE, WORDS, cues, darkW, salmonW, CAM } from "./script";
import { Channel } from "./scenes/Channel";
import { Desktop } from "./scenes/Desktop";
import { Detective } from "./scenes/Detective";
import { Devices } from "./scenes/Devices";
import { DevicePrompt } from "./scenes/DevicePrompt";
import { FindRouter } from "./scenes/FindRouter";
import { Fixes } from "./scenes/Fixes";
import { Hook } from "./scenes/Hook";
import { How } from "./scenes/How";
import { Password } from "./scenes/Password";
import { Prompt } from "./scenes/Prompt";
import { SpeedTest } from "./scenes/SpeedTest";
import { TenX } from "./scenes/TenX";
import { TwoX } from "./scenes/TwoX";

/**
 * claude_wifi × haneefbuilds — 9:16, ~58 s, the reference reel's script verbatim.
 *
 * Look: house haneefbuilds (paper grid, one salmon accent, white cards, mono labels, two-tone headline).
 * Motion: camera never settles; every scene exits in a move that becomes the next — push into the 10× salmon poster →
 * collapse into the 3 steps → push into the desktop composer → prompt flies up, router rises → login slides in →
 * magnifier zooms into the speed test → whip-pan to the channel chart → bars collapse into the 23 ring → approval
 * dialog → rows tick → push into the dark 2× → constellation → device prompt → device list flags two strangers →
 * stamp → blocked → salmon wipe → keyword CTA. No hard cuts, no crossfades. Every event keys to a spoken word.
 */

/* ================================================================ CTA: Comment WIFI */
const Cta: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.guide - 0.5) return null;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <KeywordCta t={t} keyword={KEYWORD} a={A.guide - 0.5} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </div>
  );
};

const CAMERA: CamKey[] = CAM;

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAMERA}
      overlay={
        <>
          {/* the dark beat lives in the overlay so its night is painted above the paper stage's grain */}
          <TwoX t={t} />
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.guide - 0.3, text: "● recreated demo · not affiliated with Anthropic" }} />
          <Headline t={t} words={WORDS} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <CameraMotionBlur shutterAngle={180} samples={16}>
      <Hook t={t} />
      <TenX t={t} />
      <How t={t} />
      <Desktop t={t} />
      <Prompt t={t} />
      <FindRouter t={t} />
      <Password t={t} />
      <Detective t={t} />
      <SpeedTest t={t} />
      <Channel t={t} />
      <Fixes t={t} />
      <DevicePrompt t={t} />
      <Devices t={t} />
      </CameraMotionBlur>
      <Wipe t={t} a={A.guide - 0.46} b={A.guide - 0.1} />
      <Cta t={t} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const ClaudeWifiReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <Picture />
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
