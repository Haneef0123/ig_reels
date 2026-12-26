import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { C, DISPLAY, FPS, HEADER, MONO, abs, clamp, eBack, eInOut, eOut, fill, lerp, mix, ramp } from "./lib";
import type { Word } from "./timing";
import { Pill, Ticks } from "./ui";

/**
 * The haneefbuilds frame, shared by every reel: two-tone headline, fixed chrome (header, tag row, status pill, footer),
 * paper stage with a camera, the salmon diagonal wipe, and the audio bed + SFX cue sheet.
 * A reel supplies its words, headline blocks/marks, chrome list, theme weights, camera keys, scenes and cues.
 */

export type Mark = { a: number; b: number; k: "chip" | "box" };
/** 0 = paper; returns 0..1 for how far the frame has turned full-salmon or full-dark at time t. */
export type ThemeW = (t: number) => number;
export type ChromeRow = [at: number, tag: string, pill: string, ok: boolean];
export type Cue = { t: number; sfx: string; vol: number; len?: number };
export type CamKey = [t: number, scale: number, dx: number, dy: number];

/* ---------------------------------------------------------------- headline */
/** Two lines of ~940 px: size steps down with the phrase's length (house rule: 2 lines max). */
const blockSize = (words: Word[], a: number, b: number, max = 98) => {
  const len = words.slice(a, b).map((w) => w.w).join(" ").length;
  // a phrase that fits on ONE line at `max` may grow (height is then a single line); anything that needs two lines
  // is capped at 104 px so it still clears the 240 px headline box. Width estimate: 0.5 em per glyph + 0.26 em per gap.
  const gaps = words.slice(a, b).length - 1;
  const oneLine = len * 0.5 * max + gaps * 0.26 * max <= 900;
  let size = Math.round(clamp(3240 / len, 64, Math.min(max, oneLine ? 150 : 104)));
  // The box is only 240 px tall and the header sits just above it, so a phrase that wraps to three lines at a big
  // size would run into it: estimate the wrap (0.58 em per glyph, 920 px of room) and step down until it fits.
  const lines = (s: number) => {
    const avail = 920;
    const gap = 0.26 * s;
    let cur = 0;
    let n = 1;
    words.slice(a, b).forEach((w, i) => {
      const ww = w.w.length * 0.58 * s;
      if (i === 0) cur = ww;
      else if (cur + gap + ww > avail) {
        n++;
        cur = ww;
      } else cur += gap + ww;
    });
    return n;
  };
  while (size > 60 && lines(size) * size * 1.08 > 236) size -= 2;
  return size;
};

export const Headline: React.FC<{ t: number; words: Word[]; blocks: number[]; marks: Mark[]; keys: Set<number>; salmon: ThemeW; dark: ThemeW; max?: number }> = ({ t, words, blocks, marks, keys, salmon, dark, max = 98 }) => {
  const sal = salmon(t);
  const drk = dark(t);
  const lead = drk > 0 ? mix(C.lead, "#9A948B", drk) : mix(C.lead, C.peachD, sal);
  const ink = mix(C.ink, C.cream, drk);
  const markOf = (i: number) => marks.find((m) => i >= m.a && i <= m.b);
  return (
    <>
      {blocks.map((a, k) => {
        const b = k + 1 < blocks.length ? blocks[k + 1] : words.length;
        const start = a === 0 ? -1 : words[a].start - 0.06; // block 1 is sharp on frame 0: it is the cover
        const next = k + 1 < blocks.length ? words[blocks[k + 1]].start : 1e9;
        if (t < start || t > next + 0.06) return null;
        const out = ramp(t, next - 0.1, next + 0.05);
        const size = blockSize(words, a, b, max);
        const runs: number[][] = [];
        for (let i = a; i < b; i++) {
          const m = markOf(i);
          if (m && i > m.a && runs.length) runs[runs.length - 1].push(i);
          else runs.push([i]);
        }
        const word = (i: number) => {
          const w = words[i];
          const p = a === 0 || w.start < 0.06 ? 1 : ramp(t, w.start - 0.05, w.start + 0.17); // block 1 (the cover) and frame 0 are sharp
          const strong = !!markOf(i) || keys.has(i);
          return (
            <span key={i} style={{ display: "inline-block", fontWeight: strong ? 800 : 600, color: strong ? ink : lead, opacity: clamp(p * 1.6), filter: `blur(${(1 - eOut(p)) * 14}px)`, transform: `translateY(${(1 - eOut(p)) * 10}px)` }}>
              {w.w}
            </span>
          );
        };
        return (
          <div key={a} style={{ ...abs({ left: 70, right: 70, top: 246 }), height: 240, display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - out, filter: `blur(${out * 10}px)` }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", columnGap: size * 0.24, rowGap: size * 0.1, fontFamily: DISPLAY, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.035em", textAlign: "center" }}>
              {runs.map((r) => {
                const m = markOf(r[0]);
                if (!m) return word(r[0]);
                const mk = ramp(t, words[m.b].start - 0.02, words[m.b].start + 0.16); // highlight lands with the mark's last word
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
      })}
    </>
  );
};

/* ---------------------------------------------------------------- chrome */
export const Chrome: React.FC<{ t: number; rows: ChromeRow[]; salmon: ThemeW; dark: ThemeW; footer?: string; endFooter?: { from: number; text: string } }> = ({ t, rows, salmon, dark, footer = "● recreated demo", endFooter }) => {
  let k = 0;
  while (k + 1 < rows.length && t >= rows[k + 1][0]) k++;
  const [at, tag, pill, ok] = rows[k];
  const pp = k === 0 ? 1 : ramp(t, at, at + 0.26);
  const sal = salmon(t);
  const drk = dark(t);
  const head = drk > 0 ? mix(C.lead, "#8A8780", drk) : mix(C.lead, C.peachD, sal);
  const sub = drk > 0 ? mix(C.sub, "#9A948B", drk) : mix(C.sub, "#7D4430", sal);
  const end = endFooter && t > endFooter.from;
  return (
    <>
      <div style={{ ...abs({ left: 0, right: 0, top: 192 }), textAlign: "center", fontFamily: HEADER, fontSize: 24, letterSpacing: "0.45em", color: head, opacity: 0.85 }}>HANEEFBUILDS.AI</div>
      <div style={{ ...abs({ left: 80, top: 548 }), display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontSize: 26, letterSpacing: "0.12em", color: sub }}>
        <span style={{ width: 14, height: 14, background: sal > 0.5 ? C.peachD : C.peach }} />
        <span style={{ opacity: clamp(pp * 2) }}>{tag}</span>
      </div>
      <div style={{ ...abs({ right: 80, top: 530 }), transform: `scale(${0.88 + 0.12 * eBack(pp)})`, transformOrigin: "100% 50%" }}>
        <Pill text={pill} dot={ok ? C.green : C.peach} />
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1640 }), textAlign: "center", fontFamily: MONO, fontSize: end ? 22 : 24, color: sub }}>{end ? endFooter!.text : footer}</div>
    </>
  );
};

/* ---------------------------------------------------------------- camera + stage */
/** A slow camera that never settles: keyframes [t, scale, dx, dy], eased in-out between keys. */
export const camera = (keys: CamKey[], t: number) => {
  let i = 0;
  while (i < keys.length - 1 && t > keys[i + 1][0]) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const p = eInOut(clamp((t - a[0]) / Math.max(0.001, b[0] - a[0])));
  return { s: lerp(a[1], b[1], p), x: lerp(a[2], b[2], p), y: lerp(a[3], b[3], p) };
};

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.95' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .47  0 0 0 0 .44  0 0 0 .4 0'/></filter><rect width='260' height='260' filter='url(%23n)'/></svg>\")";

/** Paper backdrop + drifting grid + warm glow inside the camera; grain and the fixed layers (chrome, headline) on top. */
export const Stage: React.FC<{ t: number; cam: CamKey[]; children: React.ReactNode; overlay?: React.ReactNode }> = ({ t, cam, children, overlay }) => {
  const c = camera(cam, t);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: `linear-gradient(176deg,${C.paper},${C.paper2})` }}>
      <div style={{ ...fill, transformOrigin: "540px 960px", transform: `scale(${c.s}) translate(${c.x}px, ${c.y}px)` }}>
        <div style={{ ...abs({ inset: -400 }), backgroundImage: `linear-gradient(${C.grid} 1px,transparent 1px),linear-gradient(90deg,${C.grid} 1px,transparent 1px)`, backgroundSize: "64px 64px", transform: `translateY(${-t * 8}px)` }} />
        <div style={{ ...abs({ left: -200, top: 500, width: 1480, height: 1200 }), background: "radial-gradient(closest-side,rgba(240,190,160,.38),rgba(240,190,160,0))" }} />
        {children}
      </div>
      <div style={{ ...fill, backgroundImage: GRAIN, opacity: 0.22, mixBlendMode: "multiply" }} />
      {overlay}
    </AbsoluteFill>
  );
};

/** Full-dark backdrop for the one dark beat per reel (drifting radial + faint light grid). */
export const DarkBg: React.FC<{ t: number }> = ({ t }) => {
  const cx = 50 + Math.sin(t * 0.8) * 6;
  return (
    <>
      <div style={{ ...abs({ inset: -300 }), background: `radial-gradient(60% 40% at ${cx}% 52%,#3B332E,#2C2724 55%,#1F1B19 100%)` }} />
      <div style={{ ...abs({ inset: -300 }), backgroundImage: "linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)", backgroundSize: "64px 64px", transform: `translateY(${t * -10}px)` }} />
    </>
  );
};

/** Diagonal salmon-edged wipe that sweeps a paper slab over the old scene between `a` and `b` seconds. */
export const Wipe: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const p = ramp(t, a, b);
  if (p <= 0 || p >= 1) return null;
  const x = lerp(1900, -2500, eInOut(p));
  return (
    <div style={{ ...abs({ inset: -600 }), transform: "rotate(22deg)" }}>
      <div style={{ ...abs({ left: x + 600, top: -2000, width: 170, height: 7000 }), background: C.peach }} />
      <div style={{ ...abs({ left: x + 770, top: -2000, width: 6000, height: 7000 }), background: C.paper }} />
    </div>
  );
};

/* ---------------------------------------------------------------- audio */
/** Voice + optional music bed ducked under speech (0.38× with 120 ms ramps) + one Sequence per SFX cue. */
export const ReelAudio: React.FC<{ voice?: string; words: Word[]; end: number; bed?: { file: string; vol: number }; cues: Cue[] }> = ({ voice, words, end, bed, cues }) => {
  const speech = Array.from(new Set(words.map((w) => w.phrase))).map((p) => {
    const w = words.filter((x) => x.phrase === p);
    return [w[0].start - 0.08, w[w.length - 1].end + 0.16] as const;
  });
  const duck = (t: number) => {
    let d = 1;
    for (const [a, b] of speech) d = Math.min(d, 1 - clamp(Math.min((t - a + 0.12) / 0.12, (b + 0.12 - t) / 0.12)));
    return d;
  };
  return (
    <>
      {voice ? <Audio src={staticFile(voice)} /> : null}
      {bed ? <Audio src={staticFile(bed.file)} volume={(f) => bed.vol * lerp(0.38, 1, duck(f / FPS)) * Math.min(1, f / 8) * Math.min(1, ((end - f / FPS) * FPS) / 24)} /> : null}
      {cues.map((c, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(c.t * FPS))} durationInFrames={Math.round((c.len ?? 2) * FPS)}>
          <Audio src={staticFile(`sfx/${c.sfx}.wav`)} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};

/* ---------------------------------------------------------------- keyword CTA (every reel ends on it) */
/**
 * Giant salmon keyword sticker slams on the spoken keyword over a comments card: the keyword is typed into the input
 * just before the slam, then "@you now KEYWORD" and "link sent ✓ · <link>" pop, and one more comment arrives.
 * a = card starts rising (put it inside the transition into the end beat), slam = keyword word start, send = "send" word start.
 */
export const KeywordCta: React.FC<{ t: number; keyword: string; a: number; slam: number; send: number; end: number; link: string }> = ({ t, keyword, a, slam: at, send, end, link }) => {
  if (t < a) return null;
  const rise = eOut(ramp(t, a, a + 0.46));
  const typed = keyword.slice(0, Math.floor(ramp(t, at - 0.26, at - 0.02) * keyword.length));
  const slam = ramp(t, at - 0.04, at + 0.2);
  const row = ramp(t, at + 0.08, at + 0.3);
  const sent = ramp(t, send - 0.05, send + 0.22);
  const other = ramp(t, send + 0.16, send + 0.4);
  const push = lerp(1, 1.045, ramp(t, at, end));
  const size = Math.min(212, Math.round(1560 / Math.max(5, keyword.length)));
  const av = (x: string, s: number, bg?: string) => (
    <span style={{ display: "inline-grid", placeItems: "center", width: s, height: s, borderRadius: "50%", background: bg ?? "linear-gradient(135deg,#F7C3A6,#E48F69)", fontFamily: DISPLAY, fontWeight: 800, fontSize: s * 0.36, color: "#3A1F12", flex: "none" }}>{x}</span>
  );
  return (
    <div style={{ ...fill, transform: `scale(${push})`, transformOrigin: "50% 55%" }}>
      <div style={{ ...abs({ left: 60, top: 640, width: 960, height: 300 }), borderRadius: 26, background: C.peach, border: `3px solid ${C.peachLn}`, display: "grid", placeItems: "center", boxShadow: "0 30px 60px -24px rgba(151,83,60,.55)", transform: `scale(${lerp(1.8, 1, eOut(slam))}) rotate(${lerp(-6, -1.5, eOut(slam))}deg)`, opacity: clamp(slam * 3) }}>
        <Ticks s={22} off={-13} k={eBack(ramp(t, at + 0.12, at + 0.36))} />
        <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: size, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink }}>{keyword}</span>
      </div>
      <div style={{ ...abs({ left: 90, top: lerp(1950, 990, rise), width: 900 }), background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, boxShadow: "0 34px 70px -24px rgba(70,58,46,.30), 0 10px 24px -8px rgba(70,58,46,.12)", padding: "22px 36px 32px" }}>
        <div style={{ width: 70, height: 7, borderRadius: 4, background: C.cardLine, margin: "0 auto 18px" }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 44, fontWeight: 800 }}>Comments</div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20, background: C.peachLt, borderLeft: `6px solid ${C.peachLn}`, borderRadius: 14, padding: "18px 22px", opacity: clamp(row * 3), transform: `translateY(${(1 - eOut(row)) * 20}px)` }}>
          {av("you", 72)}
          <div>
            <div style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 600 }}>
              @you <span style={{ color: C.peachInk }}>now</span>
            </div>
            <div style={{ fontFamily: DISPLAY, fontSize: 46, fontWeight: 800, letterSpacing: "-0.02em" }}>{keyword}</div>
          </div>
        </div>
        <div style={{ margin: "16px 0 0 110px", height: 54, transform: `scale(${eBack(sent)})`, transformOrigin: "0 50%", opacity: clamp(sent * 3) }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: C.peachLt, border: "2px solid #F2C9B4", borderRadius: 30, padding: "8px 22px", color: C.peachD, fontFamily: DISPLAY, fontWeight: 700, fontSize: 30, whiteSpace: "nowrap" }}>
            link sent <span style={{ color: C.green }}>✓</span>
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub, fontWeight: 400 }}> · {link}</span>
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 20, opacity: clamp(other * 3) * 0.6 }}>
          {av("RJ", 64, "#F6DCCD")}
          <div style={{ fontFamily: DISPLAY, fontSize: 38, fontWeight: 800, color: C.lead }}>{keyword}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 22 }}>
          {av("you", 64)}
          <div style={{ flex: 1, border: `2px solid ${C.cardLine}`, borderRadius: 40, padding: "16px 28px", fontFamily: DISPLAY, fontSize: 34, fontWeight: typed && row === 0 ? 800 : 500, color: typed && row === 0 ? C.ink : C.lead }}>
            {row > 0 || !typed ? "Add a comment…" : typed}
            {typed && row === 0 ? <span style={{ color: C.peachLn }}>|</span> : null}
          </div>
          <div style={{ width: 76, height: 76, borderRadius: 38, background: C.peach, display: "grid", placeItems: "center", transform: `scale(${1 - Math.sin(ramp(t, at - 0.06, at + 0.1) * Math.PI) * 0.15})` }}>
            <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth={2.8} strokeLinecap="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
