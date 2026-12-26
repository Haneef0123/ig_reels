import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Bar, Card, RepoIcon, Star, Tag } from "../../../theme/ui";
import { A, S, ws } from "../script";

/**
 * 4 · REPO — "and the whole thing is open source on GitHub."
 *
 * No cut: the full-salmon name frame collapses and turns out to have been the repo card. A salmon-tinted square grows
 * 0.30 → 1 about (540, 780) over 0.34 s, a peach rim fades off it in the first 0.2 s, and the white card is what the
 * salmon square became. Inside, the card fills on its own words — the OGAM row on "and", the title smeared in from the
 * left on "whole", the description + star row on "open", the count running 0 → 3,451 from "source" to "GitHub" (with
 * the language bar drawing on "open" and the green MIT tag popping on "GitHub") — so nothing is on screen before it is
 * said. It stays alive on a slow 1.00 → 1.02 and a 2 px drift, then leaves by collapsing to 0.22 about the same point
 * with a +6° spin: that shrinking card IS the setup phone, which lands on S.setup in the same frame.
 */

const LEFT = 46;
const TOP = 592;
const W = 988; // border-box (see Card below), so 46 + 988 = 1034, clear of the 1040 edge
const INNER = W - 108 - 4; // 876 — content width under the 54 px card padding
/** The collapse/expansion point: the salmon frame, this card and the phone all share it. */
const ORIGIN = "540px 780px";

/**
 * The card opens on the same 0.34 s window in which Name's salmon panel shrinks to 0.30 (6.09 → 6.43), so the two
 * moves are one collapse: the square is salmon on salmon while it is small, and the card is full size on the frame
 * the panel clears (6.41). Nothing is painted before IN_A: the 0.06 s before it belongs to the Name panel alone.
 */
const IN_A = S.repo - 0.34; // 6.09
const IN_B = S.repo; // 6.43 — the card is at full size exactly as it lands
const LAND = S.repo; // 6.43 — "and": the card settles from the collapse
const OUT_A = S.setup - 0.34; // 8.23 — the card starts collapsing into the phone
const OUT_B = S.setup; // 8.57 — the phone lands on the frame this card vanishes
const OUT_NULL = S.setup + 0.05;

const STARS = 3451;
const FORKS = 346;
const VERSION = "v0.0.125 · latest commit 21 nov 2026";
const TYPE_A = A.github + 0.14; // the last mono line types itself in after the tag pops
const TYPE_B = A.github + 0.62;

export const Repo: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_NULL) return null;

  /* ---- the frame: collapse in, land, breathe, collapse out ---- */
  const enter = eOut(ramp(t, IN_A, IN_B));
  const landPop = pop(t, LAND, 0.26); // a 6 px settle, never a bounce
  const alive = ramp(t, LAND, OUT_A); // 0 → 1 across the beat
  const out = eIn(ramp(t, OUT_A, OUT_B));
  const s =
    lerp(0.3, 1, enter) * // the salmon frame opening into the card
    lerp(1, 1.02, alive) * // never settles
    lerp(1, 0.22, out); // collapsing into the phone
  const rot = lerp(-1.1, -0.6, eOut(ramp(t, IN_A, IN_B + 0.06))) + 6 * out;
  const dy = 2 * alive + 6 * (1 - landPop);
  const opacity = 1 - eIn(ramp(t, OUT_A, OUT_B - 0.02)); // fully gone 0.02 s before the phone lands

  /* ---- the card's own fill, keyed word by word ---- */
  const barIn = ramp(t, IN_A + 0.1, IN_A + 0.3);
  const ogam = pop(t, A.and, 0.3); // "and" — off-grid-ai / OGAM
  const titleIn = eOut(ramp(t, ws(23), ws(23) + 0.3)); // "whole" — Off Grid AI, smeared in
  const descIn = eOut(ramp(t, ws(26), ws(26) + 0.3)); // "open" — the two-line description
  const starsIn = eOut(ramp(t, ws(26) + 0.06, ws(26) + 0.4)); // the row under the divider
  const count = Math.round(STARS * eOut(ramp(t, ws(27), ws(29)))); // "source" → "GitHub"
  const barP = eOut(ramp(t, A.open, A.open + 0.4)); // the language bar draws
  const langIn = eOut(ramp(t, A.open + 0.2, A.open + 0.44));
  const greyIn = eOut(ramp(t, ws(28), ws(28) + 0.24)); // "on" — the two grey tags
  const mit = pop(t, A.github, 0.32); // "GitHub" — MIT · free slaps on
  const ring = ramp(t, A.github + 0.02, A.github + 0.42); // its green flash ring
  const typed = Math.round(VERSION.length * ramp(t, TYPE_A, TYPE_B));

  return (
    <div style={{ ...abs({ inset: 0 }), transformOrigin: ORIGIN, transform: `translateY(${dy}px) scale(${s}) rotate(${6 * out}deg)`, opacity }}>
      <div style={{ ...abs({ left: LEFT, top: TOP, width: W }), transform: `rotate(${rot}deg)`, transformOrigin: "50% 0" }}>
        {/* the salmon square the name frame became — gone before the first row lands */}
        <div style={{ ...abs({ inset: 0 }), background: C.peach, borderRadius: 30, opacity: 0.92 * (1 - eOut(ramp(t, IN_A, IN_A + 0.26))) }} />

        <Card w={W} style={{ boxSizing: "border-box" }}>
          <div style={{ opacity: barIn }}>
            <Bar
              title={
                <>
                  <RepoIcon size={34} />
                  github.com
                </>
              }
            />
          </div>

          <div style={{ padding: "44px 54px 48px" }}>
            {/* the repo path */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 29, color: C.sub, opacity: clamp(ogam * 3), transform: `translateY(${(1 - ogam) * 14}px)` }}>
              <span>off-grid-ai /</span>
              <b style={{ color: C.ink, fontWeight: 700 }}>OGAM</b>
            </div>

            {/* the title smears in from the left */}
            <div
              style={{
                fontFamily: DISPLAY,
                fontSize: 94,
                fontWeight: 800,
                letterSpacing: "-0.045em",
                lineHeight: 1,
                marginTop: 20,
                color: C.ink,
                opacity: clamp(titleIn * 2.2),
                transform: `translateX(${(1 - titleIn) * 120}px)`,
              }}
            >
              Off Grid AI
            </div>

            {/* what it does */}
            <div style={{ fontFamily: DISPLAY, fontSize: 32, lineHeight: 1.32, color: C.sub, marginTop: 12, opacity: clamp(descIn * 2.2), transform: `translateY(${(1 - descIn) * 12}px)` }}>
              The Swiss Army Knife of Offline AI — chat, images,
              <br />
              speech, on your CPU, GPU or NPU.
            </div>

            <div style={{ height: 2, background: C.soft, margin: "32px 0", transform: `scaleX(${descIn})`, transformOrigin: "0 50%" }} />

            {/* stars: the number runs while "source … GitHub" is said */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 18, opacity: clamp(starsIn * 2.2), transform: `translateY(${(1 - starsIn) * 18}px)` }}>
              <Star size={74} />
              <span style={{ fontFamily: DISPLAY, fontSize: 158, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.85, color: C.ink }}>{count.toLocaleString("en-US")}</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 34, fontWeight: 600, color: C.sub }}>stars</span>
              <span style={{ marginLeft: "auto", fontFamily: DISPLAY, fontSize: 56, fontWeight: 800, color: C.ink }}>
                {FORKS} <span style={{ fontSize: 29, fontWeight: 600, color: C.sub }}>forks</span>
              </span>
            </div>

            {/* the language bar draws left → right on "open" */}
            <div style={{ height: 16, borderRadius: 8, overflow: "hidden", background: C.soft, marginTop: 22 }}>
              <div style={{ width: INNER * barP, height: 16, overflow: "hidden" }}>
                <div style={{ width: INNER, height: 16, display: "flex" }}>
                  <div style={{ width: "78%", background: C.peach }} />
                  <div style={{ width: "14%", background: C.peachLn }} />
                  <div style={{ width: "8%", background: C.peachD }} />
                </div>
              </div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 21, color: C.lead, marginTop: 9, opacity: clamp(langIn * 2.2) }}>TypeScript 95.9% · other 4.1% · 12 contributors</div>

            {/* tags: the greys ride in on "on", MIT · free slaps on "GitHub" with a green ring */}
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <div style={{ position: "relative", opacity: clamp(mit * 3), transform: `scale(${mit})`, transformOrigin: "0 50%" }}>
                <Tag text="MIT · free" kind="green" size={26} />
                <div
                  style={{
                    ...abs({ inset: -6 }),
                    border: `3px solid ${C.green}`,
                    borderRadius: 36,
                    opacity: (1 - ring) * 0.85,
                    transform: `scale(${lerp(0.94, 1.35, eOut(ring))})`,
                  }}
                />
              </div>
              <div style={{ opacity: clamp(greyIn * 2.2), transform: `translateY(${(1 - greyIn) * 8}px)` }}>
                <Tag text="open source" kind="grey" size={26} />
              </div>
              <div style={{ opacity: clamp(greyIn * 2.2), transform: `translateY(${(1 - greyIn) * 8}px)` }}>
                <Tag text="iPhone · Mac" kind="grey" size={26} />
              </div>
            </div>

            {/* the version line types itself in */}
            <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.04em", color: C.lead, marginTop: 16, opacity: clamp(ramp(t, TYPE_A, TYPE_A + 0.1) * 2) }}>
              {VERSION.slice(0, typed)}
              {typed < VERSION.length ? (
                <span style={{ display: "inline-block", width: 9, height: 20, marginLeft: 3, verticalAlign: -3, background: C.peachLn, opacity: Math.sin(t * 16) > 0 ? 1 : 0.15 }} />
              ) : null}
            </div>
          </div>
        </Card>

        {/* the rim the square is wearing as it opens */}
        <div style={{ ...abs({ inset: 0 }), border: `3px solid ${C.peach}`, borderRadius: 30, opacity: 1 - ramp(t, IN_A, IN_A + 0.2) }} />
      </div>
    </div>
  );
};
