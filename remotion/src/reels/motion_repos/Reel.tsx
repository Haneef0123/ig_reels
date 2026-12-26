import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, abs, clamp, eBack, eOut, fill, lerp, ramp } from "../../theme/lib";
import { Av, Tag, Ticks } from "../../theme/ui";
import * as parts from "./parts";
import * as V3 from "./script_v3";
import { A, BED, CHROME, HB, KEY, KEYWORD, LINK, MARKS, VOICE, WORDS, cues, darkW, salmonW, ws } from "./script";

/**
 * motion_repos × haneefbuilds — "20 free repos" reel, three edits on one script/voice.
 * v1: the reference's order, repo wall → four picks → HyperFrames → HTML→video → no timeline → GSAP →
 *     easing → Blender → 3D viewport → Shotcraft → editable → CTA (bed).
 * v2: different hook (20→4 counter), salmon shortlist, paper HyperFrames card, different CTA (no music).
 * v3: short cut, 9 lines, its own timing (no music).
 */

const camFor = (A: typeof import("./script").A): CamKey[] => [
  [0, 1.05, 0, 8],
  [A.but - 0.3, 1.0, 0, -4],
  [A.one - 0.3, 1.03, 0, 0],
  [A.claude - 0.3, 1.0, 0, 4],
  [A.no - 0.3, 1.03, 0, 0],
  [A.two - 0.3, 1.0, 0, -4],
  [A.they - 0.3, 1.03, 0, 0],
  [A.three - 0.3, 1.0, 0, 4],
  [A.ask - 0.3, 1.03, 0, 0],
  [A.fourShot - 0.3, 1.0, 0, -4],
  [A.edit - 0.3, 1.03, 0, 0],
  [A.cta - 0.3, 1.0, 0, 4],
  [A.end, 1.04, 0, -8],
];

const CtaB: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.cta - 0.5) return null;
  const rise = eOut(ramp(t, A.cta - 0.5, A.cta - 0.04));
  const typed = "STUDIO".slice(0, Math.floor(ramp(t, A.cta, A.slam - 0.02) * 6));
  const slam = ramp(t, A.slam - 0.04, A.slam + 0.2);
  const sent = ramp(t, A.send - 0.05, A.send + 0.24);
  const push = lerp(1, 1.045, ramp(t, A.slam, A.end));
  return (
    <div style={{ ...fill, transform: `scale(${push})`, transformOrigin: "50% 55%" }}>
      <div style={{ ...abs({ left: 60, top: 640, width: 960, height: 300 }), borderRadius: 26, background: C.peach, border: `3px solid ${C.peachLn}`, display: "grid", placeItems: "center", boxShadow: "0 30px 60px -24px rgba(151,83,60,.55)", transform: `scale(${lerp(1.8, 1, eOut(slam))}) rotate(${lerp(-6, -1.5, eOut(slam))}deg)`, opacity: clamp(slam * 3) }}>
        <Ticks s={22} off={-13} k={eBack(ramp(t, A.slam + 0.12, A.slam + 0.36))} />
        <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 212, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink }}>STUDIO</span>
      </div>
      <div style={{ ...abs({ left: 80, top: lerp(1950, 980, rise) }), width: 920, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, boxShadow: "0 34px 70px -24px rgba(70,58,46,.30)", padding: "24px 34px 30px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: DISPLAY, fontSize: 42, fontWeight: 800 }}>
          <Av t="you" size={62} /> Sent to your DMs <span style={{ marginLeft: "auto", transform: `scale(${eBack(sent)})`, opacity: clamp(sent * 3) }}><Tag text="✓ delivered" kind="green" size={22} /></span>
        </div>
        <div style={{ marginTop: 16, border: `2px solid ${C.peachLn}`, borderRadius: 16, background: C.peachLt, padding: "16px 20px", fontFamily: MONO, fontSize: 26, color: C.ink, display: "flex", alignItems: "center", gap: 14, opacity: clamp(ramp(t, A.send - 0.14, A.send + 0.06) * 3), transform: `translateY(${(1 - eOut(ramp(t, A.send - 0.14, A.send + 0.1))) * 16}px)` }}>
          <span style={{ color: C.peachD }}>20 repos</span>
          <span style={{ color: C.sub }}>·</span>
          <span style={{ color: C.lead }}>the full shortlist + the 4 picks</span>
          <span style={{ marginLeft: "auto", color: C.peachLn, opacity: Math.floor(t * 4) % 2 ? 1 : 0.2 }}>▌</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 18 }}>
          <Av t="you" size={56} />
          <div style={{ flex: 1, border: `2px solid ${C.cardLine}`, borderRadius: 40, padding: "12px 24px", fontFamily: DISPLAY, fontSize: 30, fontWeight: typed ? 800 : 500, color: typed ? C.ink : C.lead }}>
            {typed || "Add a comment…"}{typed ? <span style={{ color: C.peachLn }}>|</span> : null}
          </div>
          <div style={{ width: 66, height: 66, borderRadius: 33, background: C.peach, display: "grid", placeItems: "center" }}>
            <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={2.8} strokeLinecap="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </div>
        </div>
      </div>
    </div>
  );
};

const Picture: React.FC<{ variant: "v1" | "v2" }> = ({ variant }) => {
  const raw = useCurrentFrame();
  const t = raw / FPS;
  const T = { ws, we: ws, A, DURATION: A.end };
  return (
    <Stage
      t={t}
      cam={camFor(A)}
      overlay={<><Chrome t={t} rows={CHROME} salmon={variant === "v2" ? salmonW2 : salmonW} dark={darkW} endFooter={{ from: A.cta, text: "● recreated demo · not affiliated with the projects shown" }} /><Headline t={t} words={WORDS} blocks={HB} marks={variant === "v2" ? MARKS_V2 : MARKS} keys={KEY} salmon={variant === "v2" ? salmonW2 : salmonW} dark={darkW} /></>}
    >
      <parts.Marquee t={t} T={T} />
      <parts.Four t={t} T={T} grid={variant === "v2"} />
      {variant === "v1" ? <parts.Hyper t={t} T={T} /> : <parts.HyperCard t={t} T={T} />}
      <parts.HtmlVideo t={t} T={T} />
      <parts.NoTimeline t={t} T={T} />
      <parts.Gsap t={t} T={T} />
      <parts.Easing t={t} T={T} />
      <parts.Blender t={t} T={T} />
      <parts.Viewport t={t} T={T} />
      <parts.Shotcraft t={t} T={T} />
      <parts.EditShot t={t} T={T} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      {variant === "v1" ? <KeywordCta t={t} keyword={KEYWORD} a={A.cta - 0.34} slam={A.slam} send={A.send} end={A.end} link={LINK} /> : <CtaB t={t} />}
    </Stage>
  );
};

/** v2's salmon beat is the shortlist, not the HyperFrames name. */
const salmonW2 = (t: number) => ramp(t, A.but - 0.1, A.but + 0.12) * (1 - ramp(t, A.one - 0.22, A.one - 0.02));

const MARKS_V2 = MARKS.map((m) => (m.a === 15 ? { ...m, k: "box" as const } : m));

export type ReelProps = { music?: "bed" | "none" };

export const MotionReposV1: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}><Picture variant="v1" /></CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);

export const MotionReposV2: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}><Picture variant="v2" /></CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? { file: "content_skills/music/bed.wav", vol: 0.38 } : undefined} cues={cues()} />
  </AbsoluteFill>
);

/** v3: the short cut. Same scenes minus the three dropped lines. */
const PictureV3: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const T = { ws: V3.ws, we: V3.we, A: V3.A, DURATION: V3.DURATION };
  return (
    <Stage
      t={t}
      cam={camFor(V3.A)}
      overlay={<><Chrome t={t} rows={V3.CHROME} salmon={V3.salmonW} dark={V3.darkW} endFooter={{ from: V3.A.cta, text: "● recreated demo · not affiliated with the projects shown" }} /><Headline t={t} words={V3.WORDS} blocks={V3.HB} marks={V3.MARKS} keys={V3.KEY} salmon={V3.salmonW} dark={V3.darkW} /></>}
    >
      <parts.Marquee t={t} T={T} />
      <parts.Four t={t} T={T} />
      <parts.Hyper t={t} T={T} />
      <parts.HtmlVideo t={t} T={T} />
      <parts.Gsap t={t} T={T} />
      <parts.Blender t={t} T={T} />
      <parts.Viewport t={t} T={T} />
      <parts.Shotcraft t={t} T={T} />
      <Wipe t={t} a={V3.A.cta - 0.46} b={V3.A.cta - 0.1} />
      <KeywordCta t={t} keyword={V3.KEYWORD} a={V3.A.cta - 0.32} slam={V3.A.slam} send={V3.A.send} end={V3.A.end} link={V3.LINK} />
    </Stage>
  );
};

export const MotionReposV3: React.FC<ReelProps> = ({ music = "none" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}><PictureV3 /></CameraMotionBlur>
    <ReelAudio voice={V3.VOICE} words={V3.WORDS} end={V3.A.end} bed={music === "bed" ? V3.BED : undefined} cues={V3.cues()} />
  </AbsoluteFill>
);
