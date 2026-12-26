import React from "react";
import { Composition } from "remotion";
import { MotionReposV1, MotionReposV2, MotionReposV3 } from "./reels/motion_repos/Reel";
import { FRAMES as V1_FRAMES } from "./reels/motion_repos/script";
import { FRAMES as V3_FRAMES } from "./reels/motion_repos/script_v3";
import { HookLabA, HookLabB, HookLabC, LAB_FRAMES } from "./reels/motion_repos/HookLab";
import { CoverA, CoverB, CoverC } from "./reels/motion_repos/Covers";

/** Private root for the motion_repos builds: isolates them from other sessions' reels in Root.tsx. */
export const MotionReposRoot: React.FC = () => (
  <>
    <Composition id="MotionReposV1" component={MotionReposV1} durationInFrames={V1_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionReposV2" component={MotionReposV2} durationInFrames={V1_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionReposV3" component={MotionReposV3} durationInFrames={V3_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="HookA" component={HookLabA} durationInFrames={LAB_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="HookB" component={HookLabB} durationInFrames={LAB_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="HookC" component={HookLabC} durationInFrames={LAB_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CoverA" component={CoverA} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="CoverB" component={CoverB} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="CoverC" component={CoverC} durationInFrames={30} fps={30} width={1080} height={1920} />
  </>
);
