import React from "react";
import { Composition } from "remotion";
import { ContentSkillsReel } from "./reels/content_skills/Reel";
import { FRAMES as CONTENT_SKILLS_FRAMES } from "./reels/content_skills/script";
import { RemotionTestReel } from "./reels/remotion_test/Reel";
import { FRAMES as REMOTION_TEST_FRAMES } from "./reels/remotion_test/script";
import { FreeLlmApiReel } from "./reels/free_llm_api/Reel";
import { FRAMES as FREE_LLM_API_FRAMES } from "./reels/free_llm_api/script";
import { MotionReposV1, MotionReposV2, MotionReposV3 } from "./reels/motion_repos/Reel";
import { FRAMES as MOTION_REPOS_FRAMES } from "./reels/motion_repos/script";
import { FRAMES as MOTION_REPOS_V3_FRAMES } from "./reels/motion_repos/script_v3";
import { VideoEffectsReel } from "./reels/video_effects/Reel";
import { FRAMES as VIDEO_EFFECTS_FRAMES } from "./reels/video_effects/script";
import { PhoneBoxA } from "./reels/phonebox/ReelA";
import { PhoneBoxB } from "./reels/phonebox/ReelB";
import { PhoneBoxC } from "./reels/phonebox/ReelC";
import { FRAMES as PHONEBOX_FRAMES } from "./reels/phonebox/script";
import { StylesV1 } from "./reels/styles_ten/ReelV1";
import { StylesV2 } from "./reels/styles_ten/ReelV2";
import { StylesV3 } from "./reels/styles_ten/ReelV3";
import { CoverSquare, CoverTall } from "./reels/styles_ten/Cover";
import { ArtGallery, ArtOne } from "./reels/styles_ten/Gallery";
import { FRAMES as STYLES_FRAMES } from "./reels/styles_ten/script";
import { ClaudeUltraReel } from "./reels/claude_ultra/Reel";
import { FRAMES as CLAUDE_ULTRA_FRAMES } from "./reels/claude_ultra/script";
import { OffGridReel } from "./reels/off_grid/Reel";
import { FRAMES as OFF_GRID_FRAMES } from "./reels/off_grid/script";
import { OffGridProReel } from "./reels/off_grid_pro/Reel";
import { FRAMES as OFF_GRID_PRO_FRAMES } from "./reels/off_grid_pro/script";
import { EraseDataReel } from "./reels/erase_data/Reel";
import { FRAMES as ERASE_DATA_FRAMES } from "./reels/erase_data/script";
import { ReaVideoReel } from "./reels/rea_video/Reel";
import { FRAMES as REA_VIDEO_FRAMES } from "./reels/rea_video/script";
import { UnslopReel } from "./reels/unslop/Reel";
import { FRAMES as UNSLOP_FRAMES } from "./reels/unslop/script";
import { BlenderProbe } from "./reels/blender_probe/Probe";
import { PhoneProbe, ScreenStill } from "./reels/phonebox_blender/Stills";
import { TimesfmReel } from "./reels/timesfm/Reel";
import { FRAMES as TIMESFM_FRAMES } from "./reels/timesfm/script";
import { ClaudeWifiReel } from "./reels/claude_wifi/Reel";
import { FRAMES as CLAUDE_WIFI_FRAMES } from "./reels/claude_wifi/script";
import { NvidiaCeoReel } from "./reels/nvidia_ceo/Reel";
import { CoverA as NvCoverA, CoverB as NvCoverB, CoverC as NvCoverC } from "./reels/nvidia_ceo/Covers";
import { FRAMES as NVIDIA_CEO_FRAMES } from "./reels/nvidia_ceo/script";
import { HiggsfieldClaudeReel } from "./reels/higgsfield_claude/Reel";
import { FRAMES as HIGGSFIELD_CLAUDE_FRAMES } from "./reels/higgsfield_claude/script";
import { CvAtsReel } from "./reels/cv_ats/Reel";
import { FRAMES as CV_ATS_FRAMES } from "./reels/cv_ats/script";
import { CoverA as CvCoverA, CoverB as CvCoverB, CoverC as CvCoverC } from "./reels/cv_ats/Covers";
// new-reel.sh adds imports above this line

/** Placeholder so a half-written variant file cannot break stills for the others. */
const Missing: React.FC = () => null;

/** One <Composition> per reel (and per variant). IDs are PascalCase of the reel folder name. */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ContentSkills" component={ContentSkillsReel} durationInFrames={CONTENT_SKILLS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ContentSkillsNoMusic" component={ContentSkillsReel} defaultProps={{ music: "none" }} durationInFrames={CONTENT_SKILLS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="RemotionTest" component={RemotionTestReel} durationInFrames={REMOTION_TEST_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="RemotionTestNoMusic" component={RemotionTestReel} defaultProps={{ music: "none" }} durationInFrames={REMOTION_TEST_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="FreeLlmApi" component={FreeLlmApiReel} durationInFrames={FREE_LLM_API_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="FreeLlmApiNoMusic" component={FreeLlmApiReel} defaultProps={{ music: "none" }} durationInFrames={FREE_LLM_API_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionReposV1" component={MotionReposV1} durationInFrames={MOTION_REPOS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionReposV2" component={MotionReposV2} durationInFrames={MOTION_REPOS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MotionReposV3" component={MotionReposV3} durationInFrames={MOTION_REPOS_V3_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="VideoEffects" component={VideoEffectsReel} durationInFrames={VIDEO_EFFECTS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="VideoEffectsNoMusic" component={VideoEffectsReel} defaultProps={{ music: "none" }} durationInFrames={VIDEO_EFFECTS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PhoneBoxA" component={PhoneBoxA} durationInFrames={PHONEBOX_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PhoneBoxB" component={PhoneBoxB ?? Missing} durationInFrames={PHONEBOX_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PhoneBoxC" component={PhoneBoxC ?? Missing} durationInFrames={PHONEBOX_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="StylesV1" component={StylesV1} durationInFrames={STYLES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="StylesV1NoMusic" component={StylesV1} defaultProps={{ music: "none" }} durationInFrames={STYLES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="StylesV2" component={StylesV2} durationInFrames={STYLES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="StylesV2NoMusic" component={StylesV2} defaultProps={{ music: "none" }} durationInFrames={STYLES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="StylesV3" component={StylesV3} durationInFrames={STYLES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="StylesV3NoMusic" component={StylesV3} defaultProps={{ music: "none" }} durationInFrames={STYLES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="StylesCover" component={CoverTall} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StylesCoverSquare" component={CoverSquare} durationInFrames={1} fps={30} width={1080} height={1080} />
    <Composition id="StylesArtGallery" component={ArtGallery} defaultProps={{ p: 1, t: 0 }} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StylesArtGalleryMid" component={ArtGallery} defaultProps={{ p: 0.55, t: 1.2 }} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="StylesThumb" component={ArtOne} defaultProps={{ id: "blueprint", p: 1, t: 0 }} durationInFrames={1} fps={30} width={600} height={760} />
    <Composition id="StylesArtOne" component={ArtOne} defaultProps={{ id: "blueprint", p: 1, t: 0 }} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="ClaudeUltra" component={ClaudeUltraReel} durationInFrames={CLAUDE_ULTRA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ClaudeUltraNoMusic" component={ClaudeUltraReel} defaultProps={{ music: "none" }} durationInFrames={CLAUDE_ULTRA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="OffGrid" component={OffGridReel} durationInFrames={OFF_GRID_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="OffGridNoMusic" component={OffGridReel} defaultProps={{ music: "none" }} durationInFrames={OFF_GRID_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="OffGridPro" component={OffGridProReel} durationInFrames={OFF_GRID_PRO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="OffGridProNoMusic" component={OffGridProReel} defaultProps={{ music: "none" }} durationInFrames={OFF_GRID_PRO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EraseData" component={EraseDataReel} durationInFrames={ERASE_DATA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="EraseDataNoMusic" component={EraseDataReel} defaultProps={{ music: "none" }} durationInFrames={ERASE_DATA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ReaVideo" component={ReaVideoReel} durationInFrames={REA_VIDEO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ReaVideoNoMusic" component={ReaVideoReel} defaultProps={{ music: "none" }} durationInFrames={REA_VIDEO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Unslop" component={UnslopReel} durationInFrames={UNSLOP_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="UnslopNoMusic" component={UnslopReel} defaultProps={{ music: "none" }} durationInFrames={UNSLOP_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BlenderProbe" component={BlenderProbe} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="ScreenStill" component={ScreenStill} defaultProps={{ kind: "buzz" }} durationInFrames={1} fps={30} width={900} height={1950} />
    <Composition id="PhoneProbe" component={PhoneProbe} defaultProps={{ variant: "hook" }} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="Timesfm" component={TimesfmReel} durationInFrames={TIMESFM_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TimesfmNoMusic" component={TimesfmReel} defaultProps={{ music: "none" }} durationInFrames={TIMESFM_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ClaudeWifi" component={ClaudeWifiReel} durationInFrames={CLAUDE_WIFI_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ClaudeWifiNoMusic" component={ClaudeWifiReel} defaultProps={{ music: "none" }} durationInFrames={CLAUDE_WIFI_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="NvidiaCeo" component={NvidiaCeoReel} durationInFrames={NVIDIA_CEO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="NvidiaCeoNoMusic" component={NvidiaCeoReel} defaultProps={{ music: "none" }} durationInFrames={NVIDIA_CEO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="NvCoverA" component={NvCoverA} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="NvCoverB" component={NvCoverB} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="NvCoverC" component={NvCoverC} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="NvidiaCeoCat" component={NvidiaCeoReel} defaultProps={{ music: "cat" as const }} durationInFrames={NVIDIA_CEO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="NvidiaCeoTtb" component={NvidiaCeoReel} defaultProps={{ music: "ttb" as const }} durationInFrames={NVIDIA_CEO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="HiggsfieldClaude" component={HiggsfieldClaudeReel} durationInFrames={HIGGSFIELD_CLAUDE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="HiggsfieldClaudeNoMusic" component={HiggsfieldClaudeReel} defaultProps={{ music: "none" }} durationInFrames={HIGGSFIELD_CLAUDE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CvAts" component={CvAtsReel} durationInFrames={CV_ATS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CvAtsNoMusic" component={CvAtsReel} defaultProps={{ music: "none" }} durationInFrames={CV_ATS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CvCoverA" component={CvCoverA} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CvCoverB" component={CvCoverB} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="CvCoverC" component={CvCoverC} durationInFrames={1} fps={30} width={1080} height={1920} />
    {/* new-reel.sh adds compositions above this line */}
  </>
);
