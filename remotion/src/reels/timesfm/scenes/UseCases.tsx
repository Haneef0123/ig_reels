import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, ramp } from "../../../theme/lib";
import { Bar, Card, Play, Tag } from "../../../theme/ui";
import { A } from "../script";

/**
 * 9 · USE CASES — "That's why you can forecast sales, plan inventory, predict traffic, or even electricity demand."
 * 10 · WHERE IT RUNS — "And it works right inside BigQuery, and in Sheets through BigQuery."
 *
 * 9 is a 2×2 board of small white cards that BUILDS OUT: card 1 is the landing spot of the seasonality chart that
 * shrinks into it (left 60, top 640, 420×330 — it starts at full size, and its dashed forecast tails draw on "forecast
 * sales"), then Inventory / Website traffic / Electricity pop out of it with eBack, each from 0.7 and a little rotation,
 * on the word that names it (plan / predict / even…). Every chart keeps breathing so the board is never a still. On the
 * hand-off the whole board flies up and 10's SQL card rises into the same slot from below.
 *
 * 10 is the workspace: a BigQuery card whose query types, runs and completes, with the result table underneath, and a
 * Sheets card that pops up over its foot on "BigQuery", tilted, carrying the Connected-Sheets path.
 * The query is AI.FORECAST — never ML.FORECAST (facts.md #10).
 */

/* ---------------------------------------------------------------- shared bits */

const CW = 372; // chart canvas inside a 420-wide card
const CH = 186;

type Pt = [number, number];

/** Cardinal spline through points → one smooth SVG path (the two curves below). */
const smooth = (p: Pt[], k = 1 / 6): string => {
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)];
    const b = p[i];
    const c = p[i + 1];
    const e = p[Math.min(p.length - 1, i + 2)];
    const c1x = b[0] + (c[0] - a[0]) * k;
    const c1y = b[1] + (c[1] - a[1]) * k;
    const c2x = c[0] - (e[0] - b[0]) * k;
    const c2y = c[1] - (e[1] - b[1]) * k;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d;
};

/** The caret / live-element blink, a pure function of t (~2.4 Hz). */
const blink = (t: number) => (Math.sin(t * Math.PI * 4.8) > 0 ? 1 : 0.12);

/* ---------------------------------------------------------------- 9 · the four charts */

const SX = (i: number) => 6 + i * 45;
const SY = (v: number) => 10 + v * 164;

/** history ends at index 5 (62 %), the tail is the forecast */
const SALES = [
  [0.74, 0.60, 0.67, 0.47, 0.55, 0.37, 0.42, 0.29, 0.18],
  [0.88, 0.82, 0.73, 0.78, 0.63, 0.67, 0.56, 0.52, 0.45],
  [0.44, 0.53, 0.39, 0.47, 0.33, 0.40, 0.27, 0.33, 0.23],
];
const SALES_C = [C.ink, C.peachLn, C.sub];

const SalesChart: React.FC<{ t: number; a: number }> = ({ t, a }) => (
  <svg width={CW} height={CH}>
    {[0.28, 0.56, 0.84].map((g) => (
      <line key={g} x1={0} x2={CW} y1={SY(g)} y2={SY(g)} stroke="rgba(20,20,22,.06)" strokeWidth={1.5} />
    ))}
    <line x1={SX(5)} x2={SX(5)} y1={4} y2={CH - 6} stroke="rgba(20,20,22,.13)" strokeWidth={1.5} strokeDasharray="4 7" opacity={ramp(t, a + 0.24, a + 0.44)} />
    {SALES.map((s, k) => {
      const hist = s
        .slice(0, 6)
        .map((v, i) => `${i ? "L" : "M"}${SX(i)} ${SY(v).toFixed(1)}`)
        .join(" ");
      const fut = s
        .slice(5)
        .map((v, i) => `${i ? "L" : "M"}${SX(i + 5)} ${SY(v).toFixed(1)}`)
        .join(" ");
      const p = eOut(ramp(t, a + 0.06 + k * 0.09, a + 0.48 + k * 0.09));
      // the dashed tails land on "forecast sales" — card 1 is already on screen at A.use
      const q = ramp(t, A.sales + 0.03 + k * 0.09, A.sales + 0.33 + k * 0.09);
      const bob = Math.sin(t * 1.5 + k * 1.9) * 1.6; // the lines never sit still
      return (
        <g key={k} transform={`translate(0 ${bob.toFixed(2)})`}>
          <path d={hist} fill="none" stroke={SALES_C[k]} strokeWidth={k === 0 ? 4 : 3.2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
          <path d={fut} fill="none" stroke={SALES_C[k]} strokeWidth={3} strokeLinecap="round" strokeDasharray="8 7" opacity={q} />
        </g>
      );
    })}
  </svg>
);

const INV = [0.62, 0.71, 0.57, 0.79, 0.34, 0.56];
const REORDER = 0.46;
const BASE = 172;
const MAXH = 132;

const InvChart: React.FC<{ t: number; a: number }> = ({ t, a }) => (
  <svg width={CW} height={CH}>
    <line x1={0} x2={CW} y1={BASE} y2={BASE} stroke={C.cardLine} strokeWidth={2} />
    {INV.map((v, i) => {
      const g = eOut(ramp(t, a + 0.06 + i * 0.05, a + 0.36 + i * 0.05));
      const breathe = 1 + 0.035 * Math.sin(t * 2.1 + i * 0.9);
      const h = Math.max(3, v * MAXH * g * breathe);
      return <rect key={i} x={4 + i * 44.6} y={BASE - h} width={31} height={h} rx={5} fill={i === 4 ? C.peach : C.cardLine} />;
    })}
    <line x1={0} x2={CW} y1={BASE - REORDER * MAXH} y2={BASE - REORDER * MAXH} stroke={C.peachLn} strokeWidth={2.4} strokeDasharray="9 8" opacity={ramp(t, a + 0.32, a + 0.54)} />
    <text x={CW} y={BASE - REORDER * MAXH - 10} textAnchor="end" fontFamily={MONO} fontSize={22} fill={C.peachD} opacity={ramp(t, a + 0.38, a + 0.58)}>
      reorder
    </text>
  </svg>
);

const TRAFFIC = [0.80, 0.66, 0.74, 0.50, 0.58, 0.40, 0.47, 0.30, 0.20];

const TrafficChart: React.FC<{ t: number; a: number }> = ({ t, a }) => {
  const pts: Pt[] = TRAFFIC.map((v, i) => [SX(i), SY(v)]);
  const hist = pts.slice(0, 6);
  const fut = pts.slice(5);
  const bob = Math.sin(t * 1.2) * 1.4;
  const line = smooth(hist.map(([x, y]) => [x, y + bob] as Pt));
  const tail = smooth(fut.map(([x, y]) => [x, y + bob] as Pt));
  const area = `${line} L${SX(5)} ${CH - 4} L${SX(0)} ${CH - 4} Z`;
  return (
    <svg width={CW} height={CH}>
      <defs>
        <linearGradient id="ucTraffic" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.peach} stopOpacity={0.55} />
          <stop offset="1" stopColor={C.peach} stopOpacity={0.04} />
        </linearGradient>
      </defs>
      <line x1={SX(5)} x2={SX(5)} y1={4} y2={CH - 6} stroke="rgba(20,20,22,.13)" strokeWidth={1.5} strokeDasharray="4 7" opacity={ramp(t, a + 0.24, a + 0.44)} />
      <path d={area} fill="url(#ucTraffic)" opacity={eOut(ramp(t, a + 0.1, a + 0.5))} />
      <path d={line} fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - eOut(ramp(t, a + 0.06, a + 0.5))} />
      <path d={tail} fill="none" stroke={C.peachLn} strokeWidth={3.6} strokeLinecap="round" strokeDasharray="8 7" opacity={ramp(t, a + 0.42, a + 0.66)} />
    </svg>
  );
};

/** Two daily humps — midday and the evening peak, the higher one dotted in salmon. */
const ELE: Pt[] = Array.from({ length: 49 }, (_, i) => {
  const u = i / 48;
  const v = 0.96 - 0.5 * Math.exp(-(((u - 0.27) / 0.135) ** 2)) - 0.83 * Math.exp(-(((u - 0.71) / 0.115) ** 2));
  return [6 + u * 360, 12 + clamp(v, 0.03, 1) * 158];
});
const PEAK: Pt = [6 + 0.71 * 360, 12 + 0.13 * 158];

const ElecChart: React.FC<{ t: number; a: number }> = ({ t, a }) => {
  const bob = Math.sin(t * 0.9) * 1.4;
  const d = smooth(ELE.map(([x, y]) => [x, y + bob] as Pt));
  const area = `${d} L${ELE[ELE.length - 1][0]} ${CH - 4} L${ELE[0][0]} ${CH - 4} Z`;
  const dot = eBack(ramp(t, a + 0.52, a + 0.78));
  return (
    <svg width={CW} height={CH}>
      <defs>
        <linearGradient id="ucElec" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.peach} stopOpacity={0.34} />
          <stop offset="1" stopColor={C.peach} stopOpacity={0.02} />
        </linearGradient>
      </defs>
      {[0.33, 0.66].map((g) => (
        <line key={g} x1={0} x2={CW} y1={SY(0.06 + g * 0.8)} y2={SY(0.06 + g * 0.8)} stroke="rgba(20,20,22,.06)" strokeWidth={1.5} />
      ))}
      <path d={area} fill="url(#ucElec)" opacity={eOut(ramp(t, a + 0.12, a + 0.52))} />
      <path d={d} fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - eOut(ramp(t, a + 0.06, a + 0.56))} />
      <line x1={PEAK[0]} x2={PEAK[0]} y1={PEAK[1] + 12} y2={CH - 6} stroke={C.peachLn} strokeWidth={2} strokeDasharray="4 7" opacity={0.55 * dot} />
      <circle cx={PEAK[0]} cy={PEAK[1] + bob} r={Math.max(0, (9 + Math.sin(t * 2.6) * 1.2) * dot)} fill={C.peach} stroke={C.peachLn} strokeWidth={3} />
    </svg>
  );
};

/* ---------------------------------------------------------------- 9 · the board */

const CARD_W = 420;
const CARD_H = 330;
const slot = (i: number) => ({ left: 100 + (i % 2) * 460, top: 640 + Math.floor(i / 2) * 360 });

const LABEL = ["Sales forecast", "Inventory", "Website traffic", "Electricity demand"];
const CHART = [SalesChart, InvChart, TrafficChart, ElecChart];
/** Card 1 is the landing spot; the other three land on the word that names them (plan / predict / even…). */
const START = [A.use, A.inventory + 0.03, A.traffic + 0.03, A.elec + 0.03];
const REST = [-0.9, 0.7, -0.6, 0.8]; // the tilt each card keeps once it has landed
const KICK = [-6, 7, 5, -7]; // where its rotation starts from

export const UseCases: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.use - 0.34 || t > A.where + 0.1) return null;
  const out = eIn(ramp(t, A.where - 0.36, A.where - 0.02)); // the fly-up that hands off to Where
  const cap = eOut(ramp(t, A.sales + 0.06, A.sales + 0.36));

  return (
    <div style={{ ...fill, transform: `translateY(${-1500 * out}px)` }}>
      {[0, 1, 2, 3].map((i) => {
        const s = slot(i);
        const Chart = CHART[i];
        const at = START[i];
        // card 1 is where the previous scene lands, so it is simply there at full size
        const p = i === 0 ? clamp(ramp(t, A.use - 0.04, A.use + 0.1) * 2) : ramp(t, at, at + 0.34);
        const sc = i === 0 ? 1 : lerp(0.7, 1, eBack(p));
        const rot = i === 0 ? REST[0] : lerp(KICK[i], REST[i], eBack(p));
        const bob = Math.sin(t * 1.1 + i * 1.7) * 2 * p;
        return (
          <div key={i} style={{ ...abs({ ...s, width: CARD_W, height: CARD_H }), transformOrigin: "50% 50%", transform: `translateY(${bob.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`, opacity: i === 0 ? p : clamp(p * 3) }}>
            <Card w={CARD_W} h={CARD_H} style={{ boxSizing: "border-box", padding: "20px 22px 16px", display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: MONO, fontSize: 24, lineHeight: "29px", color: C.ink, letterSpacing: "-0.01em" }}>{LABEL[i]}</div>
              <div style={{ marginTop: 10 }}>
                <Chart t={t} a={at} />
              </div>
              <div style={{ marginTop: "auto" }}>
                <Tag text="example data" size={22} />
              </div>
            </Card>
          </div>
        );
      })}
      <div style={{ ...abs({ left: 100, top: 1386 }), display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 24, letterSpacing: "0.04em", color: C.sub, opacity: cap }}>
        <span style={{ width: 12, height: 12, background: C.peach }} />
        one model · zero-shot · no per-series training
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- 10 · where it runs */

const SQL_AT = 610; // card top
const SQL_L = 90;
const SQL_W = 900;
const CODE_H = 196;

const SQL: React.ReactNode[] = [
  <>
    SELECT * FROM <span style={{ color: C.peachInk, fontWeight: 600 }}>AI.FORECAST</span>(
  </>,
  <>
    {"  "}MODEL <span style={{ color: C.peachInk }}>timesfm_model</span>,
  </>,
  <>{"  "}TABLE daily_sales,</>,
  <>{"  "}horizon =&gt; 30</>,
  <>);</>,
];

const RESULT: [string, string][] = [
  ["2026-12-01", "1,284"],
  ["2026-12-02", "1,331"],
  ["2026-12-03", "1,297"],
];

const SHEET: [string, string, string][] = [
  ["wk 48", "1,204", "1,284"],
  ["wk 49", "1,187", "1,331"],
  ["wk 50", "1,240", "1,297"],
  ["wk 51", "—", "1,352"],
];

const TYPED0 = A.where + 0.5; // the first line lands once the card has risen
const TYPED1 = A.where + 0.55; // the body types while the card settles; "BigQuery" lands on the finished query
const RUN = A.bigquery + 0.34;
const DONE = A.bigquery + 0.44;

export const Where: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.where - 0.34 || t > A.cta + 0.1) return null;

  const rise = eOut(ramp(t, A.where - 0.24, A.where + 0.36)); // up from below, the fly-up's other half
  const drift = eInOut(ramp(t, A.cta - 0.44, A.cta + 0.28)); // never fades; the wipe covers it
  const first = ramp(t, TYPED0, TYPED0 + 0.16);
  const body = ramp(t, TYPED1, TYPED1 + 0.44);
  const shown = Math.min(5, (first > 0 ? 1 : 0) + Math.floor(body * 4.001));
  const press = ramp(t, RUN, RUN + 0.14);
  const done = eBack(ramp(t, DONE, DONE + 0.24));
  const sheet = eBack(ramp(t, A.bigquery + 0.1, A.bigquery + 0.55));

  return (
    <div style={{ ...fill, transform: `translateY(${-52 * drift}px)` }}>
      <div style={{ ...abs({ left: SQL_L, top: SQL_AT }), transform: `translateY(${lerp(780, 0, rise).toFixed(1)}px)` }}>
        <Card w={SQL_W} style={{ boxSizing: "border-box", opacity: clamp(rise * 6) }}>
          <Bar title="BigQuery · SQL workspace" />
          <div style={{ padding: "12px 26px 42px" }}>
            <div style={{ position: "relative", height: CODE_H, boxSizing: "border-box", padding: "5px 16px", background: "#FBF8F4", border: `3px solid ${C.peachLn}`, borderRadius: 16, overflow: "hidden" }}>
              {SQL.map((line, k) =>
                k < shown ? (
                  <div key={k} style={{ display: "flex", gap: 14, fontFamily: MONO, fontSize: 28, lineHeight: "36px", whiteSpace: "pre", color: C.ink }}>
                    <span style={{ width: 20, textAlign: "right", fontSize: 22, lineHeight: "36px", color: C.lead }}>{k + 1}</span>
                    <span>
                      {line}
                      {k === shown - 1 && shown < 5 ? <span style={{ color: C.peachLn, opacity: blink(t) }}>|</span> : null}
                    </span>
                  </div>
                ) : null,
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, height: 44, marginTop: 8 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: C.peach, border: `2px solid ${C.peachLn}`, borderRadius: 23, padding: "5px 20px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 26, color: C.ink, transform: `scale(${(1 - Math.sin(press * Math.PI) * 0.11).toFixed(3)})` }}>
                <Play size={20} color={C.ink} /> Run
              </span>
              <span style={{ marginLeft: 4 }}>
                <Tag text="example data" size={22} />
              </span>
              <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 10, background: C.greenBg, border: "2px solid #BFE3C6", borderRadius: 23, padding: "5px 18px", fontFamily: MONO, fontSize: 23, color: C.greenT, opacity: clamp(done * 3), transform: `scale(${Math.max(0, done).toFixed(3)})`, transformOrigin: "100% 50%" }}>
                <span style={{ color: C.green }}>✓</span> Query complete · 0.9 s
              </span>
            </div>
            <div style={{ marginTop: 10 }}>
              <div style={{ display: "flex", alignItems: "center", height: 26, borderBottom: `2px solid ${C.cardLine}`, fontFamily: MONO, fontSize: 22, color: C.lead }}>
                <span>date</span>
                <span style={{ marginLeft: "auto" }}>forecast</span>
              </div>
              {RESULT.map(([d, v], k) => {
                const rp = ramp(t, DONE + 0.06 + k * 0.06, DONE + 0.24 + k * 0.06);
                const last = k === RESULT.length - 1;
                return (
                  <div key={d} style={{ position: "relative", display: "flex", alignItems: "center", height: 34, background: last ? C.peachLt : undefined, fontFamily: MONO, fontSize: 24, opacity: rp > 0 ? 1 : 0, transform: `translateY(${((1 - eOut(rp)) * 12).toFixed(1)}px)` }}>
                    {last ? <span style={{ ...abs({ left: 0, top: 0, bottom: 0, width: 4 }), background: C.peachLn }} /> : null}
                    <span style={{ paddingLeft: last ? 12 : 0, color: C.sub }}>{d}</span>
                    <span style={{ marginLeft: "auto", paddingRight: last ? 12 : 0, color: C.peachInk, fontWeight: 600 }}>{v}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      <div style={{ ...abs({ left: 240, top: 1120 }), transformOrigin: "50% 0%", transform: `translateY(${lerp(620, 0, sheet).toFixed(1)}px) rotate(${lerp(-5, -1.5, sheet).toFixed(2)}deg)`, opacity: clamp(sheet * 4) }}>
        <Card w={760} style={{ boxSizing: "border-box" }}>
          <Bar title="Sheets · forecast" />
          <div style={{ padding: "20px 26px 22px" }}>
            <div style={{ border: `2px solid ${C.cardLine}`, borderRadius: 12, overflow: "hidden" }}>
              <div style={{ display: "flex", height: 36, alignItems: "center", background: C.soft, borderBottom: `2px solid ${C.cardLine}`, fontFamily: MONO, fontSize: 22, color: C.sub }}>
                <span style={{ flex: "0 0 44px", textAlign: "center", borderRight: "1px solid #EFECE7" }}>#</span>
                <span style={{ flex: "0 0 150px", paddingLeft: 12 }}>week</span>
                <span style={{ flex: "0 0 180px", paddingLeft: 12 }}>sales</span>
                <span style={{ flex: 1, paddingLeft: 12, background: C.peachLt, color: C.peachInk, alignSelf: "stretch", display: "flex", alignItems: "center", borderLeft: `3px solid ${C.peachLn}` }}>forecast</span>
              </div>
              {SHEET.map(([w, s, f], k) => (
                <div key={w} style={{ display: "flex", height: 40, alignItems: "center", borderTop: k ? "1px solid #F2EFEA" : undefined, fontFamily: MONO, fontSize: 24, color: C.ink }}>
                  <span style={{ flex: "0 0 44px", textAlign: "center", borderRight: "1px solid #EFECE7", fontSize: 22, color: C.lead }}>{k + 1}</span>
                  <span style={{ flex: "0 0 150px", paddingLeft: 12, color: C.sub }}>{w}</span>
                  <span style={{ flex: "0 0 180px", paddingLeft: 12 }}>{s}</span>
                  <span style={{ flex: 1, alignSelf: "stretch", display: "flex", alignItems: "center", paddingLeft: 12, background: C.peachLt, color: C.peachInk, fontWeight: 600, borderLeft: `3px solid ${C.peachLn}` }}>{f}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, fontFamily: MONO, fontSize: 24, color: C.peachInk, whiteSpace: "nowrap" }}>
              <span style={{ color: C.sub }}>Advanced analytics</span> → Create a forecast
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14 }}>
              <Tag text="connected to BigQuery" size={22} />
              <Tag text="✓ via BQML" kind="green" size={22} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
