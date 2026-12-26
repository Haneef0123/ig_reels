import React from "react";
import { Composition, registerRoot } from "remotion";
import { TimesfmReel } from "./reels/timesfm/Reel";
import { FRAMES } from "./reels/timesfm/script";

/**
 * Isolated entry for the TimesFM reel. Used while another reel in Root.tsx is mid-build (a missing scene there
 * breaks the shared bundle). Render with:
 *   npx remotion render src/index_timesfm.tsx Timesfm out/timesfm_vN.mp4 --port=3417
 */
const TimesfmRoot: React.FC = () => (
  <>
    <Composition id="Timesfm" component={TimesfmReel} durationInFrames={FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TimesfmNoMusic" component={TimesfmReel} defaultProps={{ music: "none" }} durationInFrames={FRAMES} fps={30} width={1080} height={1920} />
  </>
);

registerRoot(TimesfmRoot);
