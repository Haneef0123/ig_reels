import React from "react";
import { C, DISPLAY, MONO, SHADOW, abs, clamp, eInOut, eOut, lerp, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, S } from "../script";
import { Lighthouse } from "./Phone";

/**
 * 8 · IMAGES — "It even generates AI images right on your phone."
 *
 * The Image Studio card (the approved S.s8, ported 1:1) starts rising while the salmon wipe is still sweeping, so the
 * first paper frame already has something arriving on it. The prompt types on "It", the render reveals left → right
 * from "generates" to "right" with a scan line running down it, and the sampler chip lands with the finished image.
 * Out: a slow push — the CTA's salmon diagonal wipe covers the card, so it needs no fade of its own.
 */

const WIN0 = S.images - 0.45; // 18.55 · the layer opens under the wipe out of the dark beat
const IN0 = S.images - 0.34; // 18.66 · it must already be moving while the wipe sweeps
const IN_LEN = 0.42; // the rise, eOut
const OUT_W = S.cta - 0.52; // 21.25 · the CTA's salmon diagonal wipe starts
const OUT1 = S.cta - 0.12; // 21.65 · and ends: from here the card is covered, so it may be dropped
const GONE = S.cta - 0.13; // 21.64 · stop painting just before the slab lifts

/* Geometry, ported 1:1 from the approved frame S.s8. */
const LEFT = 50;
const TOP = 598;
const W = 980;
const IMG_H = 552;

const PROMPT = "a lighthouse at dusk, film photo";
const PROMPT_LEN = 0.34; // 19.10 → 19.44, so the field is full before the render starts

/** The caret's blink — a pure function of t (~2.4 Hz, 50 % duty). */
const blink = (t: number) => 0.12 + 0.88 * (Math.sin(t * Math.PI * 4.8) > 0 ? 1 : 0);

export const Images: React.FC<{ t: number }> = ({ t }) => {
  if (t < WIN0 || t > GONE) return null;

  const enter = eOut(ramp(t, IN0, IN0 + IN_LEN)); // the rise from y + 500
  const cover = eOut(ramp(t, IN0, IN0 + 0.08)); // 2–3 frames: it paints above the wipe, so this only softens the cut
  const alive = lerp(1, 1.03, ramp(t, IN0, OUT_W)); // never settles
  const push = eInOut(ramp(t, OUT_W, OUT1)); // under the wipe
  const s = alive * lerp(1, 1.06, push);

  const typed = Math.floor(clamp((t - (A.it - 0.14)) / PROMPT_LEN, 0, 1) * PROMPT.length);
  const caretK = t < A.it - 0.14 + PROMPT_LEN ? 1 : blink(t);

  // the render: 0 → 1 between "generates" and "right"
  const p = eOut(ramp(t, A.generates, A.right - 0.12));
  const chipK = clamp(ramp(t, A.right - 0.02, A.right + 0.16) * 2);
  const tagsK = clamp(eOut(ramp(t, A.generates, A.generates + 0.3)) * 2.5);

  return (
    <div style={{ ...abs({ inset: 0 }), transformOrigin: "540px 1000px", transform: `scale(${s})`, opacity: cover }}>
      <div style={{ ...abs({ left: LEFT, top: TOP }), width: W, transform: `translateY(${(1 - enter) * 500}px)` }}>
        <div style={{ transform: "rotate(-1deg)", transformOrigin: "50% 0" }}>
          <div style={{ background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, boxShadow: SHADOW, overflow: "hidden" }}>
            {/* ——— header ——— */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "28px 38px 0" }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 38, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, color: C.ink }}>Image Studio</div>
              <div style={{ marginLeft: "auto" }}>
                <Tag text="✓ on device" kind="green" size={24} />
              </div>
            </div>

            {/* ——— the prompt, typed on "It" ——— */}
            <div style={{ display: "flex", alignItems: "center", margin: "20px 38px 0", padding: "15px 22px", border: `2px solid ${C.cardLine}`, borderRadius: 18, background: C.soft }}>
              <span style={{ fontFamily: DISPLAY, fontSize: 27, color: C.ink, whiteSpace: "nowrap" }}>{PROMPT.slice(0, typed)}</span>
              <span style={{ display: "inline-block", width: 3, height: 30, marginLeft: 3, verticalAlign: -6, background: C.peachLn, opacity: caretK }} />
            </div>

            {/* ——— the render window ——— */}
            <div style={{ position: "relative", margin: "18px 38px 0", height: IMG_H, borderRadius: 22, overflow: "hidden", border: `2px solid ${C.cardLine}` }}>
              {/* the empty canvas the render lands on (the image covers it completely at p = 1) */}
              <div style={{ ...abs({ inset: 0 }), background: "linear-gradient(155deg,#EAD3C4,#F4DCCB 55%,#F8E7DA)" }}>
                {/* the render is happening: a mono status + a track that fills with p, gone once the image covers it */}
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, opacity: clamp(1 - p * 3) }}>
                  <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.18em", color: C.peachD }}>RENDERING</div>
                  <div style={{ width: 300, height: 8, borderRadius: 4, background: "rgba(151,83,60,.18)", overflow: "hidden" }}>
                    <div style={{ width: `${Math.round(p * 100)}%`, height: "100%", background: C.peachD }} />
                  </div>
                </div>
              </div>
              {/*
               * Lighthouse draws itself with its own left → right clip that always leads p (0.35 + 0.65p ≥ p), so this
               * wrapper's inset clip is the visible edge: 0 → 1 is a clean, empty-to-full reveal.
               */}
              <div
                style={{
                  ...abs({ inset: 0 }),
                  WebkitMaskImage: `linear-gradient(90deg,#000 0%,#000 ${Math.max(0, p * 100 - 3.5)}%,rgba(0,0,0,.35) ${p * 100}%,transparent ${Math.min(100, p * 100 + 1.5)}%)`,
                  maskImage: `linear-gradient(90deg,#000 0%,#000 ${Math.max(0, p * 100 - 3.5)}%,rgba(0,0,0,.35) ${p * 100}%,transparent ${Math.min(100, p * 100 + 1.5)}%)`,
                }}
              >
                <Lighthouse p={p} />
              </div>
              {/* the render head: a salmon edge travelling with the image */}
              <div style={{ ...abs({ left: `${Math.min(99, p * 100)}%`, top: 0, bottom: 0 }), width: 4, marginLeft: -2, background: C.peach, opacity: p > 0.02 && p < 0.99 ? 0.9 : 0 }} />

              {/* the scan line that walks down the render and is gone when it lands */}
              <div style={{ ...abs({ left: 0, right: 0, top: lerp(0, IMG_H, p) }), height: 3, background: C.peach, opacity: 0.75 * clamp(Math.min(p, 1 - p) * 6) }} />

              {/* the sampler chip, with the finished image */}
              <div
                style={{
                  ...abs({ left: 16, bottom: 14 }),
                  fontFamily: MONO,
                  fontSize: 19,
                  letterSpacing: "0.1em",
                  color: C.cream,
                  background: "rgba(31,27,25,.55)", // C.darkD at 55 %: a scrim, not a second hue
                  padding: "7px 14px",
                  borderRadius: 10,
                  opacity: chipK,
                }}
              >
                REALVISXL · 24 STEPS · 18.4 S
              </div>
            </div>

            {/* ——— what made it ——— */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 38px 28px", opacity: tagsK }}>
              <Tag text="stable diffusion" kind="grey" size={24} />
              <Tag text="seed 42" kind="grey" size={24} />
              <Tag text="no network calls" kind="green" size={24} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
