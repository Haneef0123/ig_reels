import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe } from "../../theme/kit";
import { C, FPS } from "../../theme/lib";
import { A, BED, CAM, CHROME, HB, KEY, LINK, MARKS, S, VOICE, WORDS as WORDLIST, cues, darkW, salmonW } from "./script";
import { Hook } from "./scenes/Hook";
import { Images } from "./scenes/Images";
import { Models } from "./scenes/Models";
import { Name } from "./scenes/Name";
import { Offline } from "./scenes/Offline";
import { Privacy } from "./scenes/Privacy";
import { Repo } from "./scenes/Repo";
import { Setup } from "./scenes/Setup";

/**
 * off_grid × haneefbuilds — 9:16, ~25.5 s. The reference reel's story (uncensored AI on your phone, no internet,
 * free, open source on GitHub) rebuilt in the house look, with the real product name and real numbers.
 *
 * Look: house haneefbuilds — paper grid, one salmon accent, white cards, mono labels, two-tone headline, one full
 * salmon beat (the name) and one dark beat (the offline chat).
 * Motion: no cuts. Hook rises and whips left → privacy card → push into the title → full salmon name → the frame
 * collapses into the repo card → into the setup phone → fly-up to the models card → push into the phone, lights out →
 * salmon wipe → the on-device render → salmon diagonal wipe → keyword CTA.
 * Every event is keyed to a spoken word (script.tsx), so a new take re-times the whole film with no scene edits.
 */

/* ================================================================ CTA: Comment PHONE (the last line) */
const Cta: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.cta - 0.6) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: "translateY(16px)" }}>
      <KeywordCta t={t} keyword="PHONE" a={S.cta - 0.56} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </div>
  );
};

/* ================================================================ lights out: the screen opens up and the frame goes dark */
const LightsOut: React.FC<{ t: number }> = ({ t }) => {
  // Full-frame, no shape and no radius: a growing rounded rect left white slivers of the card around it. This is a
  // fast dip to black (eIn, 0.2 s) under the models card's own push-out — the house "lights out", not a crossfade.
  const w = darkW(t); // 0 → 1 on "Then chat", back to 0 under the wipe out of it
  if (w <= 0) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: w /* 0.2 s dip (6 frames), not a 2-frame cut */ }}>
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
          <Chrome
            t={t}
            rows={CHROME}
            salmon={salmonW}
            dark={darkW}
            endFooter={{ from: S.cta - 0.3, text: "● recreated demo · not affiliated with Wednesday Solutions" }}
          />
          <Headline t={t} words={WORDLIST} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Hook t={t} />
      <Privacy t={t} />
      <Name t={t} />
      <Repo t={t} />
      <Setup t={t} />
      <Models t={t} />
      <LightsOut t={t} />
      <Offline t={t} />
      <Wipe t={t} a={S.images - 0.46} b={S.images - 0.1} />
      <Images t={t} />
      <Wipe t={t} a={S.cta - 0.52} b={S.cta - 0.12} />
      <Cta t={t} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const OffGridReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDLIST} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
