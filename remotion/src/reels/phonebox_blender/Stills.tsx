import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Chrome, Headline, Stage, type CamKey } from "../../theme/kit";
import { C, MONO, abs, clamp, eOut, fill, ramp } from "../../theme/lib";
import { Tag } from "../../theme/ui";
import type { Word } from "../../theme/timing";
import { ScreenBuzz, ScreenHook, ScreenWidgets } from "./Screens";

/**
 * PHONEBOX × BLENDER — three frames of the phonebox reel, rebuilt with a rendered phone instead of a CSS mock.
 *
 * The question this answers, frame by frame: does a real 3D phone with a real UI texture hold up inside the house
 * frame, and is the perspective worth 90 frames of render and 50 MB of assets? Not a reel; three stills.
 */

/** Screen textures for Blender: 900 x 1950 = the screen quad's aspect. One still each. */
export const ScreenStill: React.FC<{ kind: "hook" | "buzz" | "widgets" }> = ({ kind }) => (
  <AbsoluteFill style={{ width: 900, height: 1950 }}>
    {kind === "hook" ? <ScreenHook /> : kind === "buzz" ? <ScreenBuzz /> : <ScreenWidgets />}
  </AbsoluteFill>
);

type Variant = "hook" | "buzz" | "widgets";

const COPY: Record<Variant, { head: string; mark: [number, number]; tag: string; pill: string; footer: string; note: string[] }> = {
  hook: {
    head: "Don't throw away your old phone.",
    mark: [4, 5],
    tag: "OLD PHONE · NEW JOB",
    pill: "a spare Android",
    footer: "● rebuilt in blender · screen is real UI",
    note: ["2018 Android", "still alive"],
  },
  buzz: {
    head: "When Claude needs you, the phone buzzes.",
    mark: [5, 6],
    tag: "CLAUDE CODE",
    pill: "needs you",
    footer: "● rebuilt in blender · screen is real UI",
    note: ["waiting", "state → buzz"],
  },
  widgets: {
    head: "Your CPU, your music, your weather.",
    mark: [1, 2],
    tag: "LIVE WIDGETS",
    pill: "● running",
    footer: "● rebuilt in blender · screen is real UI",
    note: ["dozens of widgets", "usb · no cloud"],
  },
};

const words = (head: string): Word[] => head.split(" ").map((w) => ({ w, start: -1, end: 2, phrase: 0 }));

/* Per-variant framing: where the phone sits and how the code-drawn contact shadow follows it. */
const SHOT: Record<Variant, { scale: number; y: number; shadow: { left: number; top: number; width: number; height: number; op: number } }> = {
  hook: { scale: 0.78, y: 96, shadow: { left: 260, top: 1384, width: 560, height: 104, op: 0.3 } },
  buzz: { scale: 0.70, y: 52, shadow: { left: 330, top: 1414, width: 420, height: 88, op: 0.45 } },
  widgets: { scale: 0.73, y: 60, shadow: { left: 300, top: 1416, width: 470, height: 90, op: 0.26 } },
};

const CAM: CamKey[] = [
  [0, 1.0, 0, 0],
  [3, 1.03, 0, -8],
];

export const PhoneProbe: React.FC<{ variant?: Variant }> = ({ variant = "hook" }) => {
  const t = 0.6;
  const c = COPY[variant];
  const s = SHOT[variant];
  const dark = variant === "buzz";
  const drop = eOut(ramp(t, 0, 0.35));
  return (
    <Stage t={t} cam={CAM}>
      {dark ? <AbsoluteFill style={{ background: "radial-gradient(60% 40% at 50% 52%,#3B332E,#2C2724 55%,#1F1B19 100%)" }} /> : null}
      {dark
        ? [0, 1, 2, 3].map((k) => {
            const size = 470 + k * 150;
            return <div key={k} style={{ ...abs({ left: 540 - size / 2, top: 1095 - size / 2, width: size, height: size }), borderRadius: "50%", border: `4px solid rgba(244,168,132,${0.5 - k * 0.1})` }} />;
          })
        : null}

      <div style={{ ...abs(s.shadow), borderRadius: "50%", background: `radial-gradient(closest-side,rgba(20,14,10,${s.shadow.op}),rgba(20,14,10,0))`, filter: "blur(16px)" }} />

      <AbsoluteFill style={{ transform: `translateY(${s.y + (1 - drop) * 16}px) scale(${s.scale})` }}>
        <Img src={staticFile(`phonebox_blender/phone_${variant}.png`)} style={{ ...fill, width: 1080, height: 1920 }} />
      </AbsoluteFill>


      <Headline t={t} words={words(c.head)} blocks={[0]} marks={[{ a: c.mark[0], b: c.mark[1], k: "chip" }]} keys={new Set()} salmon={() => 0} dark={() => (dark ? 1 : 0)} max={104} />
      <Chrome t={t} rows={[[0, c.tag, c.pill, true]]} salmon={() => 0} dark={() => (dark ? 1 : 0)} footer={c.footer} />

      <div style={{ ...abs({ left: 80, bottom: 120 }), fontFamily: MONO, fontSize: 24, letterSpacing: "0.08em", color: dark ? C.peach : C.peachD, opacity: clamp(drop) }}>frame · {variant}</div>
      <div style={{ ...abs({ right: 80, bottom: 120 }), fontFamily: MONO, fontSize: 24, letterSpacing: "0.08em", color: dark ? "#9A8D85" : C.sub, opacity: 0.6 }}>blender 5.3 · 1 still</div>
    </Stage>
  );
};
