import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, abs, eIn, eOut, fill, lerp, pop, ramp } from "../../theme/lib";
import { Bar, Card, Tag } from "../../theme/ui";
import { A, BED, CHROME, HB, KEY, KEYWORD, LINK, MARKS, VOICE, WORDS, cues, darkW, salmonW } from "./script";

/**
 * __ID__ — starter. Replace `Hook` with one scene per beat (see references/04_motion.md and the worked example in
 * reels/content_skills/Reel.tsx). Each scene: returns null outside its window, owns its entrance AND its exit, and its
 * exit is a move that becomes the next scene. Paint order below = layer order (later = on top).
 */

const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.cta - 0.1) return null;
  const enter = eOut(ramp(t, 0, 0.5));
  const out = eIn(ramp(t, A.cta - 0.6, A.cta - 0.2)); // flies up as the wipe arrives
  return (
    <div style={{ ...fill, transform: `translateY(${lerp(60, 0, enter) - 1500 * out}px)` }}>
      <div style={{ ...abs({ left: 60, top: 640 }), transform: `rotate(${-1.4 + Math.sin(t * 0.9) * 0.4}deg)` }}>
        <Card w={960}>
          <Bar title="__ID__" />
          <div style={{ padding: "44px 56px 52px" }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 86, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1 }}>Replace me</div>
            <div style={{ fontFamily: MONO, fontSize: 30, color: C.sub, marginTop: 18 }}>one hero card per beat</div>
            <div style={{ display: "flex", gap: 16, marginTop: 30 }}>
              <span style={{ transform: `scale(${pop(t, 0.6)})` }}>
                <Tag text="MIT · free" kind="green" />
              </span>
              <span style={{ transform: `scale(${pop(t, 0.8)})` }}>
                <Tag text="example data" />
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/** [t, scale, dx, dy] — a slow camera that never settles. Add a key per beat. */
const CAM: CamKey[] = [
  [0, 1.06, 0, 10],
  [A.cta, 1.0, 0, 0],
  [A.end, 1.04, 0, -10],
];

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta, text: "● recreated demo · not affiliated with the project" }} />
          <Headline t={t} words={WORDS} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Hook t={t} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <KeywordCta t={t} keyword={KEYWORD} a={A.cta - 0.5} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const __COMP__Reel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
