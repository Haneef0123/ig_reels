import React from "react";
import { C, DISPLAY, MONO, SHADOW, abs, clamp, eIn, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, S } from "../script";
import { ArrowDl } from "./Phone";

/**
 * 6 · MODELS — "Then download any model you want. Open source, unrestricted, whatever you like."
 *
 * The card is the continuation of the phone's fly-up: it rises 420 px into its slot (turn 3° settling to the approved
 * 0.9°) as an exact port of the stylesheet's S.s6. The query types into the search field on "download", the results
 * land one per word, and on "unrestricted" the abliterated row snaps up a slot and lights up — the stylesheet's
 * settled order. "whatever" gives the list a 14 px pan and one sweep down it. It leaves by swelling ×3.2 about
 * (540, 900) while its opacity drops: the push into the phone that becomes the dark beat. Nothing of this card paints
 * from 16.60, before the phone lands.
 */

/**
 * script.tsx keys this beat to the "Then download" word (13.06), not the earlier "then it sets the whole thing up" —
 * the boundary is 12.82, as approved in the style frames. Everything below hangs off that boundary and the words.
 */
const L0 = S.models; // 12.82 · the beat's boundary
const IN0 = L0 + 0.04; // 12.86 · it starts rising as the phone clears
const IN_LEN = 0.34; // rise, eOut
const OUT = S.offline; // 16.62 · the push into the phone ends here
const PUSH0 = OUT - 0.36; // 16.26 · the swell starts (the fade lands at 16.48)
const FADE0 = OUT - 0.34; // 16.46
const GONE = OUT - 0.24; // 16.56 · fully gone, before the dark screen covers

/* Geometry, ported 1:1 from the approved frame S.s6 (1080 × 1920 stage px). */
const LEFT = 44;
const TOP = 600;
const W = 992;
const ROW_H = 129; // every row is the same height, so the reorder is one exact slot
const ROW_GAP = 11;
const ROW_STEP = ROW_H + ROW_GAP; // 140

const SEARCH = "uncensored";

type Row = {
  name: string;
  sub: string;
  meta: string;
  /** The slot the row sits in BEFORE "unrestricted" — the card settles in ROWS order. */
  slot: number;
};

/**
 * The four results in the card's settled order (row 0 = the uncensored one, on top after the swap). Before the swap
 * the abliterated row sits one slot down, so "unrestricted" is a single, readable swap.
 */
const ROWS: Row[] = [
  { name: "Qwen3 4B", sub: "instruct", meta: "2.5 GB · Q4_K_M", slot: 0 },
  { name: "Llama 3.2 3B", sub: "abliterated", meta: "2.0 GB · Q4_K_M", slot: 1 },
  { name: "Gemma 3 4B", sub: "instruct", meta: "2.5 GB · Q4_K_M", slot: 2 },
  { name: "Llama 3.2 3B", sub: "instruct", meta: "2.0 GB · Q4_K_M", slot: 3 },
];

/** When each SLOT lands, by word. The fourth rides the tail of "model". */
const LAND = [A.download, A.any, A.model, A.model + 0.14];

/** The caret's blink — a pure function of t (~2.4 Hz, 50 % duty). */
const blink = (t: number) => 0.12 + 0.88 * (Math.sin(t * Math.PI * 4.8) > 0 ? 1 : 0);

export const Models: React.FC<{ t: number }> = ({ t }) => {
  if (t < L0 - 0.4 || t > GONE) return null;

  const enter = eOut(ramp(t, IN0, IN0 + IN_LEN)); // the rise
  const cardIn = clamp(ramp(t, IN0, IN0 + 0.08) * 2); // 2–3 frames, so its top edge can't pop mid-frame
  const alive = lerp(1, 1.02, ramp(t, IN0, OUT)); // the layer never settles
  const push = eIn(ramp(t, PUSH0, OUT)); // into the phone: 1 → 3.2
  const fade = ramp(t, FADE0, GONE); // and out before the dark beat lands

  const swap = eOut(ramp(t, A.unrestricted - 0.02, A.unrestricted + 0.28)); // the reorder
  const hot = clamp(eOut(ramp(t, A.unrestricted - 0.02, A.unrestricted + 0.14))); // the highlight, with the impact
  const tagK = pop(t, A.unrestricted + 0.14, 0.26); // "uncensored" tag
  const pan = 14 * eOut(ramp(t, A.whatever, A.whatever + 0.26)); // "whatever": a small pan, kept
  const swLive = t >= A.whatever ? 1 : 0; // before "whatever" there is no sweep at all
  const swRow = ramp(t, A.whatever + 0.02, A.whatever + 0.5) * (ROWS.length - 1);
  const footK = eOut(ramp(t, A.model + 0.24, A.model + 0.52));

  const chars = Math.floor(clamp((t - A.download) / 0.045, 0, SEARCH.length)); // typed on "download"
  const caretK = t < A.download + 0.5 ? 1 : blink(t);

  return (
    <div style={{ ...abs({ inset: 0 }), transformOrigin: "540px 900px", transform: `scale(${alive * lerp(1, 3.2, push)})`, opacity: cardIn * (1 - fade) }}>
      {/* the card rides up from y + 420; the rotation settles inside it */}
      <div style={{ ...abs({ left: LEFT, top: TOP }), width: W, transform: `translateY(${(1 - enter) * 250}px)` }}>
        <div style={{ transform: `rotate(${lerp(3, 0.9, enter)}deg)`, transformOrigin: "50% 0" }}>
          <div style={{ background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, boxShadow: SHADOW, overflow: "hidden" }}>
            {/* ——— header: back, title, Text / Image ——— */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "30px 40px 0" }}>
              <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
              <div style={{ fontFamily: DISPLAY, fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, color: C.ink }}>Models</div>
              <div style={{ marginLeft: "auto", display: "flex", background: C.soft, borderRadius: 22, padding: 5 }}>
                <span style={{ padding: "7px 20px", borderRadius: 18, background: C.ink, color: C.card, fontFamily: DISPLAY, fontSize: 21, fontWeight: 700, lineHeight: 1.2 }}>Text</span>
                <span style={{ padding: "7px 20px", borderRadius: 18, color: C.lead, fontFamily: DISPLAY, fontSize: 21, fontWeight: 700, lineHeight: 1.2 }}>Image</span>
              </div>
            </div>

            {/* ——— the query, typed letter by letter on "download" ——— */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "20px 40px 0", padding: "15px 22px", border: `2px solid ${C.peachLn}`, borderRadius: 20, background: C.soft }}>
              <svg width={25} height={25} viewBox="0 0 24 24" fill="none" stroke={C.peachInk} strokeWidth={2.6} strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M16 16l5 5" />
              </svg>
              <span style={{ fontFamily: MONO, fontSize: 26, color: C.ink, whiteSpace: "nowrap" }}>
                {SEARCH.slice(0, chars)}
                <span style={{ display: "inline-block", width: 4, height: 30, marginLeft: 2, verticalAlign: -6, background: C.peachLn, opacity: caretK }} />
              </span>
              <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 19, color: C.lead, whiteSpace: "nowrap" }}>hugging face</span>
            </div>

            {/* ——— result count ——— */}
            <div style={{ margin: "20px 40px 0", fontFamily: MONO, fontSize: 19, letterSpacing: "0.14em", color: C.lead }}>4 RESULTS · FIT YOUR 12 GB</div>

            {/* ——— the four results; one lands per word ——— */}
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: ROW_GAP, padding: "12px 40px 34px", transform: `translateY(${pan}px)` }}>
              {ROWS.map((r, i) => {
                const land = eOut(ramp(t, LAND[r.slot], LAND[r.slot] + 0.3));
                const isHot = i === 1 && hot > 0.35; // snaps with the impact, never a slow colour crossfade
                // the reorder: the uncensored row climbs one slot, the row above it drops one slot
                const shift = i === 1 ? -ROW_STEP * swap : i === 0 ? ROW_STEP * swap : 0;
                const lifted = i === 1 ? Math.sin(Math.PI * swap) : 0; // it rides above while they cross
                return (
                  <div
                    key={`${r.name}-${i}`}
                    style={{
                      position: "relative",
                      boxSizing: "border-box",
                      flex: "none",
                      height: ROW_H,
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      padding: "0 22px",
                      borderRadius: 20,
                      border: `2px solid ${isHot ? C.peachLn : C.cardLine}`,
                      background: isHot ? C.peachLt : C.card,
                      boxShadow: lifted > 0.02 ? "0 24px 44px -20px rgba(151,83,60,.5)" : "none",
                      zIndex: i === 1 ? 2 : 1,
                      opacity: clamp(land * 2.4),
                      transform: `translateY(${shift}px) scale(${1 + 0.012 * lifted})`,
                    }}
                  >
                    {/* "whatever": the sweep, painted under this row's own content */}
                    <div style={{ ...abs({ inset: 0 }), borderRadius: 18, background: C.peachLt, opacity: 0.5 * swLive * clamp(1 - Math.abs(swRow - i)) }} />

                    <div style={{ position: "relative" }}>
                      <div style={{ display: "flex", alignItems: "baseline", whiteSpace: "nowrap" }}>
                        <span style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.1, color: C.ink }}>{r.name}</span>
                        <span style={{ fontFamily: DISPLAY, fontSize: 24, fontWeight: 600, color: C.sub, marginLeft: 9 }}>{r.sub}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
                        <span style={{ fontFamily: MONO, fontSize: 19, color: C.lead, whiteSpace: "nowrap" }}>{r.meta}</span>
                        {i === 1 ? (
                          <span style={{ display: "inline-block", transform: `scale(${tagK})`, transformOrigin: "0 50%", opacity: clamp(tagK * 3) }}>
                            <Tag text="uncensored" kind="salmon" size={24} />
                          </span>
                        ) : null}
                        <Tag text="fits your phone" kind="green" size={24} />
                      </div>
                    </div>
                    <div style={{ position: "relative", marginLeft: "auto", flex: "none", width: 52, height: 52, borderRadius: 26, border: `3px solid ${isHot ? C.peachLn : C.cardLine}`, display: "grid", placeItems: "center" }}>
                      <ArrowDl size={26} color={isHot ? C.greenT : C.lead} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ——— where the results come from ——— */}
            <div style={{ opacity: footK, display: "flex", alignItems: "center", gap: 14, margin: "0 40px 30px", paddingTop: 20, borderTop: `2px solid ${C.soft}` }}>
              <Tag text="gguf" kind="grey" size={24} />
              <Tag text="q4_k_m" kind="grey" size={24} />
              <Tag text="search · hugging face" kind="grey" size={24} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
