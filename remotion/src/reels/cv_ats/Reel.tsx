import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../theme/lib";
import { Av, Bar, Card, Cursor, Pill, Tag, Ticks } from "../../theme/ui";
import { A, BED, CHROME, HB, KEY, KEYWORD, LINK, MARKS, VOICE, WORDS, cues, darkW, salmonW, ws } from "./script";

/**
 * CV / ATS — 9:16 reel in the haneefbuilds look. Scene chain:
 * your CV → pull back to the pile → push into line 1 → salmon clichés → collapse into the CV's lines 1–3 → whip to the
 * chat → lights out (dark: "write me a CV", job ad unused) → salmon wipe → CVs blend into "average" → fly-up to the
 * ATS check (62/100) → whip to the gaps → fly-up to the fix (62 → 87) → whip to "10 min" → salmon wipe → Comment CV.
 */

const bar = (w: number, o = 1, h = 16) => <div style={{ height: h, width: `${w}%`, borderRadius: 8, background: "#DAD6CF", opacity: o, marginTop: 14 }} />;
const slamK = (t: number, at: number) => ramp(t, at - 0.04, at + 0.2);

/* ---------------------------------------------------------------- mini CV (the pile, the average) */
const MiniCv: React.FC<{ n: string; hl: number; grey?: boolean }> = ({ n, hl, grey }) => (
  <div style={{ width: 300, height: 450, padding: "26px 24px", background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 22, boxShadow: "0 24px 50px -20px rgba(70,58,46,.30)" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <Av t={n} size={56} bg="#EDE9E3" />
      <div style={{ flex: 1 }}>
        {bar(80, 1, 14)}
        {bar(50, 0.7, 10)}
      </div>
    </div>
    <div style={{ position: "relative", marginTop: 26, padding: "8px 10px", fontFamily: MONO, fontSize: 22, lineHeight: 1.35, fontWeight: 600, color: grey ? C.lead : C.ink }}>
      <span style={{ ...fill, borderRadius: 8, background: grey ? "#E4E0DA" : "rgba(244,168,132,.6)", transformOrigin: "0 50%", transform: `scaleX(${eOut(hl)})` }} />
      <span style={{ position: "relative" }}>Results-driven professional with…</span>
    </div>
    {bar(95, 0.6)}
    {bar(88, 0.6)}
    {bar(70, 0.6)}
    <div style={{ height: 16 }} />
    {bar(40, 0.8, 12)}
    {bar(92, 0.5)}
    {bar(84, 0.5)}
  </div>
);

/* ================================================================ 1 · your CV → the pile (0 → they) */
const slot = (i: number) => ({ x: 60 + 330 * (i % 3), y: 660 + 484 * Math.floor(i / 3) });
const ROT = [-3, 1.5, -1, 2, -2, 1, 1.2, -1.6, 2.2];
const HL = { x: 210, y: 808 }; // centre of card 01's first line once it sits in its slot
const Pile: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.they + 0.1) return null;
  const k = eInOut(ramp(t, A.everyone - 0.12, A.everyone + 0.38));
  const scroll = -160 * eInOut(ramp(t, A.read, A.they - 0.3));
  const push = eIn(ramp(t, A.they - 0.4, A.they + 0.02));
  const fine = pop(t, ws(6) - 0.04) * (1 - ramp(t, A.everyone - 0.2, A.everyone));
  const same = pop(t, A.elses + 0.18);
  return (
    <div style={{ ...fill, transformOrigin: `${HL.x}px ${HL.y + scroll}px`, transform: `scale(${1 + push * 3.2})` }}>
      <div style={{ ...fill, transform: `translateY(${scroll}px)` }}>
        {Array.from({ length: 9 }, (_, i) => {
          const s = slot(i);
          if (i === 0) {
            const cx = lerp(540, s.x + 150, k);
            const cy = lerp(1080 - t * 8, s.y + 225, k);
            const sc = lerp(1.9 + 0.12 * ramp(t, 0, A.everyone), 1, k);
            return (
              <div key={i} style={{ ...abs({ left: cx - 150, top: cy - 225 }), transform: `scale(${sc}) rotate(${lerp(-1.5 + Math.sin(t * 1.1) * 0.6, ROT[0], k)}deg)` }}>
                <MiniCv n="you" hl={ramp(t, A.elses - 0.02, A.elses + 0.2)} />
                <div style={{ ...abs({ right: -40, top: 300 }), transform: `scale(${fine * 0.6}) rotate(6deg)`, opacity: clamp(fine * 3) }}>
                  <Tag text="✓ looks fine" kind="green" size={30} />
                </div>
              </div>
            );
          }
          const p = eOut(ramp(t, i > 5 ? A.read + (i - 6) * 0.1 : A.everyone + 0.04 + i * 0.06, (i > 5 ? A.read + (i - 6) * 0.1 : A.everyone + 0.04 + i * 0.06) + 0.42));
          if (p <= 0) return null;
          return (
            <div key={i} style={{ ...abs({ left: s.x, top: s.y + (1 - p) * 1300 }), transform: `rotate(${ROT[i] + (1 - p) * 12}deg)` }}>
              <MiniCv n={`0${i + 1}`} hl={ramp(t, A.elses - 0.02 + i * 0.04, A.elses + 0.2 + i * 0.04) + (i > 5 ? 1 : 0)} />
            </div>
          );
        })}
        <div style={{ ...abs({ left: 620, top: 1110 }), transform: `scale(${same}) rotate(-6deg)`, opacity: clamp(same * 3) }}>
          <Pill text="same line ×6" display size={34} dot={C.peachD} style={{ background: C.peach }} />
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 2 · the tell, full salmon (they → by) */
const LINES = { x: 110, y: 764, w: 890, h: 204 }; // lines 1–3 of the CV in scene 3, where this frame collapses to
const Cliche: React.FC<{ t: number; at: number; n: string; text: string; top: number; typed?: boolean }> = ({ t, at, n, text, top, typed }) => {
  const show = typed ? ramp(t, A.they + 0.1, A.they + 0.35) : 1;
  const s = slamK(t, at);
  if (!typed && s <= 0) return null;
  const chars = typed ? Math.floor(ramp(t, A.they + 0.3, at - 0.05) * text.length) : text.length;
  const y = typed ? lerp(940, top, eInOut(ramp(t, at + 0.1, at + 0.45))) : top;
  const sc = typed ? 1 + Math.sin(s * Math.PI) * 0.06 : lerp(1.7, 1, eOut(s));
  const rot = { "01": -1, "02": -3, "03": 3 }[n] ?? 0;
  return (
    <div style={{ ...abs({ left: 60, top: y, width: 960, height: 250 }), opacity: typed ? show : clamp(s * 3), transform: `scale(${sc}) rotate(${rot}deg)`, background: C.card, border: `2px solid ${C.cardLine}`, borderRadius: 30, boxShadow: "0 34px 70px -24px rgba(120,50,20,.45)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 54px" }}>
      {n === "01" ? <Ticks s={22} off={-13} k={eBack(ramp(t, at + 0.05, at + 0.3))} /> : null}
      <span style={{ fontFamily: MONO, fontSize: 26, color: C.peachInk }}>{typed && t < at ? "line 1" : `cliché ${n}`}</span>
      <span style={{ fontFamily: DISPLAY, fontSize: 104, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.05, whiteSpace: "nowrap", color: C.ink }}>
        {text.slice(0, chars)}
        {typed && t < at && Math.floor(t * 3) % 2 === 0 ? <span style={{ color: C.peachLn }}>|</span> : null}
      </span>
    </div>
  );
};
const Tell: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.they - 0.14 || t > A.by + 0.04) return null;
  const g = eInOut(ramp(t, A.they - 0.14, A.they + 0.2));
  const c = ramp(t, A.by - 0.3, A.by + 0.02);
  const ce = eInOut(c);
  const scroll = -160;
  const w0 = lerp(252, 1080, g);
  const h0 = lerp(80, 1920, g);
  const w = lerp(w0, LINES.w, ce);
  const h = lerp(h0, LINES.h, ce);
  const cx = lerp(lerp(HL.x, 540, g), LINES.x + LINES.w / 2, ce);
  const cy = lerp(lerp(HL.y + scroll, 960, g), LINES.y + LINES.h / 2, ce);
  const k = Math.min(w / 1080, h / 1920);
  return (
    <div style={{ ...abs({ left: cx - w / 2, top: cy - h / 2, width: w, height: h }), overflow: "hidden", borderRadius: lerp(lerp(8, 0, g), 10, ce), background: SALMON_BG, opacity: 1 - ramp(c, 0.75, 1) }}>
      <div style={{ ...fill, ...SALMON_GRID }} />
      <div style={{ ...abs({ left: (w - 1080) / 2, top: (h - 1920) / 2, width: 1080, height: 1920 }), transform: `scale(${Math.max(k, 0.01)})`, opacity: (1 - eIn(clamp(c * 1.6))) * clamp((g - 0.4) * 3) }}>
        <div style={{ ...fill, transform: `scale(${lerp(1.08, 1, eOut(ramp(t, A.they, A.by)))})` }}>
          <Cliche t={t} at={A.rd} n="01" text="Results-driven." top={700} typed />
          <Cliche t={t} at={A.pass} n="02" text="Passionate." top={940} />
          <Cliche t={t} at={A.det} n="03" text="Detail-oriented." top={1180} />
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 3 · line three (by → and) */
const TOP3 = ["Results-driven professional", "Passionate about innovation", "Detail-oriented team player"];
const WID = [0, 0, 0, 0, 80, 62, 90, 70, 84, 55, 76, 66];
const LineThree: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.by - 0.3 || t > A.and + 0.04) return null;
  const card = ramp(t, A.by - 0.3, A.by - 0.12);
  const txt = ramp(t, A.by - 0.06, A.by + 0.16);
  const grey = eInOut(ramp(t, A.recruiter, A.stopped));
  const dash = eOut(ramp(t, A.stopped - 0.04, A.stopped + 0.3));
  const tag = pop(t, A.reading - 0.04);
  const push = lerp(1, 1.04, ramp(t, A.by, A.and));
  const x = eIn(ramp(t, A.and - 0.36, A.and - 0.02));
  return (
    <div style={{ ...fill, transform: `translateX(${-1400 * x}px) scale(${push})`, transformOrigin: "540px 900px" }}>
      <div style={{ ...abs({ left: 60, top: 650 }), opacity: card, transform: "rotate(-1.2deg)" }}>
        <Card w={960} h={960}>
          <Bar title="your_cv.pdf" />
          <div style={{ padding: "30px 50px" }}>
            {Array.from({ length: 11 }, (_, j) => {
              const i = j + 1;
              const on = i <= 3;
              return (
                <React.Fragment key={i}>
                  <div style={{ display: "flex", alignItems: "center", gap: 26, height: 68, opacity: on ? 1 : lerp(0.9, Math.max(0.12, 0.4 - (i - 4) * 0.04), grey) }}>
                    <span style={{ width: 40, textAlign: "right", fontFamily: MONO, fontSize: 24, color: C.lead }}>{i}</span>
                    {on ? (
                      <span style={{ fontFamily: DISPLAY, fontSize: 44, fontWeight: 700, letterSpacing: "-0.02em", opacity: txt }}>{TOP3[i - 1]}</span>
                    ) : (
                      <div style={{ flex: 1, height: 20, borderRadius: 10, background: "#CFCAC2", maxWidth: `${WID[i]}%` }} />
                    )}
                  </div>
                  {i === 3 ? (
                    <div style={{ position: "relative", height: 4, margin: "6px 0 10px" }}>
                      <div style={{ ...fill, background: `repeating-linear-gradient(90deg,${C.peachLn} 0 18px,transparent 18px 30px)`, transformOrigin: "0 50%", transform: `scaleX(${dash})` }} />
                      <div style={{ ...abs({ right: 0, top: 14 }), transform: `scale(${tag})`, transformOrigin: "100% 0", opacity: clamp(tag * 3) }}>
                        <Pill text="recruiter stops here" display size={28} dot={C.peachD} style={{ background: C.peach }} />
                      </div>
                    </div>
                  ) : null}
                </React.Fragment>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 4 · the chat, paper → dark (and → so) */
const PROMPT = "write me a CV";
const Chat: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.and - 0.36 || t > A.so - 0.04) return null;
  const x = 1 - eOut(ramp(t, A.and - 0.36, A.and - 0.02));
  const typed = PROMPT.slice(0, Math.floor(ramp(t, A.asked, A.cv + 0.2) * PROMPT.length));
  const cur = eInOut(ramp(t, A.people, A.wrong - 0.06));
  const press = Math.sin(ramp(t, A.wrong - 0.06, A.wrong + 0.1) * Math.PI);
  const curOut = 1 - ramp(t, A.notAi + 0.2, A.notAi + 0.5);
  const focus = ramp(t, A.wrong, A.wrong + 0.2);
  const ok = pop(t, A.ai - 0.04);
  const empty = ramp(t, A.without, A.without + 0.3);
  const ad = eOut(ramp(t, A.without - 0.02, A.without + 0.42));
  const unused = pop(t, A.job - 0.04);
  const drift = Math.sin(t * 0.8) * 0.4;
  return (
    <div style={{ ...fill, transform: `translateX(${1400 * x}px)` }}>
      <div style={{ ...abs({ left: 80, top: 690 }), transform: `rotate(${-1.5 + drift}deg)` }}>
        <Card w={860} h={560}>
          <Bar
            title={
              <>
                AI chat
                <span style={{ transform: `scale(${ok})`, opacity: clamp(ok * 3), display: "inline-flex" }}>
                  <Tag text="✓ working" kind="green" size={22} />
                </span>
              </>
            }
          />
          <div style={{ height: 300, display: "grid", placeItems: "center", fontFamily: MONO, fontSize: 30, color: "#B9B4AC", opacity: empty }}>(nothing else)</div>
          <div style={{ margin: "0 36px", border: `3px solid ${focus > 0 ? C.peachLn : C.cardLine}`, borderRadius: 22, padding: "26px 30px", fontFamily: MONO, fontSize: 40, background: "#FBF8F4", boxShadow: `0 0 0 ${8 * focus}px rgba(244,168,132,.18)` }}>
            <span style={{ color: C.peachInk }}>&gt;</span> {typed ? <span style={{ color: C.ink }}>{typed}</span> : <span style={{ color: "#B9B4AC" }}>Ask anything…</span>}
            {focus > 0 && Math.floor(t * 3) % 2 === 0 ? <span style={{ color: C.peachLn }}>|</span> : null}
          </div>
        </Card>
      </div>
      <div style={{ ...abs({ left: lerp(1200, 660, ad), top: 1260, width: 430 }), opacity: 0.66 * clamp(ad * 2), transform: `rotate(${lerp(16, 7, ad)}deg)` }}>
        <Card w={430} style={{ padding: "30px 34px" }}>
          <div style={{ fontFamily: MONO, fontSize: 24, color: C.lead }}>job_ad.txt</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 8 }}>Product Analyst</div>
          {bar(90)}
          {bar(76)}
          {bar(84)}
          {bar(60)}
          <div style={{ marginTop: 22, height: 50, transform: `scale(${unused})`, transformOrigin: "0 50%", opacity: clamp(unused * 3) }}>
            <Tag text="unused" />
          </div>
        </Card>
      </div>
      <div style={{ ...abs({ left: lerp(860, 360, cur), top: lerp(1560, 1150, cur) }), opacity: curOut * ramp(t, A.and, A.and + 0.2), transform: `scale(${1 - press * 0.16})` }}>
        <Cursor size={72} />
      </div>
    </div>
  );
};

/* ================================================================ 5 · the average (so → fix) */
const FROM = [
  [-500, 500],
  [1500, 600],
  [-500, 1500],
  [1500, 1600],
  [300, 2300],
  [800, -300],
];
const Average: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.so - 0.44 || t > A.fix + 0.04) return null;
  const blend = eInOut(ramp(t, A.avg - 0.1, A.avg + 0.35));
  const lab = pop(t, A.every - 0.04);
  const stamp = slamK(t, A.avg2);
  const up = eInOut(ramp(t, A.no - 0.2, A.no + 0.25));
  const list = eOut(ramp(t, A.no - 0.15, A.no + 0.3));
  const skip = ramp(t, A.looking - 0.04, A.looking + 0.2);
  const fly = eIn(ramp(t, A.fix - 0.36, A.fix - 0.02));
  const cy = lerp(1060, 840, up);
  const sc = lerp(1.7, 1.05, up);
  const rows: [string, string][] = [
    ["A1", "tailored CV"],
    ["B4", "tailored CV"],
    ["you", "average.pdf"],
  ];
  return (
    <div style={{ ...fill, transform: `translateY(${-1500 * fly}px)` }}>
      <div style={{ ...abs({ left: 540 - 150, top: cy - 225 }), transform: `scale(${sc})` }}>
        {FROM.map(([fx, fy], i) => {
          const p = eOut(ramp(t, A.so - 0.42 + i * 0.07, A.so + 0.18 + i * 0.07));
          return (
            <div key={i} style={{ ...abs({ left: (fx - 540) * (1 - p) / sc, top: (fy - 1060) * (1 - p) / sc }), opacity: clamp(p * 2) * (1 - blend) * 0.75, transform: `rotate(${(1 - p) * 30 + ROT[i] * 2}deg)` }}>
              <MiniCv n={`0${i + 1}`} hl={1} />
            </div>
          );
        })}
        <div style={{ ...abs({ left: 0, top: 0 }), opacity: blend, filter: `blur(${(1 - blend) * 8}px)` }}>
          <MiniCv n="avg" hl={1} grey />
        </div>
        <div style={{ ...abs({ left: 150 - 46, top: 160 }), width: 0 }}>
          <div style={{ transform: `translateX(-50%) scale(${lerp(2.2, 1, eOut(stamp)) / sc * 1.4}) rotate(-10deg)`, opacity: clamp(stamp * 3), display: "inline-block", position: "relative", padding: "6px 22px", border: `4px solid ${C.peachLn}`, background: "rgba(244,168,132,.92)", borderRadius: 10, fontFamily: DISPLAY, fontWeight: 800, fontSize: 64, letterSpacing: "-0.04em", color: C.ink }}>
            <Ticks s={14} off={-10} k={eBack(ramp(t, A.avg2 + 0.1, A.avg2 + 0.32))} />
            AVERAGE
          </div>
        </div>
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: lerp(1650, 1360, eOut(lab)) - up * 900 }), textAlign: "center", opacity: clamp(lab * 3) * (1 - up) }}>
        <Pill text="average of every CV" size={30} />
      </div>
      <div style={{ ...abs({ left: 90, top: lerp(1950, 1130, list) }) }}>
        <Card w={900} style={{ padding: "30px 40px 26px" }}>
          <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: "0.08em", color: C.sub }}>RECRUITER · SHORTLIST</div>
          {rows.map(([a, label], i) => {
            const r = ramp(t, A.no + 0.1 + i * 0.12, A.no + 0.3 + i * 0.12);
            const me = i === 2;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 18, opacity: clamp(r * 2) * (me ? lerp(1, 0.55, skip) : 1), transform: `translateY(${(1 - eOut(r)) * 16}px)` }}>
                <Av t={a} size={64} bg={me ? undefined : "#EDE9E3"} />
                <span style={{ fontFamily: DISPLAY, fontSize: 38, fontWeight: 700, textDecoration: me && skip > 0.5 ? "line-through" : "none", textDecorationColor: C.peachLn, textDecorationThickness: 4 }}>{label}</span>
                <span style={{ marginLeft: "auto" }}>{me ? <span style={{ display: "inline-flex", transform: `scale(${eBack(skip)})`, opacity: clamp(skip * 3) }}><Tag text="skipped" /></span> : <Tag text="✓ shortlisted" kind="green" />}</span>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 6 · the ATS check (fix → shows) */
const Input: React.FC<{ t: number; at: number; empty: string; file: string; hot?: boolean }> = ({ t, at, empty, file }) => {
  const p = ramp(t, at - 0.04, at + 0.2);
  const ok = pop(t, at + 0.1);
  return (
    <div style={{ flex: 1, height: 96, border: p > 0 ? `3px solid ${C.peachLn}` : `3px dashed ${C.cardLine}`, borderRadius: 20, padding: "0 24px", display: "flex", alignItems: "center", gap: 14, background: p > 0 ? "#FBF8F4" : "transparent", transform: `scale(${1 + Math.sin(p * Math.PI) * 0.05})` }}>
      {p > 0 ? (
        <>
          <span style={{ fontFamily: MONO, fontSize: 30, transform: `translateX(${(1 - eOut(p)) * 40}px)`, opacity: clamp(p * 2) }}>{file}</span>
          <span style={{ marginLeft: "auto", transform: `scale(${ok})`, opacity: clamp(ok * 3) }}>
            <Tag text="✓" kind="green" />
          </span>
        </>
      ) : (
        <span style={{ fontFamily: MONO, fontSize: 30, color: C.lead }}>{empty}</span>
      )}
    </div>
  );
};
const R = 170;
const CIRC = 2 * Math.PI * R;
const Ats: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.fix - 0.36 || t > A.shows + 0.04) return null;
  const rise = eOut(ramp(t, A.fix - 0.36, A.fix + 0.12));
  const n = Math.round(62 * eOut(ramp(t, A.scores, A.hundred + 0.1)));
  const of = ramp(t, A.hundred - 0.04, A.hundred + 0.16);
  const first = pop(t, A.hundred + 0.18);
  const x = eIn(ramp(t, A.shows - 0.36, A.shows - 0.02));
  return (
    <div style={{ ...fill, transform: `translateX(${-1400 * x}px)` }}>
      <div style={{ ...abs({ left: 50, top: lerp(1950, 660, rise) }), transform: `rotate(${lerp(5, -1, rise)}deg)` }}>
        <Card w={980}>
          <Bar title="ATS check" />
          <div style={{ padding: "34px 50px 44px" }}>
            <div style={{ display: "flex", gap: 18 }}>
              <Input t={t} at={A.jobDesc} empty="+ job ad" file="job_ad.txt" />
              <Input t={t} at={A.yourCv} empty="+ your CV" file="your_cv.pdf" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 50, marginTop: 40 }}>
              <div style={{ position: "relative", width: 400, height: 400 }}>
                <svg width={400} height={400} viewBox="0 0 400 400">
                  <circle cx={200} cy={200} r={R} stroke="#EFECE7" strokeWidth={34} fill="none" />
                  <circle cx={200} cy={200} r={R} stroke={C.peach} strokeWidth={34} fill="none" strokeLinecap="round" strokeDasharray={`${(CIRC * n) / 100} ${CIRC}`} transform="rotate(-90 200 200)" opacity={n > 0 ? 1 : 0} />
                </svg>
                <div style={{ ...fill, display: "grid", placeItems: "center", textAlign: "center" }}>
                  <div>
                    <div style={{ fontFamily: DISPLAY, fontSize: 150, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.9, color: n > 0 ? C.ink : C.cardLine }}>{n}</div>
                    <div style={{ fontFamily: MONO, fontSize: 30, color: C.sub, opacity: of }}>/ 100</div>
                  </div>
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: "0.1em", color: C.sub }}>ATS SCORE</div>
                <div style={{ fontFamily: DISPLAY, fontSize: 54, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginTop: 10 }}>
                  {t < A.scores ? "waiting for files" : t < A.hundred ? "scoring…" : "your CV vs this job"}
                </div>
                <div style={{ marginTop: 22, height: 52, transform: `scale(${first})`, transformOrigin: "0 50%", opacity: clamp(first * 3) }}>
                  <Tag text="first scan" kind="salmon" />
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 7 · the gaps (shows → then) */
const KW = ["stakeholders", "SQL", "roadmap", "A/B testing", "dashboards"];
const Gaps: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.shows - 0.36 || t > A.then + 0.04) return null;
  const x = 1 - eOut(ramp(t, A.shows - 0.36, A.shows - 0.02));
  const card2 = eOut(ramp(t, A.parts - 0.25, A.parts + 0.2));
  const fly = eIn(ramp(t, A.then - 0.36, A.then - 0.02));
  const step = (A.doesnt - A.words) / KW.length;
  const unread: [number, string][] = [
    [A.cant, "table in the header"],
    [A.readW, "skills as icons"],
  ];
  return (
    <div style={{ ...fill, transform: `translateX(${1400 * x}px) translateY(${-1500 * fly}px)` }}>
      <div style={{ ...abs({ left: 60, top: 660 }), transform: "rotate(1deg)" }}>
        <Card w={960} style={{ padding: "34px 44px 40px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ fontFamily: MONO, fontSize: 26, color: C.sub }}>IN THE JOB AD · NOT IN YOUR CV</span>
            <span style={{ marginLeft: "auto" }}>
              <Tag text="example data" size={22} />
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 24 }}>
            {KW.map((k, i) => {
              const p = pop(t, A.words - 0.04 + i * step);
              return (
                <span key={k} style={{ border: `3px solid ${C.peachLn}`, borderRadius: 40, padding: "12px 26px", fontFamily: DISPLAY, fontSize: 38, fontWeight: 700, background: "rgba(244,168,132,.16)", transform: `scale(${p})`, opacity: clamp(p * 3) }}>
                  + {k}
                </span>
              );
            })}
          </div>
        </Card>
      </div>
      <div style={{ ...abs({ left: 90, top: lerp(1950, 1150, card2) }), transform: `rotate(${lerp(5, -1.4, card2)}deg)` }}>
        <Card w={900} style={{ padding: "32px 40px 36px" }}>
          <div style={{ fontFamily: MONO, fontSize: 26, color: C.sub }}>THE SOFTWARE CAN'T READ</div>
          {unread.map(([at, label]) => {
            const p = pop(t, at - 0.04);
            return (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 22, transform: `scale(${p})`, transformOrigin: "0 50%", opacity: clamp(p * 3) }}>
                <span style={{ width: 52, height: 52, borderRadius: 12, background: C.soft, border: `2px solid ${C.cardLine}`, display: "grid", placeItems: "center", fontFamily: MONO, fontSize: 28, color: C.lead }}>?</span>
                <span style={{ fontFamily: DISPLAY, fontSize: 42, fontWeight: 700, letterSpacing: "-0.02em" }}>{label}</span>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 8 · the fix, 62 → 87 (then → ten) */
const Fix: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.then - 0.36 || t > A.ten + 0.04) return null;
  const rise = eOut(ramp(t, A.then - 0.36, A.then + 0.12));
  const strike = eOut(ramp(t, A.fix5 - 0.04, A.fix5 + 0.26));
  const after = ramp(t, A.fix5 + 0.1, A.fix5 + 0.36);
  const score = Math.round(lerp(62, 87, eInOut(ramp(t, A.five + 0.3, A.fifty))));
  const done = pop(t, A.fifty - 0.04);
  const x = eIn(ramp(t, A.ten - 0.36, A.ten - 0.02));
  const hot = score === 87 ? ramp(t, A.fifty - 0.1, A.fifty + 0.1) : 0;
  return (
    <div style={{ ...fill, transform: `translateX(${-1400 * x}px)` }}>
      <div style={{ ...abs({ left: 40, top: lerp(1950, 650, rise) }), transform: `rotate(${lerp(5, -1.2, rise)}deg)` }}>
        <Card w={1000} style={{ padding: "36px 46px 40px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ fontFamily: MONO, fontSize: 26, color: C.lead }}>BEFORE</span>
            <span style={{ marginLeft: "auto" }}>
              <Tag text="example data" size={22} />
            </span>
          </div>
          <div style={{ position: "relative", display: "inline-block", fontFamily: DISPLAY, fontSize: 42, color: C.lead, marginTop: 10 }}>
            Responsible for managing reports.
            <span style={{ ...abs({ left: 0, right: 0, top: "52%", height: 5 }), background: C.peachLn, transformOrigin: "0 50%", transform: `scaleX(${strike})` }} />
          </div>
          <div style={{ height: 2, background: "#EFECE7", margin: "28px 0" }} />
          <div style={{ opacity: clamp(after * 2), transform: `translateY(${(1 - eOut(after)) * 24}px)` }}>
            <div style={{ fontFamily: MONO, fontSize: 26, color: C.peachInk }}>AFTER</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 48, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.3, marginTop: 10 }}>
              Built <span style={{ background: C.peach, borderRadius: 10, padding: "0 8px" }}>SQL dashboards</span> for 3 <span style={{ background: C.peach, borderRadius: 10, padding: "0 8px" }}>stakeholder</span> teams.
            </div>
          </div>
          <div style={{ height: 2, background: "#EFECE7", margin: "32px 0 26px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {[0, 1, 2, 3, 4].map((k) => {
              const p = pop(t, A.five + 0.26 + k * 0.1);
              return <span key={k} style={{ width: 54, height: 54, borderRadius: 12, background: p > 0 ? `linear-gradient(160deg,${C.peach},${C.peachLn})` : C.soft, border: `2px solid ${p > 0 ? C.peachLn : C.cardLine}`, transform: `scale(${0.8 + 0.2 * p})` }} />;
            })}
            <span style={{ fontFamily: MONO, fontSize: 26, color: C.sub, marginLeft: 8 }}>fixes</span>
            <span style={{ marginLeft: "auto", fontFamily: DISPLAY, fontSize: 84, fontWeight: 800, letterSpacing: "-0.05em", display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ color: C.lead }}>62</span>
              <span style={{ fontSize: 60, color: C.peachLn }}>→</span>
              <span style={{ background: hot > 0 ? C.peach : "transparent", borderRadius: 14, padding: "0 12px", transform: `scale(${1 + Math.sin(hot * Math.PI) * 0.12})` }}>{score}</span>
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 20, height: 52 }}>
            <span style={{ fontFamily: MONO, fontSize: 24, color: C.sub }}>ATS SCORE · REAL RUN</span>
            <span style={{ marginLeft: "auto", transform: `scale(${done})`, transformOrigin: "100% 50%", opacity: clamp(done * 3) }}>
              <Tag text="5/5 fixed ✓" kind="green" />
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 9 · ten minutes, aimed (ten → cta) */
const Mini: React.FC<{ title: string; head: string; chips?: string[] }> = ({ title, head, chips }) => (
  <Card w={420} style={{ padding: "26px 30px 30px" }}>
    <div style={{ fontFamily: MONO, fontSize: 24, color: C.lead }}>{title}</div>
    <div style={{ fontFamily: DISPLAY, fontSize: 40, fontWeight: 800, letterSpacing: "-0.03em", marginTop: 8 }}>{head}</div>
    {bar(90)}
    {bar(72)}
    {chips ? (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18 }}>
        {chips.map((c) => (
          <span key={c} style={{ background: C.peach, borderRadius: 30, padding: "6px 16px", fontFamily: DISPLAY, fontWeight: 700, fontSize: 26 }}>{c}</span>
        ))}
      </div>
    ) : (
      <>
        {bar(84)}
        {bar(60)}
      </>
    )}
  </Card>
);
const Close: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.ten - 0.36 || t > A.cta - 0.08) return null;
  const x = 1 - eOut(ramp(t, A.ten - 0.36, A.ten - 0.02));
  const slam = slamK(t, A.ten);
  const minP = ramp(t, ws(149) - 0.03, ws(149) + 0.16);
  const up = eInOut(ramp(t, A.same - 0.2, A.same + 0.3));
  const cards = eOut(ramp(t, A.same - 0.1, A.same + 0.35));
  const aim = eInOut(ramp(t, A.aimed - 0.04, A.aimed + 0.3));
  const match = pop(t, A.actually - 0.04);
  const built = pop(t, ws(162) - 0.04);
  return (
    <div style={{ ...fill, transform: `translateX(${1400 * x}px) scale(${lerp(1, 1.04, ramp(t, A.same, A.cta))})`, transformOrigin: "540px 1100px" }}>
      <div style={{ ...abs({ left: 0, right: 0, top: 640 }), textAlign: "center", transformOrigin: "50% 0", transform: `translateY(${-30 * up}px) scale(${lerp(lerp(1.8, 1, eOut(slam)), 0.62, up)})`, opacity: clamp(slam * 3) }}>
        <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 250, letterSpacing: "-0.06em", lineHeight: 1 }}>10</span>
        <span style={{ display: "inline-block", fontFamily: DISPLAY, fontWeight: 800, fontSize: 90, letterSpacing: "-0.04em", color: C.peachInk, opacity: clamp(minP * 2.5), transformOrigin: "0 50%", transform: `translateX(${(1 - eOut(minP)) * 120}px) scaleX(${1 + (1 - eOut(minP)) * 0.5})` }}> min</span>
      </div>
      <div style={{ ...abs({ left: lerp(-600, lerp(50, 95, aim), cards), top: 920 }), transform: `rotate(${lerp(-4, 0, aim)}deg)` }}>
        <Mini title="your_cv.pdf" head="Same you" chips={["SQL", "stakeholders", "roadmap"]} />
      </div>
      <div style={{ ...abs({ left: lerp(1200, lerp(610, 565, aim), cards), top: 920 }), transform: `rotate(${lerp(4, 0, aim)}deg)` }}>
        <Mini title="job_ad.txt" head="Product Analyst" />
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 860 }), textAlign: "center", transform: `scale(${match})`, opacity: clamp(match * 3) }}>
        <Pill text="ATS score 87" display size={34} dot={C.green} />
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1440 }), textAlign: "center", transform: `scale(${built})`, opacity: clamp(built * 3) }}>
        <Pill text="ATS checker · built by @haneefbuilds.ai" size={30} dot={C.peachD} />
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- dark backdrop for the turn */
const Dark: React.FC<{ t: number }> = ({ t }) => {
  const d = darkW(t);
  if (d <= 0) return null;
  return (
    <div style={{ ...fill, opacity: d }}>
      <DarkBg t={t} />
    </div>
  );
};

const CAM: CamKey[] = [
  [0, 1.05, 0, 10],
  [A.everyone, 1.0, 0, 0],
  [A.they, 1.03, -6, 0],
  [A.by, 1.0, 0, 0],
  [A.and, 1.03, 8, -6],
  [A.notAi, 1.0, 0, 0],
  [A.without, 1.03, -10, 0],
  [A.so, 1.0, 0, 0],
  [A.no, 1.03, 0, -8],
  [A.fix, 1.0, 0, 0],
  [A.scores, 1.04, 0, -10],
  [A.shows, 1.0, 0, 0],
  [A.parts, 1.03, 6, -6],
  [A.then, 1.0, 0, 0],
  [A.five, 1.04, 0, -10],
  [A.ten, 1.0, 0, 0],
  [A.aimed, 1.03, 0, -8],
  [A.cta, 1.0, 0, 0],
  [A.end, 1.04, 0, -10],
];

const Picture: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta, text: "● recreated demo · @haneefbuilds.ai" }} />
          <Headline t={t} words={WORDS} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Dark t={t} />
      <Pile t={t} />
      <LineThree t={t} />
      <Tell t={t} />
      <Chat t={t} />
      <Wipe t={t} a={A.so - 0.46} b={A.so - 0.1} />
      <Average t={t} />
      <Ats t={t} />
      <Gaps t={t} />
      <Fix t={t} />
      <Close t={t} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <KeywordCta t={t} keyword={KEYWORD} a={A.cta - 0.5} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const CvAtsReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
