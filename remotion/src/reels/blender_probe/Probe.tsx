import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Chrome, Headline, Stage, type CamKey } from "../../theme/kit";
import { C, MONO, abs, clamp, eOut, fill, ramp } from "../../theme/lib";
import { Tag } from "../../theme/ui";
import type { Word } from "../../theme/timing";

/**
 * BLENDER PROBE — not a reel. A 3 s test of the only question that matters for this repo:
 * does a rendered 3D object belong in the haneefbuilds frame?
 *
 * The prop is 90 real Blender 5.3 EEVEE frames (public/blender_probe/obj_0001..0090.png), RGBA, matte, inverted-hull
 * ink outline, palette locked to paper / salmon / ink. It is composited over the *real* Stage — paper gradient,
 * drifting 64 px grid, warm glow, grain — with the real Headline and Chrome, so the answer is honest.
 * No audio, no voice: this is a style frame, not an episode.
 */

const FRAMES = 90;
const CAM: CamKey[] = [
  [0, 1.0, 0, 0],
  [3, 1.05, 0, -16],
];

/* The headline words, hand-timed sharp (a probe has no voice take to align to). */
const WORDS: Word[] = [
  { w: "Blender,", start: -1, end: 2, phrase: 0 },
  { w: "in", start: -1, end: 2, phrase: 0 },
  { w: "the", start: -1, end: 2, phrase: 0 },
  { w: "house", start: -1, end: 2, phrase: 0 },
  { w: "style.", start: -1, end: 2, phrase: 0 },
];
const CONTACT = abs({ left: 300, top: 1396, width: 480, height: 78 });

export const BlenderProbe: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const p = clamp(f / (FRAMES - 1));
  const n = Math.min(FRAMES, f + 1);
  const src = staticFile(`blender_probe/obj_${String(n).padStart(4, "0")}.png`);
  const drop = eOut(ramp(t, 0, 0.35));

  return (
    <Stage t={t} cam={CAM}>
      {/* contact shadow — code, not render, so the prop sits on the paper instead of floating on it */}
      <div style={{ ...CONTACT, borderRadius: "50%", background: "radial-gradient(closest-side,rgba(70,58,46,.26),rgba(70,58,46,.10) 55%,rgba(70,58,46,0))", filter: "blur(14px)", opacity: clamp(drop) }} />

      <AbsoluteFill style={{ transform: `scale(0.8) translateY(${18 + (1 - drop) * 14}px)`, opacity: 1 }}>
        <Img src={src} style={{ ...fill, width: 1080, height: 1920 }} />
      </AbsoluteFill>

      {/* the one fact worth putting on screen: this is 90 real frames, and how long they took */}
      <div style={{ ...abs({ left: 0, right: 0, top: 1530, display: "flex", justifyContent: "center", gap: 14 }) }}>
        <Tag text="90 frames · EEVEE" size={26} />
        <Tag text="1.3 s / frame" size={26} kind="salmon" />
      </div>

      <Headline t={t} words={WORDS} blocks={[0]} marks={[{ a: 3, b: 4, k: "chip" }]} keys={new Set()} salmon={() => 0} dark={() => 0} max={104} />
      <Chrome t={t} rows={[[0, "THE PROBE", "not a skill yet", true]]} salmon={() => 0} dark={() => 0} footer="● rendered in blender 5.3 · no footage" />

      {/* frame counter, house mono, bottom-right: makes the loop readable when scrubbing stills */}
      <div style={{ ...abs({ right: 80, bottom: 120 }), fontFamily: MONO, fontSize: 24, letterSpacing: "0.08em", color: C.sub, opacity: 0.55 }}>{String(n).padStart(3, "0")} / {FRAMES}</div>
      <div style={{ ...abs({ left: 80, bottom: 120 }), fontFamily: MONO, fontSize: 24, letterSpacing: "0.08em", color: C.peachD, opacity: p > 0.02 ? 0.8 : 0 }}>probe · 3 s</div>
    </Stage>
  );
};
