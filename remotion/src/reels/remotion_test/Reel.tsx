import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../theme/lib";
import { Bar, Card, Pill, RepoIcon, Star, Tag, Ticks } from "../../theme/ui";
import { A, BED, CHROME, HB, KEY, KEYWORD, LINK, MARKS, VOICE, WORDS, cues, darkW, salmonW, ws } from "./script";

/**
 * remotion_test — 4 beats: repo card (push into the title) → full-salmon name (whip-pan) → licence card (fly-up under
 * the salmon wipe) → KeywordCta. Every event keys off a spoken word (script.tsx).
 */

/* ================================================================ 1 · repo card (0 → called) */
const CODE = ["// src/Root.tsx", "<Composition", '  id="RemotionTest"', "  fps={30} width={1080} height={1920} />"];
const CODE_LEN = CODE.join("").length;
const Repo: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.called + 0.3) return null;
  const push = eIn(ramp(t, A.called - 0.4, A.called + 0.02));
  const hl = ramp(t, A.called - 0.5, A.called - 0.34);
  const stars = lerp(70.0, 74.6, eOut(ramp(t, 0.3, 1.6)));
  let left = Math.floor(CODE_LEN * ramp(t, 0.2, ws(7)));
  const lines = CODE.map((l) => {
    const s = l.slice(0, Math.max(0, left));
    left -= l.length;
    return s;
  });
  const caret = Math.floor(t * 3) % 2 === 0;
  const drift = Math.sin(t * 0.9) * 0.4;
  return (
    <div style={{ ...fill, transformOrigin: "540px 880px", transform: `translateY(${push * 80}px) scale(${1 + push * 2.5})` }}>
      <div style={{ ...abs({ left: 40, top: 636 - t * 6 }), transform: `rotate(${(-1.6 + drift) * (1 - push)}deg) scale(${lerp(0.97, 1.0, eOut(ramp(t, 0, 0.6)))})`, transformOrigin: "50% 30%" }}>
        <Card w={1000}>
          <Bar title="github" />
          <div style={{ padding: "40px 56px 46px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontSize: 30, color: C.sub }}>
              <RepoIcon /> remotion-dev / <b style={{ color: C.ink, fontWeight: 600 }}>remotion</b>
            </div>
            <div style={{ position: "relative", display: "inline-block", marginTop: 18 }}>
              <span style={{ ...abs({ left: -14, right: -14, top: -4, bottom: -8 }), background: C.peach, borderRadius: 16, transformOrigin: "0 50%", transform: `scaleX(${eOut(hl)})` }} />
              <span style={{ position: "relative", fontFamily: DISPLAY, fontSize: 96, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1, color: C.ink }}>Remotion</span>
            </div>
            <div style={{ fontFamily: DISPLAY, fontSize: 36, color: C.sub, marginTop: 12 }}>Make videos programmatically with React.</div>
            <div style={{ background: C.dark, borderRadius: 22, padding: "28px 32px", fontFamily: MONO, fontSize: 30, lineHeight: 1.55, color: "#E9E2DC", marginTop: 30, height: 252, whiteSpace: "pre" }}>
              {lines.map((l, i) => (
                <div key={i} style={{ color: i === 0 ? "#9A948B" : i === 1 ? C.peach : "#E9E2DC" }}>
                  {l}
                  {l.length > 0 && l.length < CODE[i].length && caret ? <span style={{ color: C.peachLn }}>|</span> : null}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 20, fontFamily: DISPLAY, marginTop: 30 }}>
              <Star size={70} />
              <span style={{ fontSize: 120, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.9 }}>{stars.toFixed(1)}K</span>
              <span style={{ fontSize: 38, color: C.sub, fontWeight: 600 }}>stars</span>
              <span style={{ marginLeft: "auto", fontSize: 56, fontWeight: 800 }}>
                6.3K <span style={{ fontSize: 32, color: C.sub, fontWeight: 600 }}>forks</span>
              </span>
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 26, height: 56, alignItems: "center" }}>
              <span style={{ transform: `scale(${pop(t, A.react - 0.05)})` }}><Tag text="React" kind="salmon" /></span>
              <span style={{ transform: `scale(${pop(t, ws(7) - 0.05)})` }}><Tag text="v4.0.545" /></span>
              <span style={{ transform: `scale(${pop(t, ws(7) + 0.15)})` }}><Tag text="Remotion License" /></span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 2 · the name, full salmon (called → free) */
const Smear: React.FC<{ t: number; at: number; children: React.ReactNode }> = ({ t, at, children }) => {
  const p = ramp(t, at - 0.03, at + 0.16);
  return <div style={{ opacity: clamp(p * 2.5), transformOrigin: "0 50%", transform: `translateX(${(1 - eOut(p)) * 320}px) scaleX(${1 + (1 - eOut(p)) * 0.5})` }}>{children}</div>;
};
const Name: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.called - 0.14 || t > A.free + 0.04) return null;
  const g = eInOut(ramp(t, A.called - 0.14, A.called + 0.2));
  const whip = eIn(ramp(t, A.free - 0.36, A.free - 0.02));
  const h = lerp(300, 2040, g);
  const dolly = lerp(1.12, 1, eOut(ramp(t, A.called, A.free)));
  const box = ramp(t, A.name + 0.1, A.name + 0.32);
  const k = Math.round(70 * eOut(ramp(t, A.stars, A.stars + 0.45)));
  return (
    <div style={{ ...abs({ left: -60, top: 960 - h / 2, width: 1200, height: h }), overflow: "hidden", background: SALMON_BG, transform: `translateX(${-1400 * whip}px)` }}>
      <div style={{ ...fill, ...SALMON_GRID }} />
      <div style={{ ...abs({ left: 60, top: (h - 1920) / 2, width: 1080, height: 1920 }), opacity: clamp((g - 0.4) * 3) }}>
        <div style={{ ...fill, transform: `scale(${dolly})` }}>
          <div style={{ ...abs({ left: 60, top: 720, width: 960, height: 440 }), border: `4px solid ${C.peachD}`, borderRadius: 14, opacity: box, transform: `scale(${lerp(1.06, 1, eOut(box))})` }}>
            <Ticks s={22} off={-13} color={C.peachD} k={eBack(box)} />
          </div>
          <div style={{ ...abs({ left: 60, top: 720, width: 960, height: 440 }), display: "flex", justifyContent: "center", alignItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 200, letterSpacing: "-0.06em", color: C.ink }}>
            <Smear t={t} at={A.name}>Remotion</Smear>
          </div>
          <div style={{ ...abs({ left: 0, right: 0, top: 1250 }), display: "flex", justifyContent: "center", transform: `scale(${pop(t, A.stars - 0.05)})`, opacity: clamp(ramp(t, A.stars - 0.05, A.stars + 0.05) * 3) }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 18, background: C.card, borderRadius: 60, padding: "22px 44px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 48, color: C.ink, boxShadow: "0 14px 30px -12px rgba(120,50,20,.45)" }}>
              <Star size={56} /> {k}K+ stars on GitHub
            </span>
          </div>
          <div style={{ ...abs({ left: 0, right: 0, top: 1410 }), textAlign: "center", transform: `scale(${pop(t, A.github - 0.05)})` }}>
            <Pill text="npx create-video@latest" dot={C.peachD} size={30} />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 3 · licence card (free → cta) */
const Row: React.FC<{ t: number; at: number; title: string; who: [string, number][]; tag: React.ReactNode; hi?: number; dim?: number }> = ({ t, at, title, who, tag, hi = 0, dim = 0 }) => {
  const p = ramp(t, at - 0.05, at + 0.25);
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 26, padding: "40px 40px", borderRadius: 24, marginTop: 26, background: hi > 0 ? C.peachLt : "#FBF8F4", border: hi > 0 ? `3px solid ${C.peachLn}` : "2px solid #EFECE7", opacity: lerp(dim, 1, clamp(p * 2.5)), transform: `translateY(${(1 - eOut(p)) * (dim ? 0 : 60)}px)` }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 64, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}>{title}</div>
        <div style={{ fontFamily: MONO, fontSize: 30, color: C.sub, marginTop: 16, lineHeight: 1.5, height: 90 }}>
          {who.map(([s, w], i) => (
            <div key={i} style={{ opacity: clamp(ramp(t, w - 0.05, w + 0.1) * 3) }}>{s}</div>
          ))}
        </div>
      </div>
      {tag}
      {hi > 0 ? <Ticks s={18} off={-11} k={eBack(hi)} /> : null}
    </div>
  );
};
const Licence: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.free - 0.38 || t > A.slam - 0.1) return null;
  const enter = eOut(ramp(t, A.free - 0.36, A.free - 0.02));
  const out = eIn(ramp(t, A.slam - 0.64, A.slam - 0.24)); // keyed to the keyword: "Comment"→"VIDEO" gap is 0.4 s here
  const push = lerp(1, 1.04, eInOut(ramp(t, A.free, A.slam)));
  const paid = ramp(t, A.companies - 0.04, A.companies + 0.2);
  const hi = ramp(t, ws(28) - 0.02, ws(28) + 0.2); // "need" — lands before the fly-up starts
  return (
    <div style={{ ...fill, transform: `translateX(${1400 * (1 - enter)}px) translateY(${-1500 * out}px)` }}>
      <div style={{ ...abs({ left: 50, top: 640 }), transform: `rotate(${0.8 + Math.sin(t * 0.9) * 0.3}deg) scale(${push})`, transformOrigin: "50% 20%" }}>
        <Card w={980}>
          <Bar title="LICENSE.md" />
          <div style={{ padding: "16px 40px 44px" }}>
            <Row t={t} at={A.freeW} dim={0.35} title="Free" who={[["individuals", A.creators], ["≤ 3 employees · non-profits", A.tiny]]} tag={<span style={{ transform: `scale(${pop(t, A.freeW)})` }}><Tag text="✓ free" kind="green" size={32} /></span>} />
            <Row
              t={t}
              at={A.but}
              title="Company licence"
              who={[["for-profit companies", A.but + 0.1], ["with 4+ employees", A.companies]]}
              hi={hi}
              dim={0.35}
              tag={
                <span style={{ display: "inline-block", transform: `scale(${lerp(1.9, 1, eOut(paid))}) rotate(${(1 - eOut(paid)) * -8}deg)`, opacity: clamp(paid * 3) }}>
                  <span style={{ display: "inline-flex", background: C.peach, borderRadius: 30, padding: "10px 26px", fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.ink }}>paid</span>
                </span>
              }
            />
            <div style={{ fontFamily: MONO, fontSize: 24, color: C.lead, marginTop: 30 }}>terms per LICENSE.md · Nov 2026</div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/** [t, scale, dx, dy] — a slow camera that never settles. */
const CAM: CamKey[] = [
  [0, 1.06, 0, 10],
  [A.called, 1.0, 0, 0],
  [A.free, 1.04, 0, -8],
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
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta, text: "● recreated demo · not affiliated with Remotion" }} />
          <Headline t={t} words={WORDS} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Repo t={t} />
      <Licence t={t} />
      <Name t={t} />
      <Wipe t={t} a={A.slam - 0.5} b={A.slam - 0.14} />
      <KeywordCta t={t} keyword={KEYWORD} a={A.slam - 0.55} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const RemotionTestReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDS} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
