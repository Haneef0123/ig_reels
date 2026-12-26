import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, FPS, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eIn, eInOut, eOut, fill, lerp, ramp } from "../../theme/lib";
import { ART_COMPONENTS } from "./Gallery";
import { Thumb } from "./art/Thumb";
import { STYLES } from "./art/rocket";
import { Blank, Sketch } from "./art/Sketch";
import { A, BED, CHROME, HB, KEY, MARKS, VOICE, WORDS as WORDLIST, cues, darkW, salmonW, ws } from "./script";

/**
 * V1 · GALLERY — the reference, rebuilt in the house frame.
 *
 * One white mat card holds the art window; every style arrives by flipping the card over on its Y axis (no cuts, no
 * fades). Above it the headline is the spoken style name; below it a ten-dash progress bar fills one dash per style.
 * Pop beats: the ten-up grid goes full salmon, the "is code" line goes full dark.
 */

const CARD = { left: 58, top: 590, w: 964, h: 916 };
const GRID_NAME = ["BLUEPRINT", "PAPER", "NEON", "ISOMETRIC", "WATERCOLOUR", "ASCII", "STAINED", "GLASS", "NOTEBOOK", "STICKER"];
const ART_BEATS = 12; // blank, sketch, then ten styles

/** Beat start times, in order. */
const starts = (): number[] => [0, A.one, A.first, ws(10), ws(12), ws(13), ws(14), ws(15), ws(17), ws(19), ws(20), ws(22)];
const ends = (): number[] => [...starts().slice(1), A.same];

/** A face of the card: the white mat and the art window. */
const Face: React.FC<{ k: number; t: number }> = ({ k, t }) => {
  const style = k >= 2 ? STYLES[k - 2] : null;
  const Art = k === 0 ? Blank : k === 1 ? Sketch : ART_COMPONENTS[style!.id];
  // styles arrive finished — the flip is the reveal; the sketch draws itself because that is the hook
  const p = k < 2 ? ramp(t, A.one + 0.05, A.first - 0.05) : 1;
  return (
    <div style={{ width: CARD.w, height: CARD.h, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 34, boxShadow: "0 44px 90px -34px rgba(70,58,46,.40), 0 12px 28px -10px rgba(70,58,46,.16)", padding: 16 }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 22, overflow: "hidden", position: "relative" }}>
        <Art p={p} t={t} />
        {k < 2 ? (
          <div style={{ ...abs({ left: 0, right: 0, bottom: 22 }), textAlign: "center", fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.sub }}>
            {k === 0 ? "ONE SUBJECT" : "ONE PROMPT"}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/** The card, flipping from one beat to the next. */
const Deck: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.same + 0.1) return null;
  const S = starts();
  const E = ends();
  return (
    <>
      {Array.from({ length: ART_BEATS }, (_, k) => {
        const a = S[k];
        const b = E[k];
        const last = k === ART_BEATS - 1;
        if (t < a - 0.02 || t > b + 0.02) return null;
        // the flip that ends this beat (the last beat exits into the grid instead)
        const flip = last ? 0 : eInOut(ramp(t, b - 0.44, b - 0.02));
        const rot = -180 * flip;
        const dip = 1 - 0.045 * Math.sin(Math.PI * flip);
        const beatIndex = k - 2; // ≥ 0 for styles
        const cam = beatIndex >= 0 ? Math.sin(t * 0.7 + beatIndex) * 1.2 : 0;
        const enterY = k === 0 ? (1 - eOut(ramp(t, a, a + 0.28))) * 14 : 0;   // only the very first card rises in
        const leave = eIn(ramp(t, A.same - 0.46, A.same - 0.02));             // the deck rolls up as the grid arrives
        return (
          <div key={k} style={{ ...fill, perspective: 1800, perspectiveOrigin: "50% 46%", transform: `translateY(${-leave * 1100}px)` }}>
            <div
              style={{
                ...abs({ left: CARD.left, top: CARD.top }),
                transformStyle: "preserve-3d",
                transform: `translateY(${enterY}px) rotateY(${rot}deg) rotateZ(${cam * 0.12}deg) scale(${dip})`,
              }}
            >
              <div style={{ backfaceVisibility: "hidden" }}>
                <Face k={k} t={t} />
              </div>
              {!last ? (
                <div style={{ ...abs({ left: 0, top: 0 }), transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
                  <Face k={k + 1} t={t} />
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </>
  );
};

/** Ten dashes under the card: one per style, filled as each one is named. */
const Progress: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.first - 0.5 || t > A.same + 0.1) return null;
  const idx = STYLES.reduce((n, _, i) => (t >= ws(STYLE_START[i]) ? i + 1 : n), 0);
  const next = STYLE_START[idx];
  const part = idx < 10 && next !== undefined ? ramp(t, ws(next) - 0.06, ws(next) + 0.22) : 0;
  if (t > A.same - 0.4) return null;
  return (
    <div style={{ ...abs({ left: 60, right: 60, top: CARD.top + CARD.h + 34 }), display: "flex", justifyContent: "center", alignItems: "center", gap: 14 }}>
      {STYLES.map((s, i) => {
        const done = i < idx;
        const cur = i === idx;
        const w = 76;
        return (
          <div key={s.id} style={{ width: w, height: 12, borderRadius: 6, background: "#C6C2BA", overflow: "hidden", boxShadow: "inset 0 1px 2px rgba(70,58,46,.18)" }}>
            <div style={{ width: `${(done ? 1 : cur ? part : 0) * 100}%`, height: "100%", background: C.peach, borderRadius: 5 }} />
          </div>
        );
      })}
      <span style={{ marginLeft: 12, fontFamily: MONO, fontSize: 24, color: C.sub, letterSpacing: "0.06em", width: 124, textAlign: "right", whiteSpace: "nowrap", flex: "none" }}>
        {String(Math.max(1, idx)).padStart(2, "0")} / 10
      </span>
    </div>
  );
};

/** Word index of each style's first name word, in beat order. */
const STYLE_START = [9, 10, 12, 13, 14, 15, 17, 19, 20, 22];

/* ================================================================ the ten-up grid, full salmon */
const Grid: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.same - 0.5 || t > A.every + 0.4) return null;
  const enter = eOut(ramp(t, A.same - 0.46, A.same + 0.04));
  const exit = eIn(ramp(t, A.every - 0.34, A.every + 0.04));
  const cell = 176;
  const gap = 16;
  const top = 706;
  return (
    <div style={{ ...fill, transformOrigin: "50% 52%", transform: `translateY(${(1 - enter) * 900}px) scale(${1 + exit * 2.2})`, opacity: 1 - ramp(t, A.every - 0.2, A.every - 0.03) }}>
      <div style={{ ...abs({ inset: -400 }), background: SALMON_BG }} />
      <div style={{ ...abs({ inset: -400 }), ...SALMON_GRID }} />
      <div style={{ ...abs({ left: 0, right: 0, top: top - 58 }), textAlign: "center", fontFamily: MONO, fontSize: 24, letterSpacing: "0.2em", color: C.peachD }}>
        TEN STYLES · ONE ROCKET
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1330 }), display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: ramp(t, A.same + 0.7, A.same + 1.1) }}>
        <span style={{ width: 64, height: 2, background: "rgba(151,83,60,.45)" }} />
        <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.18em", color: C.peachD }}>10 PROMPTS · READY TO SEND</span>
        <span style={{ width: 64, height: 2, background: "rgba(151,83,60,.45)" }} />
      </div>
      <div style={{ ...abs({ left: 84, top }), width: 5 * cell + 4 * gap, display: "grid", gridTemplateColumns: `repeat(5, ${cell}px)`, gap }}>
        {STYLES.map((s, i) => {
          const k = ramp(t, A.same + 0.1 + i * 0.045, A.same + 0.42 + i * 0.045);
          return (
            <div key={s.id} style={{ transform: `scale(${lerp(1.16, 1, eOut(k))}) rotate(${(1 - eOut(k)) * 6}deg)`, opacity: clamp(k * 2.2) }}>
              <div style={{ height: 216, background: C.card, borderRadius: 16, padding: 7, boxShadow: "0 18px 34px -16px rgba(120,50,20,.45)" }}>
                <div style={{ width: "100%", height: "100%", borderRadius: 11, overflow: "hidden" }}>
                  <Thumb id={s.id} />
                </div>
              </div>
              <div style={{ marginTop: 10, textAlign: "center", fontFamily: MONO, fontSize: 16, letterSpacing: "0.06em", color: C.peachD, whiteSpace: "nowrap" }}>
                {String(i + 1).padStart(2, "0")} {GRID_NAME[i]}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ================================================================ the code beat, full dark */
const CODE = [
  "const styles = [blueprint, paper, neon, isometric,",
  "  watercolor, ascii, stained, glass,",
  "  notebook, sticker];",
  "",
  "export const Rocket = ({ i, reveal }) => (",
  "  <Screen style={styles[i]} p={reveal} />",
  ");",
];

const Code: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.every - 0.3 || t > A.cta + 0.1) return null;
  const inD = ramp(t, A.every - 0.34, A.every - 0.04);
  const out = ramp(t, A.cta - 0.3, A.cta + 0.02);
  return (
    <div style={{ ...fill, opacity: inD * (1 - out) }}>
      <DarkBg t={t} />
      <div style={{ ...abs({ left: 80, top: 600 }), width: 920, background: "#241F1C", border: "2px solid rgba(255,255,255,.10)", borderRadius: 26, boxShadow: "0 40px 80px -30px rgba(0,0,0,.7)", overflow: "hidden", transform: `translateY(${(1 - eOut(inD)) * 40}px)` }}>
        <div style={{ height: 62, display: "flex", alignItems: "center", gap: 10, padding: "0 24px", borderBottom: "2px solid rgba(255,255,255,.07)" }}>
          {["#8A8780", "#8A8780", "#8A8780"].map((c, i) => (
            <span key={i} style={{ width: 13, height: 13, borderRadius: 7, background: c, opacity: 0.5 }} />
          ))}
          <span style={{ marginLeft: 10, fontFamily: MONO, fontSize: 22, color: "#8A8780", letterSpacing: "0.08em" }}>rocket.tsx</span>
          <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 20, color: C.peach }}>10 styles · 1 file</span>
        </div>
        <div style={{ padding: "26px 30px 30px" }}>
          {CODE.map((line, i) => {
            const k = ramp(t, A.every + 0.12 + i * 0.085, A.every + 0.28 + i * 0.085);
            return (
              <div key={i} style={{ display: "flex", gap: 18, fontFamily: MONO, fontSize: 25, lineHeight: 1.62, opacity: clamp(k * 3), transform: `translateX(${(1 - eOut(k)) * 14}px)`, whiteSpace: "pre" }}>
                <span style={{ color: "#55504A", width: 26, textAlign: "right" }}>{i + 1}</span>
                <span style={{ color: i === 4 || i === 5 ? C.peach : "#EDE6DF" }}>{line || " "}</span>
              </div>
            );
          })}
          <div style={{ marginTop: 22, paddingTop: 20, borderTop: "2px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontSize: 21, color: "#A9A29A", opacity: ramp(t, A.every + 1.0, A.every + 1.25) }}>
            <span style={{ width: 9, height: 9, borderRadius: 5, background: C.green }} />
            compiled ✓ · 10 styles, one file
          </div>
        </div>
      </div>
      {/* ten little proofs: this code is the thing on screen */}
      <div style={{ ...abs({ left: 80, top: 1152 }), width: 920, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, opacity: ramp(t, A.every + 1.05, A.every + 1.4) }}>
        {STYLES.map((s) => {
          return (
            <div key={s.id} style={{ height: 112, borderRadius: 12, overflow: "hidden", border: "2px solid rgba(255,255,255,.12)" }}>
              <Thumb id={s.id} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ================================================================ camera + picture */
const CAM: CamKey[] = [
  [0, 1.05, 0, 8],
  [A.one, 1.0, 0, 0],
  [A.first, 1.02, 0, -4],
  [ws(13), 1.0, 2, 2],
  [ws(17), 1.025, -2, -2],
  [ws(20), 1.0, 0, 4],
  [A.same, 1.02, 0, 0],
  [A.every, 1.0, 0, 0],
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
      <Deck t={t} />
      <Progress t={t} />
      <Grid t={t} />
      <Code t={t} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <KeywordCta t={t} keyword="STYLES" a={A.cta - 0.5} slam={A.slam} send={A.send} end={A.end} link="10 prompts" />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const StylesV1: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={8}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDLIST} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);

