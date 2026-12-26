import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, PGRAD, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eOut, fill, lerp, mix, ramp } from "../../theme/lib";
import { Bar, Card, ClaudeMark, Play, Tag, Ticks } from "../../theme/ui";
import { A, BED_B, CHROME_B, HB, KEY, LINK, MARKS, VOICE, WORDS, WORDS_D, cuesB, darkW, salmonW, ws } from "./script";

/**
 * PHONEBOX · B "BIG TYPE" — the script as a print campaign. Nine beats, one voice take.
 *
 * Type does the work; UI only appears as small evidence. Each beat is one printed page: a huge display word in the
 * content zone, a mono caption for the facts, one salmon gesture. The two theme beats are full-bleed (the name is a
 * salmon poster, the buzz is the dark page). Moves: type slams and splits, pages slide up, the poster is stripped off
 * upward, a page turn, whips — every exit is the next scene's entrance. Every time is an `A.*` anchor or `ws(i)`.
 */

/* ================================================================ beat plumbing */
const OUT = 820; // px of travel per move: with the easeOut peak this keeps the motion-blur smear short
type Move = "whipL" | "whipR" | "rise" | "drop";
const sign = (m: Move) => (m === "whipL" || m === "rise" ? 1 : -1);

/** One page of the edition: enters over `enter`, leaves over `exit`, same grammar for every beat. */
/** Opaque paper slab: a moving page has to cover the one behind it (no double exposure, no crossfade). */
const Slab: React.FC<{ t: number }> = ({ t }) => (
  <>
    <div style={{ ...fill, background: `linear-gradient(176deg,${C.paper},${C.paper2})` }} />
    <div style={{ ...abs({ inset: -400 }), backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`, backgroundSize: "64px 64px", transform: `translateY(${-t * 8}px)` }} />
  </>
);

const Pane: React.FC<{ t: number; enter: [number, number]; exit: [number, number]; move: Move; children: React.ReactNode }> = ({ t, enter, exit, move, children }) => {
  if (t < enter[0] - 0.02 || t > exit[1] + 0.04) return null;
  const p = eOut(ramp(t, enter[0], enter[1]));
  const q = eIn(ramp(t, exit[0], exit[1]));
  const d = sign(move) * ((1 - p) * OUT - q * OUT);
  const tr = move === "whipL" || move === "whipR" ? `translateX(${d}px)` : `translateY(${d}px)`;
  return (
    <div style={{ ...fill, transform: tr }}>
      <Slab t={t} />
      {children}
    </div>
  );
};

/** Small mono evidence — the counterweight to the big type. */
const Mono: React.FC<{ x: number; y: number; s?: number; c?: string; ls?: number; right?: boolean; o?: number; children: React.ReactNode }> = ({ x, y, s = 24, c = C.sub, ls = 0.12, right, o = 1, children }) => (
  <div style={{ ...abs({ top: y }), ...(right ? { right: x } : { left: x }), fontFamily: MONO, fontSize: s, letterSpacing: `${ls}em`, color: c, whiteSpace: "nowrap", opacity: o }}>{children}</div>
);

/** A printed hairline. */
const Rule: React.FC<{ x: number; y: number; w: number; c?: string; h?: number; o?: number }> = ({ x, y, w, c = C.ink, h = 2, o = 0.16 }) => (
  <div style={{ ...abs({ left: x, top: y, width: w, height: h }), background: c, opacity: o }} />
);

/* ================================================================ title (exactly one block, no superposition) */
const Title: React.FC<{ t: number }> = ({ t }) => {
  const words = WORDS_D;
  let k = -1;
  for (let i = 0; i < HB.length; i++) if (t >= words[HB[i]].start - 0.06) k = i;
  if (k < 0) return null;
  const a = HB[k];
  const b = k + 1 < HB.length ? HB[k + 1] : words.length;
  const sal = salmonW(t);
  const drk = darkW(t);
  const lead = drk > 0 ? mix(C.lead, "#9A948B", drk) : mix(C.lead, C.peachD, sal);
  const ink = mix(C.ink, C.cream, drk);
  const len = words.slice(a, b).map((w) => w.w).join(" ").length;
  const size = Math.round(clamp(3240 / Math.max(1, len), 64, 98));
  const markOf = (i: number) => MARKS.find((m) => i >= m.a && i <= m.b);
  const runs: number[][] = [];
  for (let i = a; i < b; i++) {
    const m = markOf(i);
    if (m && i > m.a && runs.length) runs[runs.length - 1].push(i);
    else runs.push([i]);
  }
  const word = (i: number) => {
    const w = words[i];
    const p = w.start < 0.06 ? 1 : ramp(t, w.start - 0.06, w.start + 0.05);
    const strong = !!markOf(i) || KEY.has(i);
    return (
      <span key={i} style={{ display: "inline-block", fontWeight: strong ? 800 : 600, color: strong ? ink : lead, opacity: clamp(p * 1.8), filter: `blur(${(1 - eOut(p)) * 12}px)`, transform: `translateY(${(1 - eOut(p)) * 12}px)` }}>
        {w.w}
      </span>
    );
  };
  const box = eOut(ramp(t, words[a].start - 0.06, words[a].start + 0.06));
  return (
    <div style={{ ...abs({ left: 66, right: 66, top: 246 }), height: 240, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${(1 - box) * 8}px)` }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", columnGap: size * 0.24, rowGap: size * 0.1, fontFamily: DISPLAY, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.035em", textAlign: "center" }}>
        {runs.map((r) => {
          const m = markOf(r[0]);
          if (!m) return word(r[0]);
          const mk = ramp(t, words[m.b].start - 0.02, words[m.b].start + 0.16);
          const line = sal > 0.5 ? C.peachD : C.peachLn;
          return (
            <span key={r[0]} style={{ position: "relative", display: "inline-flex", gap: size * 0.24, padding: m.k === "chip" ? `0 ${size * 0.12}px` : `0 ${size * 0.06}px` }}>
              {m.k === "chip" ? (
                <span style={{ ...fill, background: C.peach, borderRadius: size * 0.2, transformOrigin: "0 50%", transform: `scaleX(${eOut(mk)})` }} />
              ) : (
                <span style={{ ...fill, inset: -5, border: `3px solid ${line}`, background: sal > 0.5 ? "transparent" : "rgba(244,168,132,.10)", opacity: mk }}>
                  <Ticks s={13} off={-9} color={line} k={eBack(mk)} />
                </span>
              )}
              <span style={{ position: "relative", display: "inline-flex", gap: size * 0.24 }}>{r.map(word)}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ================================================================ 0 · hook — OLD ANDROID */
const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.desk + 0.08) return null;
  const slam = eOut(ramp(t, A.hook, A.hook + 0.32));
  const split = eIn(ramp(t, A.desk - 0.36, A.desk - 0.02));
  const outl = eOut(ramp(t, A.hook + 0.02, A.hook + 0.42));
  const push = lerp(1, 2.4, eIn(ramp(t, A.desk - 0.34, A.desk + 0.02)));
  const ev = ramp(t, A.hook + 0.34, A.hook + 0.64);
  const type: React.CSSProperties = { fontFamily: DISPLAY, fontWeight: 800, fontSize: 176, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink, whiteSpace: "nowrap" };
  return (
    <div style={{ ...fill }}>
      {/* the phone, in outline, behind the type */}
      <div
        style={{
          ...abs({ left: 404, top: 622, width: 392, height: 726 }),
          borderRadius: 52,
          border: `4px solid ${C.ink}`,
          opacity: 0.14 * outl * (1 - ramp(t, A.desk - 0.2, A.desk)),
          transform: `rotate(-7deg) scale(${push})`,
          transformOrigin: "50% 45%",
        }}
      >
        <div style={{ ...abs({ left: 148, top: 20, width: 124, height: 12 }), borderRadius: 6, background: C.ink }} />
        <div style={{ ...abs({ left: 96, top: 176, width: 228, height: 4 }), background: C.ink }} />
        <div style={{ ...abs({ left: 96, top: 214, width: 160, height: 4 }), background: C.ink }} />
      </div>

      <div style={{ transform: `scale(${lerp(1.06, 1, slam)}) skewX(${lerp(-3, 0, slam)}deg)`, transformOrigin: "12% 55%", opacity: clamp(0.55 + 0.7 * slam) * (1 - 0.85 * split) }}>
        <div style={{ ...type, ...abs({ left: 90, top: 640 }), transform: `translateY(${-300 * split}px)` }}>OLD</div>
        <div style={{ ...type, ...abs({ left: 90, top: 816 }), transform: `translateY(${330 * split}px)` }}>ANDROID</div>
      </div>

      <Rule x={90} y={1032} w={900} />

      {/* battery evidence */}
      <div style={{ ...abs({ left: 90, top: 1086 }), transform: `translateY(${(1 - eOut(ev)) * 16}px)`, opacity: clamp(ev * 3) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ position: "relative", width: 118, height: 52, border: `3px solid ${C.ink}`, borderRadius: 8, opacity: 0.65 }}>
            <div style={{ ...abs({ left: 5, top: 5, bottom: 5, width: 9 }), background: C.peach, borderRadius: 3 }} />
            <div style={{ ...abs({ right: -11, top: 16, width: 8, height: 18 }), background: C.ink, borderRadius: 3, opacity: 0.65 }} />
          </div>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, letterSpacing: "-0.03em", color: C.ink }}>12%</span>
          <span style={{ fontFamily: MONO, fontSize: 26, color: C.sub, letterSpacing: "0.1em" }}>battery</span>
        </div>
        <div style={{ marginTop: 22, fontFamily: MONO, fontSize: 26, letterSpacing: "0.16em", color: C.sub }}>STILL WORKS</div>
      </div>

      <Mono x={996} y={700} s={24} ls={0.2} o={clamp(ramp(t, A.hook + 0.2, A.hook + 0.5))}>
        <span style={{ display: "inline-block", transform: "rotate(90deg)", transformOrigin: "0 0" }}>2016 · still boots</span>
      </Mono>
    </div>
  );
};

/* ================================================================ 1 · desk — DESK PANEL */
const Desk: React.FC<{ t: number }> = ({ t }) => {
  const type = clamp(ramp(t, A.desk + 0.02, A.desk + 0.24) * 2); // lands with the page, never over the hook's type
  const draw = eOut(ramp(t, A.desk + 0.34, A.desk + 0.9));
  const chip = eBack(ramp(t, A.desk + 0.12, A.desk + 0.42));
  const spec = clamp(ramp(t, A.desk + 0.7, A.desk + 0.98) * 2);
  return (
    <Pane t={t} enter={[A.desk - 0.42, A.desk + 0.02]} exit={[A.name - 0.42, A.name - 0.02]} move="rise">
      <div style={{ opacity: type }}>
        <div style={{ ...abs({ left: 90, top: 634 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink }}>DESK</div>
        <div style={{ ...abs({ left: 90, top: 794 }), display: "flex", alignItems: "flex-end", gap: 24 }}>
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink }}>PANEL</span>
          <span style={{ transform: `scale(${chip})`, transformOrigin: "0 100%", marginBottom: 24, display: "inline-flex", alignItems: "center", background: C.peach, borderRadius: 40, padding: "12px 26px", fontFamily: DISPLAY, fontWeight: 700, fontSize: 30, color: C.ink, whiteSpace: "nowrap", opacity: clamp(chip * 2) }}>for your computer</span>
        </div>
      </div>

      {/* line-art monitor drawing under the type */}
      <div style={{ ...abs({ left: 150, top: 1032 }), width: 780, height: 360 }}>
        <svg width={780} height={360} viewBox="0 0 780 360" style={{ position: "absolute", left: 0, top: 0 }}>
          <rect x="4" y="4" width="772" height="286" rx="18" fill="none" stroke={C.ink} strokeWidth={4} strokeDasharray="2200" strokeDashoffset={2200 * (1 - draw)} opacity={0.55} />
          <rect x="28" y="28" width="724" height="238" rx="8" fill="none" stroke={C.peachLn} strokeWidth={2.5} strokeDasharray="2000" strokeDashoffset={2000 * (1 - draw)} opacity={0.5} />
          <path d="M352 290 L352 326 M428 290 L428 326" stroke={C.ink} strokeWidth={4} strokeDasharray="40" strokeDashoffset={40 * (1 - eOut(ramp(t, A.desk + 0.56, A.desk + 0.76)))} opacity={0.55} />
          <path d="M256 336 L524 336" stroke={C.ink} strokeWidth={5} strokeLinecap="round" strokeDasharray="270" strokeDashoffset={270 * (1 - eOut(ramp(t, A.desk + 0.66, A.desk + 0.92)))} opacity={0.55} />
        </svg>
        <div style={{ ...abs({ left: 46, top: 44, width: 688 }), opacity: draw }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 88, letterSpacing: "-0.05em", color: C.ink }}>21:17</span>
            <span style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.14em", color: C.sub }}>desk panel</span>
            <span style={{ marginLeft: "auto", width: 12, height: 12, background: C.peach, borderRadius: 2 }} />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 26 }}>
            <div style={{ height: 44, flex: 2, background: "rgba(20,20,22,.06)", borderRadius: 6 }} />
            <div style={{ height: 44, flex: 1, background: "rgba(20,20,22,.06)", borderRadius: 6 }} />
            <div style={{ height: 44, flex: 1, background: PGRAD, borderRadius: 6, opacity: 0.55 }} />
          </div>
        </div>
      </div>

      <div style={{ ...abs({ left: 0, right: 0, top: 1450 }), textAlign: "center", opacity: spec, transform: `translateY(${(1 - spec) * 12}px)` }}>
        <span style={{ fontFamily: MONO, fontSize: 26, letterSpacing: "0.14em", color: C.sub }}>
          phone <span style={{ color: C.peachInk }}>→</span> monitor <span style={{ opacity: 0.4 }}>·</span> USB-C
        </span>
      </div>
    </Pane>
  );
};

/* ================================================================ 2 · name — the salmon poster */
const Name: React.FC<{ t: number }> = ({ t }) => {
  const enter: [number, number] = [A.name - 0.42, A.name + 0.02];
  const foldA = A.show - 0.5;
  const foldB = A.show - 0.06;
  if (t < enter[0] - 0.02 || t > foldB + 0.02) return null;
  const pin = eOut(ramp(t, enter[0], enter[1]));
  const fold = eIn(ramp(t, foldA, foldB));
  const extra = clamp(ramp(t, A.name - 0.06, A.name + 0.16) * 2.5); // the name only arrives once the sheet has landed
  const slam = eOut(ramp(t, A.name - 0.04, A.name + 0.3));
  const boxP = eBack(ramp(t, A.name + 0.32, A.name + 0.6));
  const stamp = eBack(ramp(t, A.free - 0.02, A.free + 0.24));
  const gone = 1 - ramp(t, foldA + 0.02, foldA + 0.24); // content leaves as the sheet starts to compress (no smear)
  return (
    <div style={{ ...fill, transform: `translateY(${(1 - pin) * OUT + 1000 * fold}px) scaleY(${lerp(1, 0.05, fold)})`, transformOrigin: "50% 100%" }}>
      <div style={{ ...fill, background: SALMON_BG }} />
      {/* the grid is only printed while the sheet is dead still: any transform on it bands under the blur */}
      <div style={{ ...fill, ...SALMON_GRID, opacity: pin > 0.995 && fold < 0.002 ? 0.85 : 0 }} />

      <div style={{ ...fill, opacity: extra * gone }}>
        <Mono x={110} y={598} s={24} c={C.peachD} ls={0.18}>
          THE APP · v0.9
        </Mono>
        <Rule x={110} y={642} w={860} c={C.ink} o={0.18} />

        <div style={{ ...abs({ left: 110, top: 684 }), transform: `scale(${lerp(1.26, 1, slam)})`, transformOrigin: "0 50%" }}>
          <div style={{ position: "relative", padding: "0 12px" }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 172, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink }}>PhoneBox</div>
            <div style={{ ...fill, inset: -24, border: `5px solid ${C.ink}`, opacity: boxP, transform: `scale(${lerp(1.05, 1, eOut(clamp(boxP)))})` }}>
              <Ticks s={18} off={-16} color={C.ink} k={eBack(clamp(boxP))} />
            </div>
          </div>
        </div>

        <Mono x={110} y={892} s={26} c={C.peachD} ls={0.14}>
          rev 0.9 · 4,472 ★
        </Mono>

        <div style={{ ...abs({ left: 618, top: 972 }), transform: `rotate(-8deg) scale(${stamp})`, opacity: clamp(stamp * 2), transformOrigin: "50% 50%" }}>
          <div style={{ position: "relative", background: "#FFFDFB", border: `3px solid ${C.ink}`, borderRadius: 10, padding: "14px 30px 18px", boxShadow: "0 16px 30px -14px rgba(120,50,20,.45)" }}>
            <Ticks s={12} off={-10} color={C.ink} k={1} />
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 52, letterSpacing: "-0.03em", lineHeight: 1, color: C.ink }}>FREE / MIT</div>
            <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.2em", color: C.peachD, marginTop: 8 }}>NO ACCOUNT</div>
          </div>
        </div>

        {/* the name repeated, as a printed band under the poster */}
        <div style={{ ...abs({ left: -80, right: -80, top: 1152 }), transform: "rotate(-6deg)", opacity: 0.2 }}>
          {[0, 1, 2, 3].map((r) => (
            <div key={r} style={{ display: "flex", gap: 44, height: 86, alignItems: "center", justifyContent: "center" }}>
              {[0, 1, 2, 3].map((c) => (
                <span key={c} style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, letterSpacing: "-0.04em", color: "#6B2C14", whiteSpace: "nowrap" }}>
                  PhoneBox
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 3 · show — the four widgets */
const ROWS = [
  { n: "01", label: "CPU", mono: "load · 8 cores", file: "cpu.tsx", at: A.cpu },
  { n: "02", label: "MUSIC", mono: "now playing", file: "music.tsx", at: A.music },
  { n: "03", label: "WEATHER", mono: "local forecast", file: "weather.tsx", at: A.weather },
  { n: "04", label: "SESSIONS", mono: "claude code", file: "sessions.tsx", at: A.sessions },
];
const AT = [A.cpu, A.music, A.weather, A.sessions];

const CpuArt: React.FC<{ t: number }> = ({ t }) => {
  const p = eOut(ramp(t, AT[0] - 0.2, AT[0] + 0.4));
  const pts = [[0, 130], [46, 104], [92, 118], [138, 78], [184, 96], [230, 58], [276, 70], [322, 34], [368, 22]];
  return (
    <>
      <Mono x={26} y={22} s={22} ls={0.16}>
        LOAD
      </Mono>
      <div style={{ ...abs({ left: 22, top: 48 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 104, letterSpacing: "-0.05em", lineHeight: 1, color: C.ink }}>
        42<span style={{ fontSize: 44 }}>%</span>
      </div>
      <svg width={384} height={170} viewBox="0 0 384 170" style={{ position: "absolute", left: 26, top: 196 }}>
        <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={C.peachInk} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={700} strokeDashoffset={700 * (1 - p)} />
        <circle cx={368} cy={22} r={7} fill={C.peach} opacity={p} />
      </svg>
      <Mono x={26} y={382} s={22} ls={0.1}>
        8 cores · 3.2 GHZ
      </Mono>
    </>
  );
};

const MusicArt: React.FC<{ t: number }> = ({ t }) => {
  const on = eOut(ramp(t, AT[1] - 0.2, AT[1] + 0.2));
  const bars = [0.4, 0.72, 0.52, 0.9, 0.66, 0.34, 0.78, 0.5, 0.62];
  return (
    <>
      <div style={{ ...abs({ left: 26, top: 26, width: 130, height: 130 }), borderRadius: 18, background: "linear-gradient(160deg,#F6C6AB,#E48F69)", display: "grid", placeItems: "center", transform: `scale(${0.86 + 0.14 * on})`, boxShadow: "0 16px 30px -16px rgba(151,83,60,.55)" }}>
        <Play size={46} />
      </div>
      <div style={{ ...abs({ left: 178, top: 52 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, letterSpacing: "-0.03em", color: C.ink }}>Keep it</div>
      <div style={{ ...abs({ left: 178, top: 102 }), fontFamily: MONO, fontSize: 22, letterSpacing: "0.1em", color: C.sub }}>local library</div>
      <div style={{ ...abs({ left: 26, top: 200, right: 26 }), height: 150, display: "flex", alignItems: "flex-end", gap: 10 }}>
        {bars.map((h, k) => (
          <div key={k} style={{ flex: 1, height: (18 + h * 120) * (0.55 + 0.45 * Math.sin(t * 5 + k * 0.7)), background: k === 3 ? C.peach : "#E9E5DF", borderRadius: 5 }} />
        ))}
      </div>
      <Mono x={26} y={384} s={22} ls={0.1}>
        now playing · 1 track
      </Mono>
    </>
  );
};

const WeatherArt: React.FC<{ t: number }> = ({ t }) => {
  const on = eOut(ramp(t, AT[2] - 0.2, AT[2] + 0.3));
  return (
    <>
      <div style={{ ...abs({ left: 22, top: 30 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 118, letterSpacing: "-0.05em", lineHeight: 1, color: C.ink }}>24°</div>
      <svg width={150} height={150} viewBox="0 0 150 150" style={{ position: "absolute", left: 250, top: 26 }}>
        <circle cx={75} cy={75} r={34} fill={C.peach} opacity={on} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={75 + Math.cos(a) * 46} y1={75 + Math.sin(a) * 46} x2={75 + Math.cos(a) * 60} y2={75 + Math.sin(a) * 60} stroke={C.peachLn} strokeWidth={5} strokeLinecap="round" opacity={on} />;
        })}
      </svg>
      <Mono x={26} y={166} s={24} ls={0.1} c={C.peachD}>
        mostly clear
      </Mono>
      <div style={{ ...abs({ left: 26, top: 216, right: 26 }) }}>
        {["home", "desk"].map((n, k) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, height: 62, borderTop: k === 0 ? "none" : "2px solid #F1EDE8", opacity: 1 - k * 0.35 }}>
            <span style={{ width: 10, height: 10, background: k === 0 ? C.peach : C.lead, borderRadius: 5 }} />
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub, letterSpacing: "0.08em" }}>{n}</span>
            <span style={{ marginLeft: "auto", fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, color: C.ink }}>{k === 0 ? "24°" : "19°"}</span>
          </div>
        ))}
      </div>
      <Mono x={26} y={390} s={22} ls={0.1}>
        forecast · 2 places
      </Mono>
    </>
  );
};

const SessionsArt: React.FC<{ t: number }> = ({ t }) => {
  const on = eOut(ramp(t, AT[3] - 0.2, AT[3] + 0.3));
  const rows: [string, string, string][] = [["frontend", "running", C.peach], ["api", "waiting", C.peach], ["docs", "done", C.green]];
  return (
    <>
      <div style={{ ...abs({ left: 26, top: 26 }), opacity: on }}>
        <ClaudeMark size={40} />
      </div>
      <Mono x={82} y={36} s={24} ls={0.12} c={C.ink}>
        CLAUDE CODE
      </Mono>
      <div style={{ ...abs({ left: 26, top: 110, right: 26 }) }}>
        {rows.map(([n, st, dot], k) => {
          const p = eOut(ramp(t, AT[3] + k * 0.08, AT[3] + 0.28 + k * 0.08));
          return (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, height: 74, borderBottom: "2px solid #F1EDE8", opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
              <span style={{ width: 12, height: 12, borderRadius: 6, background: dot }} />
              <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 30, letterSpacing: "-0.02em", color: C.ink }}>{n}</span>
              <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 21, letterSpacing: "0.08em", color: C.sub }}>{st}</span>
            </div>
          );
        })}
      </div>
      <Mono x={26} y={392} s={22} ls={0.1}>
        3 sessions · 1 phone
      </Mono>
    </>
  );
};
const ART: React.FC<{ t: number }>[] = [CpuArt, MusicArt, WeatherArt, SessionsArt];

const Show: React.FC<{ t: number }> = ({ t }) => {
  const card = eOut(ramp(t, A.show - 0.42, A.show - 0.1));
  const page = clamp(ramp(t, A.show - 0.86, A.show - 0.54) * 2);
  let act = -1;
  for (let i = 0; i < AT.length; i++) if (t >= AT[i] - (i === 0 ? 0.56 : 0.02)) act = i; // matches the art below
  return (
    <Pane t={t} enter={[A.show - 1.0, A.show - 0.52]} exit={[A.buzz - 0.44, A.buzz - 0.02]} move="whipL">
      <Rule x={80} y={650} w={920} o={0.14 * page} />
      <div style={{ ...abs({ left: 508, top: 676, width: 2, height: 700 }), background: C.ink, opacity: 0.08 * page }} />

      {/* left column: the four words, printed faintly, inked as they are spoken */}
      {ROWS.map((r, i) => {
        const on = clamp(ramp(t, r.at - 0.02, r.at + 0.2));
        const land = eOut(ramp(t, A.show - 0.84 + i * 0.06, A.show - 0.54 + i * 0.06));
        return (
          <div key={r.n} style={{ ...abs({ left: 80, top: 690 + i * 178, width: 400 }), opacity: land, transform: `translateY(${(1 - land) * 22}px)` }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <span style={{ fontFamily: MONO, fontSize: 26, letterSpacing: "0.1em", color: mix(C.lead, C.peachInk, on) }}>{r.n}</span>
              <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 74, letterSpacing: "-0.045em", lineHeight: 1, color: mix(C.lead, C.ink, on), opacity: 0.55 + 0.45 * on }}>{r.label}</span>
            </div>
            <div style={{ marginTop: 12, height: 4, width: 290 * on, background: C.peach }} />
            <div style={{ marginTop: 12, fontFamily: MONO, fontSize: 22, letterSpacing: "0.1em", color: C.sub, opacity: on }}>{r.mono}</div>
          </div>
        );
      })}

      {/* right column: one real widget card, the art swapping per word */}
      <div style={{ ...abs({ left: 552, top: 676 }), transform: `translateY(${(1 - card) * 60}px)`, opacity: clamp(card * 2) }}>
        <Card w={460} h={570}>
          <Bar title={<span style={{ fontFamily: MONO, fontSize: 26, color: "#3A3833" }}>{act >= 0 ? ROWS[act].file : "phone.tsx"}</span>} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 84, bottom: 0, overflow: "hidden" }}>
            {ART.map((Art, i) => {
              const inn = eOut(ramp(t, AT[i] - (i === 0 ? 0.56 : 0.02), AT[i] + (i === 0 ? 0.02 : 0.2))); // the first art rides in with the card
              const out = i < 3 ? eIn(ramp(t, AT[i + 1] - 0.12, AT[i + 1] + 0.02)) : 0; // out finishes as the next lands: never two arts at once
              if (inn <= 0.001 || out >= 0.999) return null;
              return (
                <div key={i} style={{ ...fill, transform: `translateY(${(1 - inn) * 46 - out * 56}px)`, opacity: clamp(inn * 2.5) * (1 - out) }}>
                  <Art t={t} />
                </div>
              );
            })}
          </div>
        </Card>
        <div style={{ ...abs({ left: 0, right: 0, top: 592 }), display: "flex", alignItems: "center", gap: 12 }}>
          <Tag text="example data" size={22} />
          <span style={{ fontFamily: MONO, fontSize: 21, color: C.lead, letterSpacing: "0.08em" }}>four of dozens</span>
        </div>
      </div>

      <div style={{ ...abs({ left: 80, top: 1444 }), display: "flex", alignItems: "center", gap: 14, opacity: clamp(ramp(t, A.show + 0.1, A.show + 0.4)) }}>
        <span style={{ width: 12, height: 12, background: C.peach }} />
        <span style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.14em", color: C.sub }}>every tile is a widget</span>
      </div>
    </Pane>
  );
};

/* ================================================================ 4 · buzz — the dark page */
const Buzz: React.FC<{ t: number }> = ({ t }) => {
  const enter: [number, number] = [A.buzz - 0.44, A.buzz - 0.01];
  const beat = ws(43); // "buzzes."
  if (t < enter[0] - 0.02 || t > A.quota + 0.04) return null;
  const pin = eOut(ramp(t, enter[0], enter[1]));
  // the dark sheet is opaque as soon as it enters (it is a page, not a wash); it lifts on darkW's tail
  const on = clamp(clamp(ramp(t, enter[0], enter[0] + 0.1) * 3) * (1 - ramp(t, A.quota - 0.16, A.quota - 0.02)));
  const slam = eOut(ramp(t, beat - 0.03, beat + 0.18));
  const vis = clamp(ramp(t, beat - 0.02, beat + 0.08) * 3);
  const shrink = lerp(1, 0.66, eOut(ramp(t, beat - 0.04, beat + 0.16)));
  const lift = lerp(0, -118, eOut(ramp(t, beat - 0.04, beat + 0.16)));
  const pulse = 1 + Math.sin(t * 11) * 0.012;
  const rings = [0, 1, 2].map((k) => ((t - A.buzz) * 0.62 + k / 3) % 1);
  return (
    <div style={{ ...fill, transform: `translateX(${(1 - pin) * OUT}px)`, opacity: on }}>
      <div style={{ ...fill, overflow: "hidden" }}>
        <DarkBg t={t} />
      </div>
      <div style={{ ...fill, opacity: 0.55 }}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {rings.map((ph, k) => (
            <ellipse key={k} cx={540} cy={934 + lift} rx={(150 + ph * 340) * 1.3 * shrink} ry={(150 + ph * 340) * shrink} fill="none" stroke={C.peach} strokeWidth={3.5 - k} opacity={(1 - ph) * 0.6} />
          ))}
        </svg>
      </div>

      <div style={{ ...abs({ left: 0, right: 0, top: 604 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.34em", color: "rgba(245,239,234,.55)" }}>CLAUDE CODE</div>

      {/* the phone, drawn in outline */}
      <div style={{ ...abs({ left: 380, top: 664 + lift }), width: 320, height: 560, transform: `scale(${shrink * pulse})`, transformOrigin: "50% 0%" }}>
        <div style={{ ...fill, border: "3px solid rgba(245,239,234,.42)", borderRadius: 44 }} />
        <div style={{ ...abs({ left: 128, top: 18, width: 64, height: 9 }), borderRadius: 5, background: "rgba(245,239,234,.3)" }} />
        <div style={{ ...abs({ left: "50%", top: "50%" }), width: 18, height: 18, marginLeft: -9, marginTop: -9, borderRadius: 9, background: C.peach, boxShadow: "0 0 26px rgba(244,168,132,.8)" }} />
      </div>

      <div style={{ ...abs({ left: 0, right: 0, top: 1246 }), textAlign: "center", opacity: vis, transform: `scale(${lerp(1.7, 1, slam)})` }}>
        <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 196, letterSpacing: "-0.06em", lineHeight: 1, color: C.cream }}>BUZZ</span>
        <span style={{ display: "inline-block", width: 38, height: 38, background: C.peach, marginLeft: 10 }} />
      </div>

      <div style={{ ...abs({ left: 0, right: 0, top: 1510 }), textAlign: "center" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 26, letterSpacing: "0.2em", color: "rgba(245,239,234,.6)" }}>
          <span style={{ width: 12, height: 12, borderRadius: 6, background: C.peach, opacity: 0.55 + 0.45 * Math.sin(t * 6) }} />
          waiting
        </span>
      </div>
    </div>
  );
};

/* ================================================================ 5 · quota — 32 · 42 · 5, then the forecast */
const QUOTAS = [
  { v: 32, label: "session", x: 90 },
  { v: 42, label: "weekly", x: 396 },
  { v: 5, label: "today", x: 702 },
];
const Quota: React.FC<{ t: number }> = ({ t }) => {
  const frame = eOut(ramp(t, A.quota + 0.34, A.quota + 0.64)); // the chart frame is set while the limits are read
  const chart = eOut(ramp(t, ws(50) - 0.06, ws(50) + 0.34)); // the burn rate draws on "with a burn rate"
  const stamp = eBack(ramp(t, ws(54) - 0.04, ws(54) + 0.2));
  const pts = [[0, 168], [110, 150], [220, 158], [330, 116], [440, 130], [550, 92], [660, 100], [770, 58], [858, 44]];
  return (
    <Pane t={t} enter={[A.quota - 0.44, A.quota - 0.02]} exit={[A.widgets - 0.44, A.widgets - 0.02]} move="rise">
      {QUOTAS.map((q, i) => {
        const at = A.quota + 0.1 + i * 0.1;
        const n = Math.round(q.v * eOut(ramp(t, at, at + 0.4)));
        return (
          <div key={q.label} style={{ ...abs({ left: q.x, top: 646 }) }}>
            <div style={{ display: "flex", alignItems: "flex-start" }}>
              <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 196, letterSpacing: "-0.06em", lineHeight: 0.9, color: C.ink }}>{n}</span>
              <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 56, color: C.ink, marginTop: 18 }}>%</span>
            </div>
            <div style={{ marginTop: 24, width: 250, height: 8, background: "rgba(20,20,22,.09)", borderRadius: 4 }}>
              <div style={{ height: 8, width: 2.5 * n, background: C.peach, borderRadius: 4 }} />
            </div>
            <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 10, height: 10, background: C.peach, borderRadius: 2 }} />
              <span style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.16em", color: C.sub }}>{q.label}</span>
            </div>
          </div>
        );
      })}

      <div style={{ ...abs({ left: 60, top: 946 }), transform: `translateY(${(1 - frame) * 120}px)`, opacity: clamp(frame * 2) }}>
        <Card w={960} h={276}>
          <div style={{ ...abs({ left: 34, top: 22 }) }}>
            <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.sub, opacity: 1 - chart }}>CLAUDE LIMITS · % / DAY</span>
            <span style={{ ...abs({ left: 0, top: 0 }), fontFamily: MONO, fontSize: 22, letterSpacing: "0.16em", color: C.sub, opacity: chart }}>BURN RATE · FORECAST</span>
          </div>
          <svg width={892} height={190} viewBox="0 0 892 190" style={{ position: "absolute", left: 34, top: 58 }}>
            {[34, 78, 122].map((y) => (
              <line key={y} x1={0} y1={y} x2={892} y2={y} stroke="rgba(20,20,22,.06)" strokeWidth={2} />
            ))}
            <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1100} strokeDashoffset={1100 * (1 - chart)} />
            <line x1={858} y1={44} x2={892} y2={22} stroke={C.peachLn} strokeWidth={3.5} strokeDasharray="6 8" opacity={chart} />
            <circle cx={858} cy={44} r={7} fill={C.peach} opacity={chart} />
            <line x1={0} y1={180} x2={892} y2={180} stroke="rgba(20,20,22,.1)" strokeWidth={2} />
          </svg>
          <div style={{ ...abs({ left: 34, bottom: 18 }), display: "flex", width: 892, justifyContent: "space-between", fontFamily: MONO, fontSize: 21, color: C.lead, letterSpacing: "0.1em" }}>
            <span>now</span>
            <span style={{ opacity: 0.6 }}>projection</span>
            <span>+5h</span>
          </div>
        </Card>
      </div>

      <div style={{ ...abs({ left: 556, top: 1206 }), transform: `rotate(-4deg) scale(${stamp})`, transformOrigin: "50% 50%", opacity: clamp(stamp * 2) }}>
        <div style={{ position: "relative", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 18, padding: "16px 30px 20px", boxShadow: "0 22px 40px -18px rgba(151,83,60,.55)" }}>
          <Ticks s={14} off={-11} k={eBack(clamp(stamp))} />
          <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.18em", color: C.peachD }}>FULL IN</div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 72, letterSpacing: "-0.05em", lineHeight: 1, color: C.ink }}>1d 5h</div>
        </div>
      </div>
    </Pane>
  );
};

/* ================================================================ 6 · widgets / usb / cloud — the checklist page */
const CHECK = [
  { n: "01", big: "dozens of widgets", mono: "home · quotas · sessions · now playing", at: A.widgets, tick: ws(57) },
  { n: "02", big: "USB or Wi-Fi", mono: "cable, or paired over the network", at: A.usb, tick: ws(60) },
  { n: "03", big: "no cloud", mono: "no account · nothing leaves your desk", at: A.cloud, tick: ws(62) },
];
const Widgets: React.FC<{ t: number }> = ({ t }) => {
  const stamp = eBack(ramp(t, ws(62) + 0.1, ws(62) + 0.38));
  return (
    <Pane t={t} enter={[A.widgets - 0.44, A.widgets + 0.01]} exit={[A.os - 0.42, A.os - 0.01]} move="rise">
      <Rule x={80} y={640} w={920} o={0.14} />
      {CHECK.map((r, i) => {
        // printed faintly from the page's arrival, inked + ticked on its word
        const ink = eOut(ramp(t, r.at - 0.02, r.at + 0.26));
        const tick = eBack(ramp(t, r.tick - 0.02, r.tick + 0.2));
        return (
          <div key={r.n} style={{ ...abs({ left: 80, top: 726 + i * 258, width: 920 }), opacity: 0.42 + 0.58 * ink, transform: `translateY(${(1 - ink) * 8}px)` }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
              <span style={{ fontFamily: MONO, fontSize: 26, color: mix(C.lead, C.peachInk, ink), letterSpacing: "0.1em" }}>{r.n}</span>
              <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 92, letterSpacing: "-0.045em", lineHeight: 1, color: mix(C.lead, C.ink, ink) }}>{r.big}</span>
              <span style={{ marginLeft: "auto", transform: `scale(${tick})`, color: C.green, fontFamily: DISPLAY, fontWeight: 800, fontSize: 52, lineHeight: 1 }}>✓</span>
            </div>
            <div style={{ marginTop: 14, fontFamily: MONO, fontSize: 22, letterSpacing: "0.1em", color: C.sub, opacity: ink }}>{r.mono}</div>
            <Rule x={0} y={184} w={920} o={0.1} />
          </div>
        );
      })}

      <div style={{ ...abs({ left: 512, top: 1462 }), transform: `rotate(-6deg) scale(${stamp})`, opacity: clamp(stamp * 2), transformOrigin: "50% 50%" }}>
        <div style={{ border: `4px solid ${C.peachD}`, borderRadius: 8, padding: "14px 32px 20px" }}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 58, letterSpacing: "-0.02em", color: C.peachD }}>LOCAL ONLY</div>
        </div>
      </div>
    </Pane>
  );
};

/* ================================================================ 7 · os — the type tower */
const OSES = [
  { name: "WINDOWS", at: ws(65) },
  { name: "MAC", at: ws(66) },
  { name: "LINUX", at: ws(68) },
];
const Os: React.FC<{ t: number }> = ({ t }) => {
  const foot = clamp(ramp(t, ws(65) + 0.1, ws(65) + 0.4));
  return (
    <Pane t={t} enter={[A.os - 0.42, A.os + 0.01]} exit={[A.cta - 0.42, A.cta - 0.02]} move="whipL">
      <Rule x={80} y={640} w={920} o={0.14} />
      {OSES.map((o, i) => {
        const land = eOut(ramp(t, o.at - 0.16, o.at + 0.02));
        const tick = eBack(ramp(t, o.at + 0.02, o.at + 0.22));
        return (
          <div key={o.name} style={{ ...abs({ left: 80, top: 690 + i * 202, width: 920 }), opacity: 0.44 + 0.56 * land, transform: `translateY(${(1 - land) * 10}px)` }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
              <span style={{ fontFamily: MONO, fontSize: 24, color: C.lead, letterSpacing: "0.1em" }}>{`0${i + 1}`}</span>
              <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 118, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink }}>{o.name}</span>
              <span style={{ marginLeft: "auto", transform: `scale(${tick})`, color: C.green, fontFamily: DISPLAY, fontWeight: 800, fontSize: 50, lineHeight: 1 }}>✓</span>
            </div>
            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 54, height: 3, background: C.peach, opacity: land }} />
              <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.12em", color: C.sub }}>native agent</span>
            </div>
            <Rule x={0} y={168} w={920} o={0.1} />
          </div>
        );
      })}
      <div style={{ ...abs({ left: 0, right: 0, top: 1352 }), textAlign: "center", opacity: foot, transform: `translateY(${(1 - foot) * 14}px)` }}>
        <span style={{ fontFamily: MONO, fontSize: 26, letterSpacing: "0.14em", color: C.sub }}>
          + an android 5+ phone <span style={{ opacity: 0.4 }}>·</span> USB or paired Wi-Fi
        </span>
      </div>
    </Pane>
  );
};

/* ================================================================ assemble */
const CAM: CamKey[] = [
  [0, 1.05, 0, 8],
  [A.desk, 1.0, 0, -4],
  [A.name, 1.03, 0, 0],
  [A.free, 1.01, 0, 2],
  [A.show, 1.0, 0, -6],
  [A.cpu, 1.02, 0, -2],
  [A.sessions, 1.0, 0, 2],
  [A.buzz, 1.04, 0, 0],
  [A.quota, 1.0, 0, -4],
  [ws(50), 1.02, 0, 0],
  [A.widgets, 1.0, 0, -2],
  [A.os, 1.02, 0, 2],
  [A.cta, 1.0, 0, 0],
  [A.slam, 1.015, 0, 0],
  [A.end, 1.0, 0, -10],
];

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME_B} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta - 0.1, text: "● recreated demo · not affiliated with PhoneBox" }} />
          <Title t={t} />
        </>
      }
    >
      <Hook t={t} />
      <Desk t={t} />
      <Show t={t} />
      <Name t={t} />
      <Buzz t={t} />
      <Wipe t={t} a={A.quota - 0.36} b={A.quota - 0.02} />
      <Quota t={t} />
      <Widgets t={t} />
      <Os t={t} />
      <KeywordCta t={t} keyword="PHONE" a={A.cta - 0.34} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </Stage>
  );
};

export const PhoneBoxB: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={{ file: BED_B.file, vol: BED_B.vol }} cues={cuesB()} />
  </AbsoluteFill>
);
