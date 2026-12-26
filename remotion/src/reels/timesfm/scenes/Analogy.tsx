import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Bar, Card, Tag, Ticks } from "../../../theme/ui";
import { A } from "../script";

/**
 * Beats 4–5 (the analogy) and 6 (chunks) — one window that changes its mind, then the chart it implies.
 *
 * Analogy  A.analogy → A.chunk   the same white window: `chatgpt · language model` with tokens The cat sat on the ___
 *                                 and a next-token panel (mat 42% / floor 18% / sofa 9%), then at A.same the bar turns
 *                                 to `timesfm · time series model` in place, the sentence leaves upward and four salmon
 *                                 chunk boxes (1,204 1,187 1,240 ?) are revealed, with a thin series drawing through the
 *                                 beat and landing on A.nums. Exit: whips LEFT, and Chunks arrives from +1400 with it.
 * Chunks   A.chunk → A.proof     a 980-wide chart card: the daily series draws left-to-right with the words, the past
 *                                 splits into three salmon chunk boxes at A.small, then a dashed `now` line, two dashed
 *                                 `next chunk` blocks and a dashed forecast at A.predicts. Exit: push in ×2.2 about the
 *                                 forecast zone, fading into the dark beat.
 * Pure functions of t only — no state, timers or randomness (motion blur re-renders 16 sub-frames per frame).
 */

const TOKENS = ["The", "cat", "sat", "on", "the"];
const GUESSES: [string, number][] = [
  ["mat", 42],
  ["floor", 18],
  ["sofa", 9],
];
const VALUES = [1204, 1187, 1240];

const tokenAt = (i: number) => A.analogy + 0.16 + i * 0.12; // the sentence is on screen as the card lands
const BLANK_AT = A.sentence + 0.18;

/** 1,204 — no Intl, no padStart (lib is es2015), and every value here is four digits. */
const comma = (n: number) => {
  const s = String(Math.round(n));
  return s.length <= 3 ? s : `${s.slice(0, s.length - 3)},${s.slice(s.length - 3)}`;
};

/** Smooth a point list into a quadratic chain through the midpoints (cheap, no overshoot). */
const curve = (pts: [number, number][]) => {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    d += ` Q${x0.toFixed(1)} ${y0.toFixed(1)} ${((x0 + x1) / 2).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return `${d} L${lx.toFixed(1)} ${ly.toFixed(1)}`;
};

/* ------------------------------------------------------------------ the little series behind the numbers */
const SRAW = Array.from({ length: 29 }, (_, i) => 0.5 + 0.17 * Math.sin(i / 2.3 + 0.3) + 0.1 * Math.sin(i / 5.1 + 1.2) + 0.03 * Math.sin(i * 1.4));
const SMIN = Math.min(...SRAW);
const SMAX = Math.max(...SRAW);
const SW = 848;
const SH = 300;
const SPTS: [number, number][] = SRAW.map((v, i) => [6 + (i / (SRAW.length - 1)) * (SW - 12), 274 - ((v - SMIN) / (SMAX - SMIN)) * 228]);
const SPATH = curve(SPTS);
const SAREA = `${SPATH} L${SPTS[SPTS.length - 1][0].toFixed(1)} ${SH} L${SPTS[0][0].toFixed(1)} ${SH} Z`;

/* ================================================================ beats 4–5 */
export const Analogy: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.analogy - 0.36 || t > A.chunk - 0.01) return null;

  const enter = eOut(ramp(t, A.analogy - 0.5, A.analogy - 0.02)); // rises from below, settles on "You"
  const whip = eIn(ramp(t, A.chunk - 0.34, A.chunk - 0.02)); // whips left on "So it reads"
  const morph = eInOut(ramp(t, A.same - 0.04, A.same + 0.26)); // bar + label crossfade ("TimesFM")
  const wordsOut = eIn(ramp(t, A.same - 0.02, A.same + 0.2)); // sentence leaves upward
  const wordsOp = 1 - ramp(t, A.same - 0.02, A.same + 0.12);
  const numsOp = clamp(ramp(t, A.same + 0.02, A.same + 0.2) * 2);
  const spark = eOut(ramp(t, A.same + 0.22, A.nums + 0.02)); // draws through "does the same thing", lands on "numbers."
  const caret = Math.floor(t * 3.1) % 2 ? 1 : 0.12;
  const shell = ramp(t, A.sentence - 0.18, A.sentence + 0.08); // the panel arrives with "reads a sentence"

  const headX = 6 + spark * (SW - 12);
  const hi = Math.floor((headX - 6) / (SW - 12) * (SRAW.length - 1));
  const hy = lerp(SPTS[Math.min(hi, SRAW.length - 1)][1], SPTS[Math.min(hi + 1, SRAW.length - 1)][1], clamp((headX - 6) / (SW - 12) * (SRAW.length - 1) - hi));

  const title = (a: string, b: string) => (
    <span style={{ position: "relative", display: "inline-block", width: 540, height: 34 }}>
      <span style={{ position: "absolute", left: 0, right: 0, textAlign: "center", whiteSpace: "nowrap", opacity: 1 - morph, filter: `blur(${morph * 5}px)` }}>{a}</span>
      <span style={{ position: "absolute", left: 0, right: 0, textAlign: "center", whiteSpace: "nowrap", opacity: morph, filter: `blur(${(1 - morph) * 5}px)` }}>{b}</span>
    </span>
  );

  return (
    <div style={fill}>
      <div style={{ ...abs({ left: 70, top: 640 }), transformOrigin: "50% 50%", transform: `translateX(${-1400 * whip}px) translateY(${420 * (1 - enter)}px) rotate(${lerp(4, -1.2, enter) - 4.8 * whip}deg)` }}>
        <Card w={940} h={760}>
          <Bar title={title("chatgpt · language model", "timesfm · time series model")} />

          <div style={{ position: "relative", height: 672 }}>
            {/* ---------------------------------------------------- label row */}
            <div style={{ ...abs({ left: 44, right: 44, top: 8, height: 28 }), display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 24, letterSpacing: "0.1em", color: C.sub }}>
              <span style={{ width: 14, height: 14, background: C.peach, flex: "none" }} />
              <span style={{ position: "relative", flex: 1, height: 26 }}>
                <span style={abs({ left: 0, top: 0, opacity: 1 - morph })}>prompt</span>
                <span style={abs({ left: 0, top: 0, opacity: morph })}>window</span>
              </span>
              <span style={{ position: "relative", width: 240, height: 26, textAlign: "right" }}>
                <span style={abs({ right: 0, top: 0, opacity: 1 - morph })}>6 tokens</span>
                <span style={abs({ right: 0, top: 0, opacity: morph })}>3 values + ?</span>
              </span>
            </div>

            {/* ---------------------------------------------------- token chips (beat 4) */}
            <div style={{ ...abs({ left: 44, top: 70 }), display: "flex", alignItems: "center", gap: 10, opacity: wordsOp, transform: `translateY(${-34 * wordsOut}px)` }}>
              {TOKENS.map((tok, i) => {
                const at = tokenAt(i);
                const tp = pop(t, at, 0.24);
                const slot = eOut(ramp(t, A.analogy + 0.14 + i * 0.05, A.analogy + 0.32 + i * 0.05));
                return (
                  <span key={i} style={{ position: "relative", display: "inline-flex" }}>
                    <span style={{ ...fill, border: `2px dashed ${C.cardLine}`, borderRadius: 16, opacity: slot * (1 - ramp(t, at - 0.02, at + 0.14)) }} />
                    <span style={{ background: C.soft, border: `2px solid ${C.cardLine}`, borderRadius: 16, padding: "14px 19px", fontFamily: DISPLAY, fontSize: 50, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1, color: C.ink, opacity: clamp((tp - 0.2) * 2), transform: `scale(${0.9 + 0.1 * tp})`, transformOrigin: "50% 100%" }}>{tok}</span>
                  </span>
                );
              })}
              {/* the blank the model is about to fill */}
              <span style={{ position: "relative", display: "inline-flex", transform: `scale(${pop(t, BLANK_AT, 0.26) * (1 + (t > A.nextWord ? 0.025 * Math.sin(t * 8) : 0))})`, transformOrigin: "50% 100%" }}>
                <span style={{ background: C.peachLt, border: `3px dashed ${C.peachLn}`, borderRadius: 16, padding: "14px 16px", minWidth: 96, textAlign: "center", fontFamily: DISPLAY, fontSize: 50, fontWeight: 800, letterSpacing: "0.04em", lineHeight: 1, color: C.peachInk, opacity: clamp(ramp(t, BLANK_AT, BLANK_AT + 0.12) * 3) }}>___</span>
              </span>
              {/* thinking dots while it decides */}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, marginLeft: 4, opacity: clamp(ramp(t, A.sentence + 0.2, A.sentence + 0.38) * (1 - ramp(t, A.nextWord + 0.1, A.nextWord + 0.24))) }}>
                {[0, 1, 2].map((k) => (
                  <span key={k} style={{ width: 11, height: 11, borderRadius: 6, background: C.peachLn, opacity: 0.2 + 0.8 * Math.max(0, Math.sin(t * 4.4 - k * 0.8)) }} />
                ))}
              </span>
            </div>

            {/* ---------------------------------------------------- next-token panel (beat 4) */}
            <div style={{ ...abs({ left: 44, right: 44, top: 196 }), background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 22, boxShadow: "0 22px 44px -20px rgba(70,58,46,.4)", padding: "16px 22px 18px", opacity: shell * wordsOp, transform: `translateY(${-26 * wordsOut}px) scale(${lerp(0.96, 1, eOut(ramp(t, A.analogy + 0.42, A.analogy + 0.7)))})`, transformOrigin: "50% 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: MONO, fontSize: 23, letterSpacing: "0.12em", color: C.sub }}>
                <span style={{ width: 10, height: 10, background: C.peachLn }} />
                next word
                <span style={{ marginLeft: "auto" }}>prob.</span>
              </div>
              {GUESSES.map(([word, p], k) => {
                const at = A.sentence + 0.3 + k * 0.09; // the candidate list builds on "reads a sentence"
                const pctAt = A.nextWord + k * 0.075;   // the percentages land on "next word"
                const pp = pop(t, at, 0.26);
                const grow = eOut(ramp(t, pctAt, pctAt + 0.32));
                const live = t >= at;
                const decided = t >= pctAt;
                const big = k === 0;
                return (
                  <div key={word} style={{ position: "relative", height: big ? 88 : 70, marginTop: k === 0 ? 12 : 10, borderRadius: 16, background: decided && big ? C.peach : live ? C.soft : "transparent", border: `${decided && big ? 3 : 2}px ${live ? "solid" : "dashed"} ${decided && big ? C.peachLn : C.cardLine}`, display: "flex", alignItems: "center", padding: "0 18px", gap: 14, transform: live ? `translateY(${(1 - pp) * 8}px) scale(${0.94 + 0.06 * pp})` : "none", transformOrigin: "50% 0", boxShadow: live && big ? "0 14px 26px -14px rgba(151,83,60,.6)" : "none" }}>
                    <span style={{ width: 24, fontFamily: MONO, fontSize: 24, color: decided && big ? C.peachD : live ? C.lead : C.cardLine }}>{k + 1}</span>
                    {live ? (
                      <>
                        <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: big ? 44 : 36, letterSpacing: "-0.02em", color: C.ink, lineHeight: 1 }}>{word}</span>
                        <span style={{ flex: 1, height: 12, borderRadius: 6, background: big ? "rgba(255,255,255,.5)" : "rgba(20,20,22,.07)", marginLeft: 8, overflow: "hidden" }}>
                          <span style={{ display: "block", height: "100%", width: `${(p / 42) * 100 * grow}%`, borderRadius: 6, background: big ? "rgba(255,255,255,.92)" : C.peachLn }} />
                        </span>
                        <span style={{ width: 68, textAlign: "right", fontFamily: MONO, fontSize: big ? 30 : 26, color: big && decided ? C.peachD : C.sub, opacity: decided ? 1 : 0.35 }}>{p}%</span>
                      </>
                    ) : (
                      <>
                        <span style={{ fontFamily: MONO, fontSize: 26, color: C.cardLine, letterSpacing: "0.3em", lineHeight: 1 }}>···</span>
                        <span style={{ flex: 1, height: 12, borderRadius: 6, background: C.soft, marginLeft: 8 }} />
                        <span style={{ width: 68 }} />
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ---------------------------------------------------- number tiles (beat 5) */}
            <div style={{ ...abs({ left: 44, top: 46 }), display: "flex", gap: 16, opacity: numsOp }}>
              {VALUES.map((v, k) => {
                const at = A.same + 0.05 + k * 0.07;
                const pp = pop(t, at, 0.28);
                return (
                  <div key={v} style={{ position: "relative", width: 200, height: 150, borderRadius: 18, background: C.peachLt, border: `3px solid ${C.peachLn}`, display: "grid", placeItems: "center", opacity: clamp(ramp(t, at, at + 0.1) * 3), transform: `scale(${0.8 + 0.2 * pp})`, transformOrigin: "50% 100%" }}>
                    <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 56, letterSpacing: "-0.03em", color: C.ink, marginTop: -8 }}>{comma(lerp(v * 0.84, v, eOut(ramp(t, at, at + 0.38))))}</span>
                    <span style={{ ...abs({ left: 0, right: 0, bottom: 12 }), textAlign: "center", fontFamily: MONO, fontSize: 22, color: C.peachD }}>{`t-${3 - k}`}</span>
                  </div>
                );
              })}
              <div style={{ position: "relative", width: 200, height: 150, borderRadius: 18, background: C.peachLt, border: `3px dashed ${C.peachLn}`, display: "grid", placeItems: "center", opacity: clamp(ramp(t, A.same + 0.26, A.same + 0.38) * 3), transform: `scale(${0.8 + 0.2 * pop(t, A.same + 0.26, 0.28)})`, transformOrigin: "50% 100%" }}>
                <Ticks s={11} off={-7} k={eBack(ramp(t, A.same + 0.34, A.same + 0.54))} />
                <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 62, color: C.peachInk, marginTop: -8 }}>
                  ?
                  <span style={{ display: "inline-block", width: 3, height: 40, marginLeft: 11, verticalAlign: "-3px", background: C.peachLn, opacity: caret }} />
                </span>
                <span style={{ ...abs({ left: 0, right: 0, bottom: 12 }), textAlign: "center", fontFamily: MONO, fontSize: 22, color: C.peachD }}>next</span>
              </div>
            </div>

            {/* ---------------------------------------------------- the series (beat 5) */}
            <div style={{ ...abs({ left: 44, top: 226 }), opacity: numsOp }}>
              <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
                <defs>
                  <linearGradient id="anSpark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={C.peach} stopOpacity=".34" />
                    <stop offset="1" stopColor={C.peach} stopOpacity="0" />
                  </linearGradient>
                  <clipPath id="anClip">
                    <rect x={0} y={0} width={headX} height={SH} />
                  </clipPath>
                </defs>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
                  <line key={k} x1={64 + k * 104} x2={64 + k * 104} y1={30} y2={282} stroke="rgba(20,20,22,.07)" strokeWidth={2} opacity={ramp(t, A.same + 0.32 + k * 0.05, A.same + 0.52 + k * 0.05)} />
                ))}
                <line x1={0} x2={SW} y1={282} y2={282} stroke={C.cardLine} strokeWidth={2} opacity={0.9} />
                <g clipPath="url(#anClip)">
                  <path d={SAREA} fill="url(#anSpark)" />
                  <path d={SPATH} fill="none" stroke={C.peachLn} strokeWidth={6} strokeLinecap="round" />
                </g>
                {spark > 0.02 && spark < 0.995 ? <circle cx={headX} cy={hy} r={11} fill={C.peach} stroke="#fff" strokeWidth={4} /> : null}
                <line x1={SW - 4} x2={SW - 4} y1={26} y2={286} stroke={C.peachLn} strokeWidth={3} strokeDasharray="4 10" opacity={ramp(t, A.nums + 0.5, A.nums + 0.72)} />
                {spark > 0.995 ? <circle cx={SPTS[SPTS.length - 1][0]} cy={SPTS[SPTS.length - 1][1]} r={12} fill={C.peach} stroke="#fff" strokeWidth={4} /> : null}
              </svg>
            </div>

            {/* ---------------------------------------------------- card foot */}
            <div style={{ ...abs({ left: 44, right: 44, top: 594, height: 30 }), display: "flex", alignItems: "center", fontFamily: MONO, fontSize: 24, color: C.lead }}>
              <span style={{ opacity: wordsOp }}>one word at a time</span>
              <span style={{ marginLeft: "auto", whiteSpace: "nowrap", color: C.peachInk, opacity: numsOp }}>daily values · next value ?</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ chunk chart geometry */
const NH = 96;
const NF = 32;
const NP = NH + NF;
const CX0 = 26;
const CX1 = 874;
const xOf = (i: number) => CX0 + (i / (NP - 1)) * (CX1 - CX0);
const CV = Array.from({ length: NP }, (_, i) => 0.5 + 0.15 * Math.sin(i / 10.5 + 0.4) + 0.052 * Math.sin(i / 2.55 + 1.1) + 0.028 * Math.sin(i / 1.42) + 0.105 * (i / (NP - 1)));
const VLO = Math.min(...CV);
const VHI = Math.max(...CV);
const CY0 = 118;
const CY1 = 504;
const yOf = (v: number) => CY1 - ((v - VLO) / (VHI - VLO)) * (CY1 - CY0);

const HIST_PTS: [number, number][] = Array.from({ length: NH }, (_, i) => [xOf(i), yOf(CV[i])]);
const FC_PTS: [number, number][] = Array.from({ length: NF + 1 }, (_, k) => [xOf(NH - 1 + k), yOf(CV[NH - 1 + k])]);
const HIST_PATH = curve(HIST_PTS);
const FC_PATH = curve(FC_PTS);
const HIST_AREA = `${HIST_PATH} L${xOf(NH - 1).toFixed(1)} ${CY1} L${xOf(0).toFixed(1)} ${CY1} Z`;

/** The chunk band: one band over the whole plot, cut into equal consecutive windows. Past = solid, future = dashed. */
const BAND = { y: 80, h: 454 };
const PAST = [0, 1, 2].map((k) => ({ x: xOf(k * 32), w: xOf(k * 32 + 31) - xOf(k * 32) }));
const NEXT = [0, 1].map((k) => ({ x: xOf(NH + k * 16) + 5, w: xOf(NH + k * 16 + 15) - xOf(NH + k * 16) - 5 }));
const NOWX = xOf(NH) - 1.5;

/* ================================================================ beat 6 */
export const Chunks: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.chunk - 0.36 || t > A.proof - 0.01) return null;

  const enter = eOut(ramp(t, A.chunk - 0.34, A.chunk + 0.01)); // whips in from +1400 as Analogy leaves left
  const draw = eOut(ramp(t, A.chunk + 0.02, A.chunk + 1.28)); // the history draws with the words
  const past = ramp(t, A.small - 0.04, A.small + 0.2);
  const bracket = eOut(ramp(t, A.small + 0.2, A.small + 0.52));
  const future = ramp(t, A.predicts - 0.04, A.predicts + 0.16);
  const fcDraw = eOut(ramp(t, A.predicts + 0.04, A.predicts + 0.56));
  const push = eIn(ramp(t, A.proof - 0.36, A.proof - 0.02));
  const fade = 1 - ramp(t, A.proof - 0.24, A.proof - 0.02);

  const headX = xOf(0) + draw * (xOf(NH - 1) - xOf(0));
  const hIdx = clamp((headX - xOf(0)) / (xOf(NH - 1) - xOf(0))) * (NH - 1);
  const hY = lerp(HIST_PTS[Math.floor(hIdx)][1], HIST_PTS[Math.min(Math.floor(hIdx) + 1, NH - 1)][1], hIdx - Math.floor(hIdx));
  const fcHead = xOf(NH - 1) + fcDraw * (xOf(NP - 1) - xOf(NH - 1));
  const fcIdx = clamp((fcHead - xOf(NH - 1)) / (xOf(NP - 1) - xOf(NH - 1))) * NF;
  const fcY = lerp(FC_PTS[Math.floor(fcIdx)][1], FC_PTS[Math.min(Math.floor(fcIdx) + 1, NF)][1], fcIdx - Math.floor(fcIdx));
  const lastY = FC_PTS[NF][1];

  return (
    <div style={{ ...fill, opacity: fade }}>
      <div style={{ ...abs({ left: 50, top: 620 }), transformOrigin: "62% 60%", transform: `translateX(${1400 * (1 - enter)}px) scale(${lerp(1, 2.2, push)}) rotate(${lerp(1.4, -0.7, enter)}deg)` }}>
        <Card w={980} h={890}>
          <Bar title="timesfm · forecast" />
          <div style={{ position: "relative", height: 802 }}>
            <div style={abs({ left: 18, top: 22 })}>
              <svg width={900} height={664} viewBox="0 0 900 664">
                <defs>
                  <linearGradient id="cmArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={C.peach} stopOpacity=".26" />
                    <stop offset="1" stopColor={C.peach} stopOpacity="0" />
                  </linearGradient>
                  <clipPath id="cmClip">
                    <rect x={0} y={0} width={headX} height={664} />
                  </clipPath>
                  <clipPath id="cmFcClip">
                    <rect x={xOf(NH - 1)} y={0} width={Math.max(0, fcHead - xOf(NH - 1))} height={664} />
                  </clipPath>
                </defs>

                {/* faint guides */}
                {[0, 16, 32, 48, 64, 80, 96, 111, 127].map((i) => (
                  <line key={`v${i}`} x1={xOf(i)} x2={xOf(i)} y1={100} y2={506} stroke="rgba(20,20,22,.05)" strokeWidth={2} />
                ))}
                {[0, 1, 2].map((k) => (
                  <line key={k} x1={CX0} x2={CX1} y1={180 + k * 130} y2={180 + k * 130} stroke="rgba(20,20,22,.06)" strokeWidth={2} />
                ))}

                <text x={CX0} y={18} fontFamily={MONO} fontSize={22} fill={C.lead}>daily units</text>

                {/* the past: three chunk windows, behind the line */}
                {PAST.map((b, k) => {
                  const at = A.small + k * 0.07;
                  const pp = pop(t, at, 0.3);
                  const cx = b.x + b.w / 2;
                  const cy = BAND.y + BAND.h / 2;
                  return (
                    <g key={k} opacity={clamp(ramp(t, at, at + 0.1) * 3)} transform={`translate(${cx} ${cy}) scale(${0.86 + 0.14 * pp}) translate(${-cx} ${-cy})`}>
                      <rect x={b.x} y={BAND.y} width={b.w} height={BAND.h} rx={18} fill={C.peachLt} stroke={C.peachLn} strokeWidth={3} />
                    </g>
                  );
                })}

                {/* the line itself */}
                <g clipPath="url(#cmClip)">
                  <path d={HIST_AREA} fill="url(#cmArea)" />
                  <path d={HIST_PATH} fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                </g>
                {draw > 0.01 && draw < 0.995 ? <circle cx={headX} cy={hY} r={11} fill={C.peachLn} stroke="#fff" strokeWidth={4} /> : null}
                {draw > 0.995 ? <circle cx={xOf(NH - 1)} cy={HIST_PTS[NH - 1][1]} r={11} fill={C.ink} stroke="#fff" strokeWidth={4} /> : null}

                {/* now */}
                <g opacity={future}>
                  <line x1={NOWX} x2={NOWX} y1={28} y2={586} stroke="rgba(26,26,30,.34)" strokeWidth={2} strokeDasharray="6 9" />
                  <text x={NOWX - 6} y={18} textAnchor="end" fontFamily={MONO} fontSize={22} fill={C.ink}>now</text>
                </g>

                {/* the next two chunks */}
                {NEXT.map((b, k) => {
                  const at = A.predicts + 0.06 + k * 0.1;
                  const pp = pop(t, at, 0.3);
                  const cx = b.x + b.w / 2;
                  const cy = BAND.y + BAND.h / 2;
                  return (
                    <g key={k} opacity={clamp(ramp(t, at, at + 0.1) * 3)} transform={`translate(${cx} ${cy}) scale(${0.8 + 0.2 * pp}) translate(${-cx} ${-cy})`}>
                      <rect x={b.x} y={BAND.y} width={b.w} height={BAND.h} rx={18} fill={C.peachLt} fillOpacity={0.72} stroke={C.peachLn} strokeWidth={3} strokeDasharray="9 8" strokeDashoffset={-t * 26} />
                    </g>
                  );
                })}

                {/* the forecast line, joined to the last real point */}
                <g clipPath="url(#cmFcClip)">
                  <path d={FC_PATH} fill="none" stroke={C.peachLn} strokeWidth={6} strokeLinecap="round" strokeDasharray="14 11" strokeDashoffset={-t * 34} />
                </g>
                {fcDraw > 0.02 ? <circle cx={fcHead} cy={fcY} r={10} fill={C.peach} stroke="#fff" strokeWidth={4} /> : null}
                {fcDraw > 0.995 ? (
                  <>
                    <circle cx={xOf(NP - 1)} cy={lastY} r={16 + 18 * ((t * 0.8) % 1)} stroke={C.peach} strokeWidth={3} fill="none" opacity={0.5 * (1 - ((t * 0.8) % 1))} />
                    <circle cx={xOf(NP - 1)} cy={lastY} r={14} fill={C.peach} stroke="#fff" strokeWidth={4} />
                  </>
                ) : null}

                {/* brackets + mono labels */}
                <g opacity={clamp(past * 3)}>
                  <line x1={PAST[0].x} x2={lerp(PAST[0].x, PAST[2].x + PAST[2].w, bracket)} y1={566} y2={566} stroke={C.sub} strokeWidth={2} />
                  <line x1={PAST[0].x} x2={PAST[0].x} y1={556} y2={576} stroke={C.sub} strokeWidth={2} />
                  <line x1={PAST[2].x + PAST[2].w} x2={PAST[2].x + PAST[2].w} y1={556} y2={576} stroke={C.sub} strokeWidth={2} opacity={bracket} />
                  <text x={(PAST[0].x + PAST[2].x + PAST[2].w) / 2} y={608} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.sub} opacity={clamp(bracket * 2)}>past data · 32 points</text>
                </g>
                <g opacity={clamp(ramp(t, A.predicts + 0.2, A.predicts + 0.4) * 3)}>
                  <line x1={NEXT[0].x} x2={lerp(NEXT[0].x, NEXT[1].x + NEXT[1].w, bracket)} y1={566} y2={566} stroke={C.peachLn} strokeWidth={3} strokeDasharray="7 7" />
                  <text x={(NEXT[0].x + NEXT[1].x + NEXT[1].w) / 2} y={608} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.peachD}>next chunk</text>
                </g>
              </svg>
            </div>

            {/* card foot */}
            <div style={{ ...abs({ left: 50, right: 50, top: 708 }), display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ transform: `scale(${pop(t, A.chunk + 0.5)})`, transformOrigin: "0 50%" }}>
                <Tag text="example data" kind="grey" size={26} />
              </span>
              <span style={{ transform: `scale(${pop(t, A.small + 0.06)})`, transformOrigin: "0 50%" }}>
                <Tag text="chunk = 32 points" kind="salmon" size={26} />
              </span>
              <span style={{ marginLeft: "auto", whiteSpace: "nowrap", fontFamily: MONO, fontSize: 22, color: C.lead, opacity: ramp(t, A.predicts + 0.2, A.predicts + 0.4) }}>no fine-tuning</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
