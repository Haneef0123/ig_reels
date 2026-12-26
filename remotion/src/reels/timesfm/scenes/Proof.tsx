import React from "react";
import { DarkBg } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Bar, Card, Tag } from "../../../theme/ui";
import { A } from "../script";

/**
 * Beats 7 and 8 — the proof (dark) and what it knows (paper).
 *
 * PAINT ORDER: `<Season />` FIRST, then `<Proof />`. Proof is the full-bleed dark slab that slams over the chart beat
 * and later flies up off the top; Season rises from below *underneath* it, so Proof's exit reveals it (fly-up handoff).
 *
 * 7 · PROOF (dark / loudest frame): the whole dark layer is up at proof − 0.4 and slides 180 px up into place while it
 *     resolves to opaque, so the chart is pushed out rather than faded. `100B` slams on "billions" with a warm bloom,
 *     the salmon square full stop pops 0.24 s later, then the three corpus sources stack in. The `TimesFM v1` qualifier
 *     is permanent: 100B time points is v1 (facts.md #5), never 3.0.
 * 8 · SEASON: a white `daily sales · forecast` card rises from below into the dark beat's exit. The series draws on,
 *     then the three things the model already understands pop exactly on their words — trend arrow, a week of shaded
 *     strips, a dot on the highest peak. Out: the card shrinks into the 2×2 grid's first tile (270, 805) and fades.
 */

/* ================================================================ 7 · the proof, full dark (proof → understands) */

const SOURCES = ["Google Trends", "Wikipedia", "+ synthetic"];
const EYEBROW = "REAL-WORLD DATA POINTS";

const PROOF_IN = A.proof - 0.4; // 19.10 · the dark layer opens and starts riding up over the chart
const PROOF_SOLID = A.proof + 0.02; // 19.52 · fully opaque right on "Google trained it on"
const PROOF_UP0 = A.understands - 0.4; // 22.05 · proof flies up, paper (Season) is revealed under it
const PROOF_UP1 = A.understands - 0.02; // 22.43
const PROOF_GONE = A.understands + 0.12; // 22.57

/** A source pill: dark glass, cream mono text (the example's dark pills, as a corpus list). */
const SourcePill: React.FC<{ text: string; k: number }> = ({ text, k }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      background: "rgba(255,255,255,.07)",
      border: "2px solid rgba(255,255,255,.12)",
      borderRadius: 40,
      padding: "14px 28px",
      fontFamily: MONO,
      fontSize: 26,
      letterSpacing: "0.02em",
      color: "#E9E2DC",
      whiteSpace: "nowrap",
      transform: `scale(${k})`,
      opacity: clamp(k * 3),
    }}
  >
    {text}
  </span>
);

export const Proof: React.FC<{ t: number }> = ({ t }) => {
  if (t < PROOF_IN || t > PROOF_GONE) return null;

  const solid = ramp(t, PROOF_IN, PROOF_SOLID); // dissolve to dark: the kit's darkW turns the headline over in the same window
  const slide = eOut(ramp(t, PROOF_IN, PROOF_IN + 0.5));
  const up = eIn(ramp(t, PROOF_UP0, PROOF_UP1));

  const slam = ramp(t, A.billions - 0.04, A.billions + 0.18); // 20.66 → 20.88
  const bloom = eOut(slam);
  const dot = pop(t, A.billions + 0.24, 0.26); // 20.94 · the square full stop
  const pills = SOURCES.map((s, i) => pop(t, A.billions + 0.1 + i * 0.08, 0.28)); // 20.80 / 20.88 / 20.96

  return (
    <div style={{ ...fill, opacity: solid, transform: `translateY(${(1 - slide) * 180 - 1500 * up}px)` }}>
      <DarkBg t={t} />

      {/* the warm bloom under the figure: it arrives with the slam, so the frame flashes salmon once */}
      <div
        style={{
          ...abs({ left: -120, top: 470, width: 1320, height: 900 }),
          background: "radial-gradient(closest-side,rgba(244,168,132,.20),rgba(244,168,132,0))",
          transform: `scale(${lerp(0.55, 1, bloom)})`,
          opacity: clamp(slam * 1.5),
        }}
      />

      <div style={{ ...abs({ left: 0, right: 0, top: 726 }), textAlign: "center", fontFamily: MONO, fontSize: 30, letterSpacing: "0.34em", color: "#9A948B" }}>{EYEBROW}</div>

      {/* the figure — the loudest thing in the reel */}
      <div
        style={{
          ...abs({ left: 0, right: 0, top: 766 }),
          textAlign: "center",
          fontFamily: DISPLAY,
          fontWeight: 800,
          fontSize: 326,
          lineHeight: 1,
          letterSpacing: "-0.06em",
          color: C.cream,
          transform: `scale(${lerp(1.9, 1, eOut(slam))})`,
          opacity: clamp(slam * 3),
        }}
      >
        100B
        <span style={{ display: "inline-block", width: 54, height: 54, background: C.peach, borderRadius: 7, marginLeft: 16, transform: `scale(${dot})` }} />
      </div>

      <div style={{ ...abs({ left: 0, right: 0, top: 1132 }), textAlign: "center", fontFamily: MONO, fontSize: 26, letterSpacing: "0.06em", color: "#9A948B" }}>TimesFM v1 · Google Research</div>

      <div style={{ ...abs({ left: 0, right: 0, top: 1212 }), display: "flex", justifyContent: "center", gap: 16 }}>
        {SOURCES.map((s, i) => (
          <SourcePill key={s} text={s} k={pills[i]} />
        ))}
      </div>
    </div>
  );
};

/* ================================================================ 8 · what it knows, white chart card (understands → use) */

const SEASON_IN = A.understands - 0.48; // rises from below while Proof flies up
const SEASON_IN_LEN = 0.56;
const SEASON_OUT0 = A.use - 0.36; // 25.34 · shrinks into the 2×2 grid's first tile
const SEASON_OUT1 = A.use - 0.02; // 25.68
const SEASON_GONE = A.use + 0.1; // 25.80

/* The card: 960 × 900 at (60, 640); its centre is (540, 1090), the next scene's first tile centre is (270, 805). */
const CARD_TOP = 640;
const CARD_H = 900;
const TO_TILE = { dx: -230, dy: -285 }; // centre delta
const SHRINK = 0.44;

/* Plot geometry inside the card, in the chart SVG's own coordinates. */
const N = 84; // 12 weeks of days
const HIST = 71; // last actual day; 72…83 are the dashed forecast
const PX0 = 100;
const PX1 = 900;
const PY0 = 64;
const PY1 = 574;
const VMIN = 20;
const VMAX = 120;

/** One plausible daily series: a rising trend + a 7-day cycle + a deterministic wobble + one seasonal spike. */
const SERIES = Array.from({ length: N }, (_, i) => 44 + 0.52 * i + 7.5 * Math.sin((i / 7) * Math.PI * 2 - Math.PI / 2) + 1.7 * Math.sin(i * 2.31) + 1.2 * Math.sin(i * 1.07 + 0.9) + 33 * Math.exp(-((i - 58) ** 2) / 6.5));
const PEAK = SERIES.indexOf(Math.max(...SERIES)); // 58 · the highest day

const px = (i: number) => PX0 + (i * (PX1 - PX0)) / (N - 1);
const py = (v: number) => PY1 - ((v - VMIN) / (VMAX - VMIN)) * (PY1 - PY0);

const path = (a: number, b: number) => SERIES.slice(a, b + 1).map((v, k) => `${k === 0 ? "M" : "L"}${px(a + k).toFixed(1)} ${py(v).toFixed(1)}`).join(" ");
const AREA = `${path(0, N - 1)} L${px(N - 1).toFixed(1)} ${PY1} L${PX0} ${PY1} Z`;

/* the trend guide: the linear trend 10 units under the line, out over days 4 → 34 */
const TREND = { x0: px(4), y0: py(44 + 0.52 * 4 - 10), x1: px(34), y1: py(44 + 0.52 * 34 - 10) };
const TREND_ANG = Math.atan2(TREND.y1 - TREND.y0, TREND.x1 - TREND.x0);
const head = (back: number, spread: number) => `${(TREND.x1 - back * Math.cos(TREND_ANG + spread)).toFixed(1)},${(TREND.y1 - back * Math.sin(TREND_ANG + spread)).toFixed(1)}`;

/* the week of strips: days 26 → 33 */
const BAND0 = 26;
const BAND1 = 33;
const BAND_MID = (px(BAND0) + px(BAND1)) / 2;

const TICKS = [40, 60, 80, 100];

export const Season: React.FC<{ t: number }> = ({ t }) => {
  if (t < SEASON_IN || t > SEASON_GONE) return null;

  const enter = eOut(ramp(t, SEASON_IN, SEASON_IN + SEASON_IN_LEN)); // 430 → 0
  const out = eInOut(ramp(t, SEASON_OUT0, SEASON_OUT1));
  const vanish = ramp(t, SEASON_OUT1, SEASON_OUT1 + 0.1); // clears the last ghost before the grid's first tile lands

  const draw = eOut(ramp(t, SEASON_IN + 0.14, A.trends - 0.06)); // the history draws on
  const dashIn = ramp(t, SEASON_IN + 0.6, A.trends + 0.14); // then the dashed forecast extends

  const kTrend = pop(t, A.trends - 0.02, 0.3);
  const kWeek = pop(t, A.weekly - 0.02, 0.3);
  const kSpike = pop(t, A.seasonal - 0.02, 0.3);

  const arrow = eOut(ramp(t, A.trends - 0.02, A.trends + 0.3));

  return (
    <div
      style={{
        ...abs({ left: 60, top: CARD_TOP }),
        transformOrigin: "50% 50%",
        transform: `translate(${TO_TILE.dx * out}px, ${(1 - enter) * 430 + TO_TILE.dy * out}px) rotate(${lerp(3.4, 1.1, enter) * (1 - out)}deg) scale(${lerp(1, SHRINK, out)})`,
        opacity: lerp(1, 0.35, out) * (1 - vanish),
      }}
    >
      <Card w={960} h={CARD_H}>
        <Bar title="daily sales · forecast" />

        <div style={{ display: "flex", alignItems: "center", padding: "20px 40px 0", fontFamily: MONO, fontSize: 24, letterSpacing: "0.1em", color: C.sub }}>
          <span style={{ width: 12, height: 12, background: C.peach, marginRight: 12 }} />
          units / day
          <span style={{ marginLeft: "auto", letterSpacing: "0.02em" }}>12 weeks · 84 days</span>
        </div>

        {/* ——— the chart ——— */}
        <div style={{ ...abs({ left: 0, right: 0, top: 152 }), height: 610 }}>
          <svg width={960} height={610} viewBox="0 0 960 610">
            <defs>
              <linearGradient id="seasonArea" x1="0" y1={PY0} x2="0" y2={PY1} gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor={C.peach} stopOpacity={0.42} />
                <stop offset="1" stopColor={C.peach} stopOpacity={0} />
              </linearGradient>
            </defs>

            {/* light grid: one line per week + the four y ticks */}
            {Array.from({ length: 12 }, (_, w) => (
              <line key={`v${w}`} x1={px(w * 7)} y1={PY0} x2={px(w * 7)} y2={PY1} stroke={C.ink} strokeOpacity={0.05} strokeWidth={2} />
            ))}
            {TICKS.map((v) => (
              <g key={v}>
                <line x1={PX0} y1={py(v)} x2={PX1} y2={py(v)} stroke={C.ink} strokeOpacity={0.07} strokeWidth={2} />
                <text x={84} y={py(v) + 8} textAnchor="end" fontFamily={MONO} fontSize={24} fill={C.sub}>
                  {v}
                </text>
              </g>
            ))}
            <line x1={PX0} y1={PY1} x2={PX1} y2={PY1} stroke={C.ink} strokeOpacity={0.12} strokeWidth={2} />

            {/* the weekly band: seven pale strips, grown up from the baseline on "weekly" */}
            {Array.from({ length: 7 }, (_, k) => {
              const p = eOut(ramp(t, A.weekly - 0.02 + k * 0.03, A.weekly + 0.22 + k * 0.03));
              const top = lerp(PY1, PY0, p);
              return <rect key={`s${k}`} x={px(BAND0 + k)} y={top} width={px(BAND0 + k + 1) - px(BAND0 + k) - 2} height={PY1 - top} fill={C.peach} fillOpacity={k % 2 ? 0.1 : 0.26} />;
            })}
            {[px(BAND0), px(BAND1)].map((x) => (
              <line key={`e${x}`} x1={x} y1={PY0} x2={x} y2={PY1} stroke={C.peachLn} strokeWidth={2} opacity={0.3 * eOut(ramp(t, A.weekly - 0.02, A.weekly + 0.24))} />
            ))}

            <path d={AREA} fill="url(#seasonArea)" opacity={draw} />
            <path d={path(0, HIST)} stroke={C.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            <path d={path(HIST, N - 1)} stroke={C.peachLn} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="14 12" opacity={dashIn} />

            {/* the trend guide, drawn on "trend" */}
            <path
              d={`M${TREND.x0} ${TREND.y0} L${TREND.x1} ${TREND.y1}`}
              stroke={C.peachLn}
              strokeWidth={6}
              strokeLinecap="round"
              fill="none"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - arrow}
            />
            {arrow > 0.9 ? <path d={`M${head(24, 0.5)} L${TREND.x1} ${TREND.y1} L${head(24, -0.5)}`} stroke={C.peachLn} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null}

            {/* the peak: dot + a callout above it, on "seasonal" */}
            <circle cx={px(PEAK)} cy={py(SERIES[PEAK])} r={14} fill={C.peach} stroke={C.card} strokeWidth={5} opacity={clamp(kSpike * 3)} />
          </svg>

          {/* ——— the three annotations, keyed to their words ——— */}
          <span style={{ position: "absolute", left: 446, top: 428, transformOrigin: "0 50%", transform: `scale(${kTrend})`, opacity: clamp(kTrend * 3) }}>
            <Tag text="trend" kind="salmon" size={24} />
          </span>

          <svg width={960} height={610} viewBox="0 0 960 610" style={{ position: "absolute", left: 0, top: 0 }}>
            <line x1={BAND_MID} y1={58} x2={BAND_MID} y2={84} stroke={C.peachLn} strokeWidth={3} opacity={clamp(kWeek * 2)} />
            <line x1={px(PEAK)} y1={78} x2={px(PEAK)} y2={94} stroke={C.peachLn} strokeWidth={3} opacity={clamp(kSpike * 2)} />
          </svg>

          <span style={{ position: "absolute", left: BAND_MID - 108, top: 10, transformOrigin: "50% 100%", transform: `scale(${kWeek})`, opacity: clamp(kWeek * 3) }}>
            <Tag text="weekly cycle" kind="salmon" size={24} />
          </span>
          <span style={{ position: "absolute", left: px(PEAK) - 90, top: 30, transformOrigin: "50% 100%", transform: `scale(${kSpike})`, opacity: clamp(kSpike * 3) }}>
            <Tag text="seasonal spike" kind="salmon" size={24} />
          </span>
        </div>

        {/* ——— foot: the honesty tag + the actual / forecast key ——— */}
        <div style={{ ...abs({ left: 40, right: 40, top: 792 }), display: "flex", alignItems: "center", gap: 14 }}>
          <Tag text="example data" kind="grey" size={24} />
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 22, color: C.sub }}>
            <span style={{ width: 34, height: 4, background: C.ink, borderRadius: 2 }} />
            actual
            <span style={{ width: 34, height: 0, borderTop: `4px dashed ${C.peachLn}`, marginLeft: 14 }} />
            forecast
          </div>
        </div>
      </Card>
    </div>
  );
};
