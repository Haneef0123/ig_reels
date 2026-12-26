import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, SHADOW, abs, clamp, eOut, fill, lerp, ramp } from "../../theme/lib";
import { ART_COMPONENTS } from "./Gallery";
import { Thumb } from "./art/Thumb";
import { STYLES } from "./art/rocket";
import { Sketch } from "./art/Sketch";
import { A, BED, CHROME, HB, KEY, MARKS, VOICE, WORDS as WORDLIST, cues, darkW, salmonW, ws } from "./script";

/**
 * V3 · PROMPT → RENDER — the mechanism, not the gallery.
 *
 * A Claude window at the top types the prompt for each style; the render window below resolves the art. One headline
 * holds through all ten beats ("One rocket, ten art styles.") so the story is the prompt, not the type.
 */

const STYLE_START = [9, 10, 12, 13, 14, 15, 17, 19, 20, 22];
const styleAt = (i: number) => ws(STYLE_START[i]);
const lineOf = (i: number) => `animate a rocket — ${STYLES[i].name.toLowerCase()}, 4s, seamless loop`;

const Prompt: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.cta - 0.1) return null;
  const idx = STYLES.reduce((n, _, i) => (t >= styleAt(i) - 0.02 ? i : n), -1);
  const grid = t >= A.same - 0.02;
  const code = t >= A.every - 0.02;
  const text = code ? "show me the code for all ten" : grid ? "now render all ten side by side" : idx < 0 ? "animate a rocket" : lineOf(idx);
  const typed = text.slice(0, Math.floor(ramp(t, (grid || code ? A.same : idx < 0 ? 0.3 : styleAt(idx)) - 0.42, (grid || code ? A.same : idx < 0 ? 0.3 : styleAt(idx)) - 0.06) * text.length));
  const done = t > A.every + 1.2 || (idx >= 0 && t > styleAt(idx) + 0.55);
  const spin = (t * 300) % 360;
  const caret = Math.sin(t * 8) > 0;
  return (
    <div style={{ ...abs({ left: 70, top: 612 }), width: 940, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 28, boxShadow: SHADOW, overflow: "hidden" }}>
      <div style={{ height: 64, display: "flex", alignItems: "center", gap: 12, padding: "0 24px", borderBottom: "2px solid #EFECE7" }}>
        {["#EE9A92", "#EED38E", "#CFCBC4"].map((c) => (
          <span key={c} style={{ width: 15, height: 15, borderRadius: 8, background: c }} />
        ))}
        <span style={{ marginLeft: 8, fontFamily: MONO, fontSize: 22, color: "#3A3833", letterSpacing: "0.06em" }}>claude — new chat</span>
        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 20, color: C.sub }}>{code ? "code" : "art"}</span>
      </div>
      <div style={{ padding: "22px 28px 26px" }}>
        <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: "0.18em", color: C.sub }}>PROMPT</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 34, fontWeight: 600, letterSpacing: "-0.02em", color: C.ink, marginTop: 8, minHeight: 46, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {typed}
          <span style={{ color: C.peachLn, opacity: caret ? 1 : 0 }}>|</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12, fontFamily: MONO, fontSize: 21, color: C.sub }}>
          {done ? (
            <>
              <span style={{ color: C.green, fontSize: 22 }}>✓</span>
              <span>1 file · art/{code ? "rocket" : grid ? "all-styles" : STYLES[Math.max(0, idx)].id}.tsx</span>
            </>
          ) : (
            <>
              <span style={{ width: 18, height: 18, border: `2.5px solid ${C.cardLine}`, borderTopColor: C.peachLn, borderRadius: "50%", transform: `rotate(${spin}deg)` }} />
              <span>writing the component…</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/** The render window: one style resolving, then the ten-up contact sheet, then the code. */
const Render: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0.2 || t > A.cta - 0.06) return null;
  const idx = STYLES.reduce((n, _, i) => (t >= styleAt(i) - 0.02 ? i : n), 0);
  const beat = styleAt(idx);
  const grid = t >= A.same - 0.02;
  const code = t >= A.every - 0.02;
  const pre = t < A.first - 0.02;                       // before the first style the window draws the base sketch
  const p = pre ? ramp(t, A.one + 0.05, A.first - 0.16) : ramp(t, beat + 0.12, beat + 0.95);
  const resolve = pre ? 1 : ramp(t, beat + 0.05, beat + 0.35);
  const Art = ART_COMPONENTS[STYLES[Math.max(0, idx)].id];
  const frameIn = eOut(ramp(t, A.first - 0.55, A.first - 0.15));
  const scan = ((t * 700) % 1200) - 100;
  return (
    <div style={{ ...abs({ left: 70, top: 942 }), width: 940, height: 592, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 28, boxShadow: SHADOW, overflow: "hidden", transform: `translateY(${(1 - frameIn) * 40}px)` }}>
      <div style={{ height: 54, display: "flex", alignItems: "center", gap: 12, padding: "0 22px", borderBottom: "2px solid #EFECE7" }}>
        <span style={{ width: 10, height: 10, background: C.peach }} />
        <span style={{ fontFamily: MONO, fontSize: 21, color: C.sub, letterSpacing: "0.1em" }}>
          {code ? "rocket.tsx" : grid ? "all styles" : pre ? "rocket · canvas" : `rocket · ${STYLES[Math.max(0, idx)].short}`}
        </span>
        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 20, color: C.peachInk }}>
          {code ? "10 components" : grid ? "10 / 10" : pre ? "01 / 10" : `${String(idx + 1).padStart(2, "0")} / 10`}
        </span>
      </div>

      <div style={{ position: "relative", height: 534, overflow: "hidden" }}>
        {!grid && !code ? (
          <>
            <div style={{ position: "absolute", inset: 0, opacity: 1 - resolve * 0.9 }}>
              <Sketch p={pre ? p : clamp(ramp(t, beat, beat + 0.4))} t={t} />
            </div>
            <div style={{ position: "absolute", inset: 0, opacity: pre ? 0 : 1 }}>
              <Art p={Math.max(0.001, p)} t={t} />
            </div>
            <div style={{ ...abs({ left: 0, right: 0, top: scan, height: 3 }), background: C.peach, opacity: !pre && p < 0.98 ? 0.55 : 0 }} />
            <div style={{ ...abs({ left: 18, top: 16 }), fontFamily: MONO, fontSize: 18, color: "#fff", background: "rgba(20,20,22,.55)", padding: "4px 10px", borderRadius: 7, letterSpacing: "0.12em" }}>
              {pre ? "sketch" : `p ${Math.round(p * 100)}%`}
            </div>
          </>
        ) : null}

        {grid ? (
          <div style={{ position: "absolute", inset: 0, background: C.soft, padding: 16, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gridTemplateRows: "repeat(2, 1fr)", gap: 12 }}>
            {STYLES.map((s, i) => {
              const k = ramp(t, A.same + 0.06 + i * 0.04, A.same + 0.36 + i * 0.04);
              return (
                <div key={s.id} style={{ position: "relative", borderRadius: 10, overflow: "hidden", opacity: clamp(k * 2.4), transform: `scale(${lerp(0.92, 1, eOut(k))})` }}>
                  <Thumb id={s.id} />
                </div>
              );
            })}
          </div>
        ) : null}

        {code ? (
          <div style={{ position: "absolute", inset: 0, background: "#241F1C", padding: "18px 22px" }}>
            {[
              "const styles = [blueprint, paper, neon, isometric,",
              "  watercolor, ascii, stained, glass,",
              "  notebook, sticker];",
              "",
              "export const Rocket = ({ i, reveal }) => (",
              "  <Screen style={styles[i]} p={reveal} />",
              ");",
            ].map((line, i) => {
              const k = ramp(t, A.every + 0.12 + i * 0.085, A.every + 0.28 + i * 0.085);
              return (
                <div key={i} style={{ display: "flex", gap: 14, fontFamily: MONO, fontSize: 21, lineHeight: 1.72, opacity: clamp(k * 3), whiteSpace: "pre" }}>
                  <span style={{ color: "#55504A", width: 20, textAlign: "right" }}>{i + 1}</span>
                  <span style={{ color: i === 4 || i === 5 ? C.peach : "#EDE6DF" }}>{line || " "}</span>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
};

const CAM: CamKey[] = [
  [0, 1.05, 0, 8],
  [A.first, 1.0, 0, 0],
  [ws(13), 1.02, 2, 2],
  [ws(17), 1.0, -2, -2],
  [ws(20), 1.02, 0, 0],
  [A.same, 1.0, 0, 0],
  [A.every, 1.02, 0, -2],
  [A.cta, 1.0, 0, 0],
  [A.end, 1.03, 0, -8],
];

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta, text: "● recreated demo · spec ad · not affiliated with Anthropic" }} />
          <Headline t={t} words={WORDLIST} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} max={132} />
        </>
      }
    >
      <div style={{ ...fill, opacity: darkW(t) }}>
        <DarkBg t={t} />
      </div>
      <Prompt t={t} />
      <Render t={t} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <KeywordCta t={t} keyword="STYLES" a={A.cta - 0.5} slam={A.slam} send={A.send} end={A.end} link="10 prompts" />
    </Stage>
  );
};

export const StylesV3: React.FC<{ music?: "bed" | "none" }> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={8}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDLIST} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);

