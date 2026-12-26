import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, FPS, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eIn, eInOut, eOut, fill, lerp, ramp } from "../../theme/lib";
import { ART_COMPONENTS } from "./Gallery";
import { Thumb } from "./art/Thumb";
import { STYLES } from "./art/rocket";
import { Sketch } from "./art/Sketch";
import { A, BED, CHROME, HB, KEY, MARKS, VOICE, WORDS as WORDLIST, cues, darkW, salmonW, ws } from "./script";

/**
 * V2 · FULL BLEED — the art leaves the card and fills the width of the frame.
 *
 * The picture is one 1080 × 1020 film frame (y 580–1600) with its own film-edge bar: style name, ten dashes, counter.
 * Styles arrive as a filmstrip pull — the whole strip slides up one frame per name, never cutting. The ten-up grid and
 * the code beat then take the full screen.
 */

const WIN = { top: 600, h: 940 };
const STYLE_START = [9, 10, 12, 13, 14, 15, 17, 19, 20, 22];
const styleAt = (i: number) => ws(STYLE_START[i]);

/** Which panel is on screen, and how far the strip has travelled. */
const stripShift = (t: number) => {
  let s = 0;
  for (let i = 0; i < 10; i++) s += (WIN.h + 8) * eInOut(ramp(t, styleAt(i) - 0.42, styleAt(i) - 0.02));
  return s;
};
const panelIndex = (t: number) => STYLES.reduce((n, _, i) => (t >= styleAt(i) - 0.02 ? i : n), -1);

/** One film frame: art edge to edge, plus its edge markings. */
const Panel: React.FC<{ k: number; t: number }> = ({ k, t }) => {
  const style = k >= 1 ? STYLES[k - 1] : null;
  const Art = k === 0 ? Sketch : ART_COMPONENTS[style!.id];
  const p = k === 0 ? ramp(t, A.one, A.first - 0.1) : ramp(t, styleAt(k - 1) + 0.1, styleAt(k - 1) + 0.8);
  return (
    <div style={{ width: 1080, height: WIN.h, position: "relative", overflow: "hidden" }}>
      <Art p={Math.max(0.001, p)} t={t} />
    </div>
  );
};

const Window: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.same + 0.05) return null;
  const shift = stripShift(t);
  const idx = panelIndex(t);
  const out = eIn(ramp(t, A.same - 0.42, A.same - 0.02));
  const dash = STYLES.reduce((n, _, i) => (t >= styleAt(i) ? i + 1 : n), 0);
  return (
    <div style={{ ...fill, transform: `translateY(${-out * 1180}px)`, opacity: 1 - out * 0.4 }}>
      {/* the strip, clipped to the frame */}
      <div style={{ ...abs({ left: 0, top: WIN.top, width: 1080, height: WIN.h }), overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: -shift, width: 1080 }}>
          {[0, ...Array.from({ length: 10 }, (_, i) => i + 1)].map((k) => (
            <div key={k} style={{ position: "relative", width: 1080, height: WIN.h, marginBottom: 8 }}>
              <Panel k={k} t={t} />
            </div>
          ))}
        </div>
      </div>
      {/* frame edges */}
      <div style={{ ...abs({ left: 0, right: 0, top: WIN.top, height: 4 }), background: C.ink, opacity: 0.95 }} />
      <div style={{ ...abs({ left: 0, right: 0, top: WIN.top + WIN.h - 3, height: 3 }), background: C.ink, opacity: 0.95 }} />
      {/* film edge bar, inside the frame */}
      <div style={{ ...abs({ left: 0, top: WIN.top + WIN.h }), width: 1080, height: 64, background: C.ink, display: "flex", alignItems: "center", padding: "0 34px", gap: 18 }}>
        <span style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.14em", color: C.cream, whiteSpace: "nowrap" }}>
          {idx < 0 ? (t > A.one ? "00 — SKETCH" : "00 — BLANK") : `${String(idx + 1).padStart(2, "0")} — ${STYLES[idx].short}`}
        </span>
        <div style={{ display: "flex", gap: 5, marginLeft: "auto", alignItems: "center", flex: "none" }}>
          {STYLES.map((s, i) => (
            <span key={s.id} style={{ width: 34, height: 6, borderRadius: 3, background: i < dash ? C.peach : "rgba(255,255,255,.22)" }} />
          ))}
        </div>
        <span style={{ fontFamily: MONO, fontSize: 23, color: C.peach, width: 78, textAlign: "right", flex: "none", marginLeft: 14 }}>{String(Math.max(0, dash)).padStart(2, "0")}/10</span>
      </div>
    </div>
  );
};

/* ================================================================ ten-up grid, edge to edge */
const Grid: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.same - 0.5 || t > A.every + 0.4) return null;
  const enter = eOut(ramp(t, A.same - 0.44, A.same + 0.06));
  const exit = eIn(ramp(t, A.every - 0.32, A.every + 0.05));
  const cell = 196;
  return (
    <div style={{ ...fill, transformOrigin: "50% 56%", transform: `translateY(${(1 - enter) * 1150}px) scale(${1 + exit * 1.9})`, opacity: 1 - ramp(t, A.every - 0.2, A.every - 0.03) }}>
      <div style={{ ...abs({ inset: -400 }), background: SALMON_BG }} />
      <div style={{ ...abs({ inset: -400 }), ...SALMON_GRID }} />
      <div style={{ ...abs({ left: 0, right: 0, top: 690 }), textAlign: "center", fontFamily: MONO, fontSize: 25, letterSpacing: "0.22em", color: C.peachD }}>
        TEN STYLES · ONE ROCKET
      </div>
      <div style={{ ...abs({ left: (1080 - (5 * cell + 4 * 18)) / 2, top: 762 }), display: "grid", gridTemplateColumns: `repeat(5, ${cell}px)`, gap: 18 }}>
        {STYLES.map((s, i) => {
          const k = ramp(t, A.same + 0.08 + i * 0.04, A.same + 0.4 + i * 0.04);
          return (
            <div key={s.id} style={{ transform: `scale(${lerp(1.2, 1, eOut(k))}) rotate(${(1 - eOut(k)) * 7}deg)`, opacity: clamp(k * 2.2) }}>
              <div style={{ height: 232, background: C.card, borderRadius: 18, padding: 8, boxShadow: "0 20px 38px -16px rgba(120,50,20,.45)" }}>
                <div style={{ width: "100%", height: "100%", borderRadius: 12, overflow: "hidden" }}>
                  <Thumb id={s.id} />
                </div>
              </div>
              <div style={{ marginTop: 10, textAlign: "center", fontFamily: MONO, fontSize: 17, letterSpacing: "0.08em", color: C.peachD }}>{["BLUEPRINT", "PAPER", "NEON", "ISOMETRIC", "WATERCOLOUR", "ASCII", "STAINED", "GLASS", "NOTEBOOK", "STICKER"][i]}</div>
            </div>
          );
        })}
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1360 }), display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: ramp(t, A.same + 0.7, A.same + 1.1) }}>
        <span style={{ width: 64, height: 2, background: "rgba(151,83,60,.45)" }} />
        <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.18em", color: C.peachD }}>10 PROMPTS · READY TO SEND</span>
        <span style={{ width: 64, height: 2, background: "rgba(151,83,60,.45)" }} />
      </div>
    </div>
  );
};

/* ================================================================ code beat, edge to edge */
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
      <div style={{ ...abs({ left: 60, top: 596 }), width: 960, background: "#241F1C", border: "2px solid rgba(255,255,255,.10)", borderRadius: 28, boxShadow: "0 50px 100px -40px rgba(0,0,0,.8)", overflow: "hidden", transform: `translateY(${(1 - eOut(inD)) * 50}px)` }}>
        <div style={{ height: 66, display: "flex", alignItems: "center", gap: 10, padding: "0 26px", borderBottom: "2px solid rgba(255,255,255,.07)" }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: 13, height: 13, borderRadius: 7, background: "#8A8780", opacity: 0.45 }} />
          ))}
          <span style={{ marginLeft: 10, fontFamily: MONO, fontSize: 23, color: "#8A8780", letterSpacing: "0.08em" }}>rocket.tsx</span>
          <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 20, color: C.peach }}>10 styles · 1 file</span>
        </div>
        <div style={{ padding: "30px 34px 34px" }}>
          {CODE.map((line, i) => {
            const k = ramp(t, A.every + 0.12 + i * 0.085, A.every + 0.7 + i * 0.09);
            return (
              <div key={i} style={{ display: "flex", gap: 20, fontFamily: MONO, fontSize: 27, lineHeight: 1.66, opacity: clamp(k * 3), transform: `translateX(${(1 - eOut(k)) * 16}px)`, whiteSpace: "pre" }}>
                <span style={{ color: "#55504A", width: 28, textAlign: "right" }}>{i + 1}</span>
                <span style={{ color: i === 4 || i === 5 ? C.peach : "#EDE6DF" }}>{line || " "}</span>
              </div>
            );
          })}
          <div style={{ marginTop: 24, paddingTop: 22, borderTop: "2px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontSize: 22, color: "#A9A29A", opacity: ramp(t, A.every + 1.05, A.every + 1.3) }}>
            <span style={{ width: 9, height: 9, borderRadius: 5, background: C.green }} />
            compiled ✓ · 10 styles, one file
          </div>
        </div>
      </div>
      {/* ten little proofs under the code */}
      <div style={{ ...abs({ left: 60, top: 1240 }), width: 960, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, opacity: ramp(t, A.every + 0.9, A.every + 1.2) }}>
        {STYLES.map((s) => {
          return (
            <div key={s.id} style={{ height: 120, borderRadius: 12, overflow: "hidden", border: "2px solid rgba(255,255,255,.12)" }}>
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
  [0, 1.04, 0, 6],
  [A.first, 1.0, 0, 0],
  [ws(13), 1.02, 2, -3],
  [ws(17), 1.0, -2, 2],
  [ws(20), 1.025, 0, -2],
  [A.same, 1.0, 0, 0],
  [A.every, 1.02, 0, 0],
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
      <Window t={t} />
      <Grid t={t} />
      <Code t={t} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <KeywordCta t={t} keyword="STYLES" a={A.cta - 0.5} slam={A.slam} send={A.send} end={A.end} link="10 prompts" />
    </Stage>
  );
};

export const StylesV2: React.FC<{ music?: "bed" | "none" }> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={8}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDLIST} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);

