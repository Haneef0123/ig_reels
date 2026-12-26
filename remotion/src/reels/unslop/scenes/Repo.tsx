import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Bar, Card, RepoIcon, Star, Tag } from "../../../theme/ui";
import { A, S, ws } from "../script";

/**
 * 6 · THE REPO — "Twenty thousand stars on GitHub."
 *
 * No cut: the terminal flies up and this card rises from below (y 1950 → 620, eOut, 0.44 s), settling from 5° to the
 * house −1.2°. The card is empty chrome while it rises — the path lands on "Twenty", the title on "thousand", the
 * description on "stars", and then the number runs 0 → 20,373 from "stars" to "GitHub." while the sparkline draws.
 * The CC BY 4.0 tag and the greys pop on "GitHub.", and the mono line under it is the real reading.
 * It leaves by collapsing to 0.30 about (540, 860) with a +5° spin — the audit sheet opens out of that point.
 */

const LEFT = 40;
const TOP = 620;
const W = 1000;
const INNER = W - 4 - 108; // 888 — under the card's 2 px border and 54 px padding

const IN_A = S.repo - 0.34; // 11.5 — rises from below
const IN_B = IN_A + 0.44; // 11.94 — settled
const OUT_A = 13.1; // collapses into the audit sheet
const OUT_B = 13.44; // scale 0.30
const OUT_NULL = S.audit + 0.06; // 13.48

const STARS = 20373;
const FORKS = "1,246";

/** Star history, INNER × 72: a real rising curve, drawn left → right on "GitHub." */
const SPARK: [number, number][] = [
  [0, 56],
  [82, 52],
  [164, 54],
  [246, 45],
  [328, 47],
  [410, 38],
  [492, 40],
  [574, 29],
  [656, 32],
  [738, 21],
  [820, 17],
  [888, 8],
];
const SPARK_D = SPARK.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
const SPARK_H = 72;

export const Repo: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_NULL) return null;

  const rise = eOut(ramp(t, IN_A, IN_B));
  const alive = ramp(t, IN_B, OUT_A); // 1.00 → 1.015, 2 px drift: never settles
  const outP = ramp(t, OUT_A, OUT_B);
  const collapse = eIn(outP);
  const s = lerp(1, 1.015, alive) * lerp(1, 0.3, collapse);
  const top = lerp(1230, TOP, rise) + 2 * alive; // a short rise: a 1,330 px slide smeared into a white slug under motion blur
  const rot = lerp(5, -1.2, eOut(ramp(t, IN_A, IN_B + 0.1))) + 6.2 * collapse; // settles, then spins to +5° as it goes

  /* ---- the card's fill, word by word ---- */
  const barIn = clamp(ramp(t, IN_A, IN_A + 0.16) * 1.4);
  const pathIn = eOut(ramp(t, A.twenty - 0.02, A.twenty + 0.16));
  const titleIn = eOut(ramp(t, A.twenty, A.twenty + 0.3)); // "Twenty"
  const descIn = eOut(ramp(t, ws(41), ws(41) + 0.3)); // "thousand"
  const rowIn = eOut(ramp(t, A.twenty + 0.1, A.twenty + 0.34)); // the row is there from the landing; the count still starts on "stars"
  // four hard steps instead of a per-frame count: the motion-blur samples were smearing every digit together
  const stepP = ramp(t, A.stars, A.github);
  const count = [0, 12480, 19040, STARS][Math.min(3, Math.floor(stepP * 4))];
  const spark = eOut(ramp(t, A.stars + 0.06, A.github + 0.1)); // the sparkline draws
  const free = pop(t, A.github, 0.32); // "GitHub." — CC BY 4.0 · free
  const ring = ramp(t, A.github + 0.02, A.github + 0.42);
  const greys = pop(t, A.github + 0.12, 0.3);
  const note = eOut(ramp(t, A.github + 0.16, A.github + 0.36));

  return (
    <div style={{ ...fill, transformOrigin: "540px 860px", transform: `scale(${s})`, opacity: clamp(ramp(t, IN_A, IN_A + 0.16) * 1.5) * (1 - ramp(t, OUT_A + 0.02, OUT_A + 0.18)) }}>
      <div style={{ ...abs({ left: LEFT, top, width: W }), transform: `rotate(${rot}deg)`, transformOrigin: "50% 0" }}>
        <Card w={W} style={{ boxSizing: "border-box" }}>
          <div style={{ opacity: barIn }}>
            <Bar
              title={
                <>
                  <RepoIcon size={32} />
                  github
                </>
              }
            />
          </div>

          <div style={{ padding: "44px 54px 40px" }}>
            {/* the repo path */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 29, lineHeight: 1.2, color: C.sub, opacity: clamp(pathIn * 2), transform: `translateY(${(1 - pathIn) * 12}px)` }}>
              <span>heydamir /</span>
              <b style={{ color: C.ink, fontWeight: 700 }}>unslop</b>
            </div>

            {/* the title */}
            <div style={{ fontFamily: DISPLAY, fontSize: 92, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.045em", color: C.ink, marginTop: 18, opacity: clamp(titleIn * 2.2), transform: `translateX(${(1 - titleIn) * 90}px)` }}>
              unslop
            </div>

            {/* what it does */}
            <div style={{ fontFamily: DISPLAY, fontSize: 32, lineHeight: 1.32, color: C.sub, marginTop: 12, opacity: clamp(descIn * 2.2), transform: `translateY(${(1 - descIn) * 12}px)` }}>
              A Claude skill that turns vibecoded, AI-looking UI
              <br />
              into a designed interface.
            </div>

            <div style={{ height: 2, background: C.soft, margin: "30px 0", transform: `scaleX(${rowIn})`, transformOrigin: "0 50%" }} />

            {/* the count runs while "stars … on … GitHub." is said */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: clamp(rowIn * 2.2), transform: `translateY(${(1 - rowIn) * 16}px)` }}>
              <Star size={74} />
              <span style={{ fontFamily: DISPLAY, fontSize: 126, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.85, color: C.ink }}>{count.toLocaleString("en-US")}</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 32, fontWeight: 600, color: C.sub }}>stars</span>
              <span style={{ marginLeft: "auto", fontFamily: DISPLAY, fontSize: 48, fontWeight: 800, letterSpacing: "-0.03em", color: C.ink }}>
                {FORKS} <span style={{ fontSize: 26, fontWeight: 600, color: C.sub }}>forks</span>
              </span>
            </div>

            {/* star history, drawn left → right */}
            <svg viewBox={`0 0 ${INNER} ${SPARK_H}`} width="100%" height={SPARK_H} style={{ display: "block", marginTop: 20 }} preserveAspectRatio="none">
              <path d={`${SPARK_D} L${INNER} ${SPARK_H} L0 ${SPARK_H} Z`} fill={C.peachLt} opacity={0.9 * spark} />
              <path d={SPARK_D} fill="none" stroke={C.peachLn} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - spark} />
            </svg>

            {/* tags: the free licence slaps on "GitHub.", the greys follow */}
            <div style={{ display: "flex", gap: 8, marginTop: 22 }}>
              <div style={{ position: "relative", transform: `scale(${free})`, transformOrigin: "0 50%", opacity: clamp(free * 3) }}>
                <Tag text="CC BY 4.0 · free" kind="green" size={26} />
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
              <div style={{ opacity: clamp(greys * 2.2), transform: `translateY(${(1 - greys) * 8}px)` }}>
                <Tag text="Claude Code" kind="grey" size={26} />
              </div>
              <div style={{ opacity: clamp(greys * 2.2), transform: `translateY(${(1 - greys) * 8}px)` }}>
                <Tag text="Codex" kind="grey" size={26} />
              </div>
              <div style={{ opacity: clamp(greys * 2.2), transform: `translateY(${(1 - greys) * 8}px)` }}>
                <Tag text="live URL" kind="grey" size={26} />
              </div>
            </div>

            {/* the reading behind that number */}
            <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.03em", color: C.lead, marginTop: 18, opacity: clamp(note * 2) }}>stars from the GitHub API · 2026-11-23</div>
          </div>
        </Card>
      </div>
    </div>
  );
};
