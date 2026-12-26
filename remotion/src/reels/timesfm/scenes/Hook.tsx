import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Bar, Tag } from "../../../theme/ui";
import { A, ws } from "../script";

/**
 * Beat 1 — the hook. A "zero-shot forecast" card: a solid history line, then a dashed salmon future.
 * Settled on frame 0 (the kit keeps block 1 sharp), so the life is in the chart drawing and the future dots.
 * Exit: the card is pushed into by the salmon name beat (scale + fade), never a cut.
 */

const HIST = [38, 44, 41, 52, 49, 57, 54, 63, 58, 66, 61, 72, 68, 76, 71, 83, 79, 88, 84, 94, 90, 101, 97, 108, 104, 114];
const FUT = [114, 121, 118, 128, 124, 135, 132, 146];

const Panel: React.FC = () => {
  const W = 868;
  const H = 340;
  const SPLIT = 618; // where "now" sits: history | forecast
  const pxh = (i: number, n: number) => (i / (n - 1)) * SPLIT;
  const py = (v: number) => H - ((v - 20) / 135) * H;
  const hist = HIST.map((v, i) => `${pxh(i, HIST.length).toFixed(1)},${py(v).toFixed(1)}`).join(" ");
  const fut = FUT.map((v, i) => `${lerp(SPLIT, W - 4, i / (FUT.length - 1)).toFixed(1)},${py(v).toFixed(1)}`).join(" ");
  const end = FUT[FUT.length - 1];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      <defs>
        <linearGradient id="hArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.peach} stopOpacity=".30" />
          <stop offset="1" stopColor={C.peach} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.peach} stopOpacity=".55" />
          <stop offset="1" stopColor={C.peach} stopOpacity=".05" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((k) => (
        <line key={k} x1={0} x2={W} y1={(H / 4) * k + 2} y2={(H / 4) * k + 2} stroke="rgba(20,20,22,.07)" strokeWidth={2} />
      ))}
      <rect x={SPLIT} y={0} width={W - SPLIT} height={H} fill="rgba(244,168,132,.10)" />
      <polygon points={`0,${H} ${hist} ${SPLIT},${H}`} fill="url(#hArea)" />
      <polygon points={`${SPLIT},${H} ${fut} ${W - 4},${H}`} fill="url(#fArea)" />
      <polyline points={hist} fill="none" stroke={C.ink} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      <line x1={SPLIT} x2={SPLIT} y1={0} y2={H} stroke={C.peachLn} strokeWidth={3} strokeDasharray="4 10" />
      <polyline points={fut} fill="none" stroke={C.peachLn} strokeWidth={6} strokeDasharray="12 12" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={W - 6} cy={py(end)} r={13} fill={C.peach} stroke="#fff" strokeWidth={4} />
      <text x={SPLIT - 14} y={20} textAnchor="end" fontFamily={MONO} fontSize={22} fill={C.sub}>NOW</text>
      <text x={W} y={20} textAnchor="end" fontFamily={MONO} fontSize={22} fill={C.peachInk}>+30 DAYS</text>
    </svg>
  );
};

export const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.name - 0.02) return null;
  const enter = eOut(ramp(t, 0, 0.5)); // frame 0 is the cover: already sharp
  const out = eIn(ramp(t, A.name - 0.42, A.name - 0.02));
  const dot = pop(t, ws(6) - 0.05);
  const tag1 = pop(t, ws(2) - 0.05);
  const drift = Math.sin(t * 0.9) * 0.5;
  return (
    <div style={{ ...fill, transform: `translateY(${lerp(40, 0, enter)}px) scale(${1 + 1.35 * out})`, opacity: Math.min(1, enter * 2.5) * (1 - clamp(out * 1.4)) }}>
      <div style={{ ...abs({ left: 60, top: 690 }), transform: `rotate(${-1.5 + drift}deg)`, transformOrigin: "50% 0" }}>
        <Card w={960}>
          <Bar title="timesfm · zero-shot forecast" />
          <div style={{ padding: "40px 46px 34px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontSize: 26, color: C.sub }}>
              <span style={{ width: 14, height: 14, background: C.peach }} />
              daily sales · 90 days
              <span style={{ marginLeft: "auto", color: C.peachInk }}>no training</span>
            </div>
            <div style={{ marginTop: 26 }}>
              <Panel />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 28 }}>
              <span style={{ transform: `scale(${tag1})` }}>
                <Tag text="Google Research" />
              </span>
              <Tag text="example data" />
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12, transform: `scale(${dot})`, transformOrigin: "100% 50%" }}>
                <span style={{ width: 12, height: 12, borderRadius: 6, background: C.peachLn }} />
                <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 30 }}>next 30 days</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

    </div>
  );
};
