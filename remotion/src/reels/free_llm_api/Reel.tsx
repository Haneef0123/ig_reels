import { CameraMotionBlur } from "@remotion/motion-blur";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Chrome, DarkBg, Headline, KeywordCta, ReelAudio, Stage, Wipe, type CamKey } from "../../theme/kit";
import { C, DISPLAY, FPS, MONO, PGRAD, SALMON_BG, SALMON_GRID, abs, clamp, eBack, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../theme/lib";
import { Bar, Card, ClaudeMark, Cursor, Pill, RepoIcon, Tag, Ticks } from "../../theme/ui";
import { A, BED, CHROME, HB, KEY, KEYWORD, LINK, MARKS, VOICE, WORDS as WORDLIST, cues, darkW, salmonW, ws } from "./script";

/**
 * free_llm_api × haneefbuilds — 9:16 Instagram reel, rebuilt on the kit.
 *
 * Look: house paper grid, one salmon accent, white cards, mono labels, two-tone headline.
 * Motion: a camera that never settles, 16-sample motion blur, and every scene leaves with a move the next one
 * inherits (push into the agent → fly-up → slide → push into the repo → salmon frame → collapse into a tile →
 * fly-up → whip → push into the key → terminal morph → route → fly-up → push into the dark → slam → wipe → CTA).
 * Every event is keyed to a spoken word (script.tsx), so a new take re-times the film.
 */

/* ---------------------------------------------------------------- small parts */
const Sparkle: React.FC<{ size: number; color?: string }> = ({ size, color = C.card }) => (
  <svg width={size} height={size} viewBox="-14 -14 28 28">
    <path d="M0 -13 L3.6 -3.6 L13 0 L3.6 3.6 L0 13 L-3.6 3.6 L-13 0 L-3.6 -3.6 Z" fill={color} />
  </svg>
);
const Dot: React.FC<{ on: number; size?: number }> = ({ on, size = 14 }) => (
  <span style={{ display: "inline-block", width: size, height: size, borderRadius: size / 2, background: on > 0.5 ? C.green : C.cardLine, flex: "none" }} />
);

/* ================================================================ 1 · the price (0 → agent) */
const Price: React.FC<{ t: number }> = ({ t }) => {
  if (t > A.agent + 0.05) return null;
  const push = eIn(ramp(t, A.agent - 0.42, A.agent + 0.02));
  const flip = eOut(ramp(t, A.free - 0.04, A.free + 0.18));
  const sticker = pop(t, ws(3) - 0.05, 0.3);
  const caret = Math.floor(t * 4) % 2;
  return (
    <div style={{ ...fill, transformOrigin: "540px 780px", transform: `scale(${1 + push * 2.6})` }}>
      <div style={{ ...abs({ left: 60, top: 650 }), transform: `rotate(${-1.2 + Math.sin(t * 0.8) * 0.22}deg)` }}>
        <div style={{ ...abs({ left: 676, top: -30, zIndex: 2, whiteSpace: "nowrap" }), transform: `rotate(${lerp(-14, -5, eOut(sticker))}deg) scale(${lerp(1.7, 1, eOut(sticker))})`, opacity: clamp(sticker * 3) }}>
          <span style={{ display: "inline-block", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 12, padding: "12px 22px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, color: C.ink, boxShadow: "0 14px 30px -12px rgba(151,83,60,.55)" }}>
            I don&apos;t recommend this
          </span>
        </div>
        <Card w={960}>
          <Bar title="claude code · billing" />
          <div style={{ padding: "30px 52px 42px" }}>
            <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.16em", color: C.sub }}>YOUR MONTHLY PLAN</div>
            <div style={{ position: "relative", height: 186, marginTop: 8 }}>
              <div style={{ ...abs({ inset: 0 }), display: "flex", alignItems: "baseline", gap: 20, opacity: 1 - flip, transform: `translateY(${-34 * flip}px)` }}>
                <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, letterSpacing: "-0.055em", lineHeight: 1, color: C.ink }}>$24.89</span>
                <span style={{ fontFamily: DISPLAY, fontSize: 42, color: C.sub }}>/ month</span>
              </div>
              <div style={{ ...abs({ inset: 0 }), display: "flex", alignItems: "baseline", gap: 20, opacity: clamp(flip * 2), transform: `scale(${lerp(1.45, 1, eBack(clamp(flip)))})`, transformOrigin: "0 62%" }}>
                <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 176, letterSpacing: "-0.055em", lineHeight: 1, color: C.peachInk }}>$0</span>
                <span style={{ fontFamily: DISPLAY, fontSize: 42, color: C.sub }}>/ month</span>
              </div>
            </div>
            <div style={{ position: "relative", height: 58, marginTop: 10 }}>
              <span style={{ ...abs({ left: 0, top: 4 }), opacity: 1 - flip }}><Tag text="the paid way" kind="grey" /></span>
              <span style={{ ...abs({ left: 0, top: 4 }), opacity: clamp(flip * 2), transform: `scale(${eBack(clamp(flip))})`, transformOrigin: "0 50%" }}><Tag text="the free way ✓" kind="green" /></span>
            </div>
            <div style={{ marginTop: 26, background: C.ink, borderRadius: 18, padding: "22px 26px", fontFamily: MONO, fontSize: 26, lineHeight: 1.55, color: "#F2EDE6" }}>
              <div>
                <span style={{ color: C.peach }}>$</span> claude &quot;build the landing page&quot;
                <span style={{ color: C.peachLn, opacity: caret ? 1 : 0.15 }}>▌</span>
              </div>
              <div style={{ color: "#8F8A93", marginTop: 4 }}>· no key, no card — just a repo</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 2 · the agent (agent → brain) */
const Agent: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.agent - 0.35 || t > A.brain + 0.05) return null;
  const enter = eOut(ramp(t, A.agent - 0.35, A.agent + 0.03));
  const exit = eIn(ramp(t, A.brain - 0.36, A.brain - 0.02));
  const caret = Math.floor(t * 4) % 2;
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${1200 * (1 - enter) - 1500 * exit}px) scale(${lerp(1.1, 1, enter)})` }}>
      <div style={abs({ left: 60, top: 650 })}>
        <Card w={960}>
          <Bar title="claude code" />
          <div style={{ padding: "36px 52px 44px" }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 94, letterSpacing: "-0.045em", lineHeight: 1 }}>Claude Code</div>
            <div style={{ fontFamily: DISPLAY, fontSize: 36, color: C.sub, marginTop: 12 }}>the agent — the thing you actually talk to.</div>
            <div style={{ marginTop: 30, background: C.ink, borderRadius: 20, padding: "26px 30px", fontFamily: MONO, fontSize: 27, lineHeight: 1.7, color: "#F2EDE6" }}>
              <div><span style={{ color: C.peach }}>&gt;</span> claude</div>
              <div style={{ color: "#8F8A93" }}>● reading 14 files…</div>
              <div style={{ opacity: clamp(ramp(t, ws(14), ws(16))) }}>
                <span style={{ color: C.green }}>✓</span> plan ready — 6 edits
              </div>
              <div style={{ color: C.peachLn, opacity: caret ? 1 : 0.15 }}>▌</div>
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 28, height: 60, alignItems: "center" }}>
              <span style={{ transform: `scale(${pop(t, ws(14) - 0.05)})` }}><Tag text="agent" kind="salmon" /></span>
              <span style={{ transform: `scale(${pop(t, ws(16) - 0.05)})` }}><Tag text="terminal" /></span>
              <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 24, color: C.sub }}>~/.claude</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 3 · the brain (brain → swap) */
const Brain: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.brain - 0.34 || t > A.swap + 0.05) return null;
  const enter = eOut(ramp(t, A.brain - 0.34, A.brain + 0.02));
  const exit = eIn(ramp(t, A.swap - 0.34, A.swap - 0.02));
  const meter = ramp(t, ws(20) - 0.02, ws(22) + 0.2);
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${1100 * (1 - enter)}px) translateX(${-1600 * exit}px)` }}>
      <div style={abs({ left: 60, top: 660 })}>
        <Card w={960}>
          <Bar title="the model" />
          <div style={{ padding: "34px 50px 44px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <span style={{ display: "inline-grid", placeItems: "center", width: 118, height: 118, borderRadius: 30, background: C.peachLt, border: `2px solid #F2C9B4` }}>
                <ClaudeMark size={70} />
              </span>
              <div>
                <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 92, letterSpacing: "-0.045em", lineHeight: 1 }}>Claude</div>
                <div style={{ fontFamily: MONO, fontSize: 24, color: C.sub, marginTop: 8 }}>the brain · billed per token</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 28 }}>
              <Pill text="$20 / month" display size={30} />
              <Tag text="input + output" size={26} />
            </div>
            <div style={{ marginTop: 34, fontFamily: MONO, fontSize: 24, color: C.sub, letterSpacing: "0.14em" }}>TOKENS, EVERY MESSAGE</div>
            <div style={{ display: "flex", gap: 8, marginTop: 14, alignItems: "flex-end", height: 74 }}>
              {Array.from({ length: 16 }, (_, i) => (
                <span key={i} style={{ flex: 1, height: `${lerp(16, 34 + Math.abs(Math.sin(i * 1.7)) * 66, clamp(meter * 1.3 - i * 0.02))}%`, borderRadius: 6, background: i % 4 === 3 ? C.peachLn : C.peach, opacity: clamp(meter * 1.4 - i * 0.02) }} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 12 }}>
              <span>$0.000003 / token</span>
              <span style={{ color: C.peachInk }}>every single time</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 4 · the swap (swap → called, pushes into the repo) */
const Swap: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.swap - 0.34 || t > A.called + 0.04) return null;
  const enter = eOut(ramp(t, A.swap - 0.34, A.swap + 0.02));
  const swap = eOut(ramp(t, ws(28) - 0.04, ws(28) + 0.34));
  const push = eIn(ramp(t, A.called - 0.42, A.called + 0.02));
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateX(${1500 * (1 - enter)}px) scale(${1 + push * 3.4})`, transformOrigin: "762px 900px" }}>
      <div style={abs({ left: 60, top: 660 })}>
        <Card w={960}>
          <Bar title="swap the brain" />
          <div style={{ padding: "40px 44px 46px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ width: 358, height: 236, borderRadius: 22, background: C.soft, border: `3px solid ${C.cardLine}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, opacity: 1 - swap * 0.45, transform: `scale(${1 - swap * 0.04})` }}>
                <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 52, color: C.lead }}>Claude</span>
                <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>the brain you pay for</span>
              </div>
              <span style={{ fontFamily: DISPLAY, fontSize: 56, color: C.peachInk, transform: `translateX(${swap * 8}px)` }}>→</span>
              <div style={{ width: 358, height: 236, borderRadius: 22, background: C.peachLt, border: `3px solid ${C.peachLn}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, transform: `scale(${lerp(0.9, 1.02, eBack(clamp(swap), 1.4))})`, boxShadow: swap > 0 ? "0 20px 36px -18px rgba(151,83,60,.5)" : "none" }}>
                <RepoIcon size={44} />
                <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 40, color: C.ink }}>freellmapi</span>
                <span style={{ fontFamily: MONO, fontSize: 22, color: C.peachD }}>the free brain</span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 30, height: 58 }}>
              <Tag text="MIT · public" kind="green" size={26} />
              <Tag text="one line in your config" size={26} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 5 · the name, full salmon (called → stacks) */
const TILE0 = { x: 162, y: 1018 }; // centre of the provider grid's first tile, where this frame collapses to
const Smear: React.FC<{ t: number; at: number; children: React.ReactNode }> = ({ t, at, children }) => {
  const p = ramp(t, at - 0.02, at + 0.16);
  return <span style={{ display: "inline-block", opacity: clamp(p * 2.5), transformOrigin: "0 50%", transform: `translateX(${(1 - eOut(p)) * 300}px) scaleX(${1 + (1 - eOut(p)) * 0.45})` }}>{children}</span>;
};
const Name: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.called - 0.14 || t > A.stacks + 0.04) return null;
  const g = eInOut(ramp(t, A.called - 0.14, A.called + 0.22));
  const c = ramp(t, A.stacks - 0.32, A.stacks + 0.02);
  const ce = eInOut(c);
  const w0 = lerp(760, 1080, g);
  const h0 = lerp(380, 1920, g);
  const w = lerp(w0, 96, ce);
  const h = lerp(h0, 96, ce);
  const cx = lerp(540, TILE0.x, ce);
  const cy = lerp(900, TILE0.y, ce);
  const k = Math.min(w / 1080, h / 1920);
  const box = ramp(t, ws(35) + 0.06, ws(35) + 0.3);
  return (
    <div style={{ ...abs({ left: cx - w / 2, top: cy - h / 2, width: w, height: h }), borderRadius: lerp(0, 16, ce), overflow: "hidden", background: SALMON_BG, transform: `rotate(${Math.sin(c * Math.PI) * -18}deg)`, boxShadow: ce > 0 ? "0 10px 24px -8px rgba(151,83,60,.5)" : "none" }}>
      <div style={{ ...fill, ...SALMON_GRID, opacity: 1 - ce }} />
      <div style={{ ...abs({ left: (w - 1080) / 2, top: (h - 1920) / 2, width: 1080, height: 1920 }), transform: `scale(${k})`, opacity: clamp((g - 0.42) * 3) * (1 - ce) }}>
        <div style={{ ...abs({ left: 70, top: 660, width: 940, height: 600 }), border: `4px solid ${C.peachD}`, borderRadius: 16, opacity: box, transform: `scale(${lerp(1.05, 1, eOut(box))})` }}>
          <Ticks s={24} off={-14} color={C.peachD} k={eBack(box)} />
        </div>
        <div style={{ ...abs({ left: 70, top: 660, width: 940, height: 600 }), display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 196, lineHeight: 0.94, letterSpacing: "-0.06em", color: C.ink }}>
          <Smear t={t} at={A.api}>Free</Smear>
          <div>
            <Smear t={t} at={ws(34)}>LLM</Smear> <Smear t={t} at={ws(35)}>API.</Smear>
          </div>
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: 1360 }), textAlign: "center", transform: `scale(${pop(t, ws(34) + 0.12)})` }}>
          <Pill text="github.com/tashfeenahmed/freellmapi" dot={C.peachD} size={28} />
        </div>
        <div style={{ ...abs({ left: 0, right: 0, top: 1470 }), display: "flex", justifyContent: "center", gap: 14, transform: `scale(${pop(t, ws(34) + 0.3)})` }}>
          <Tag text="MIT · public" kind="green" size={26} />
          <Tag text="as of Nov 2026" size={26} />
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 6 · 87 providers (stacks → add) */
const Providers: React.FC<{ t: number; tq: number }> = ({ t, tq }) => {
  if (t < A.stacks - 0.3 || t > A.add + 0.05) return null;
  const exit = eIn(ramp(t, A.add - 0.36, A.add - 0.02));
  const card = eOut(ramp(t, A.stacks - 0.18, A.stacks + 0.18));
  const n = Math.round(87 * eOut(ramp(tq, A.stacks + 0.02, A.prov)));
  const step = (A.prov - A.stacks - 0.26) / 5;
  return (
    <div style={{ ...fill, transform: `translateY(${-1600 * exit}px)` }}>
      <div style={{ ...abs({ left: 50, top: 610 }), opacity: card, transform: `scale(${lerp(0.96, 1, card)})` }}>
        <Card w={980} h={300}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 26, padding: "44px 56px 0" }}>
            <span style={{ fontFamily: DISPLAY, fontSize: 186, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.8 }}>{n}</span>
            <div style={{ paddingBottom: 12 }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 54, fontWeight: 800, letterSpacing: "-0.03em" }}>free AI providers</div>
              <div style={{ fontFamily: MONO, fontSize: 24, color: C.sub, marginTop: 8 }}>1,313 endpoints · one tray</div>
            </div>
            <span style={{ marginLeft: "auto", paddingBottom: 16 }}><Pill text="no card" dot={C.green} size={24} /></span>
          </div>
        </Card>
      </div>
      {Array.from({ length: 40 }, (_, i) => {
        const row = Math.floor(i / 8);
        const col = i % 8;
        const p = ramp(t, A.stacks + row * step + col * 0.02, A.stacks + row * step + col * 0.02 + 0.26);
        if (p <= 0) return null;
        return (
          <div key={i} style={{ ...abs({ left: 114 + col * 108, top: 960 + row * 108, width: 96, height: 96 }), borderRadius: 20, background: i % 3 === 0 ? C.peachLt : C.card, border: `2px solid ${i % 3 === 0 ? "#F2C9B4" : C.cardLine}`, display: "grid", placeItems: "center", boxShadow: "0 8px 18px -10px rgba(70,58,46,.35)", opacity: clamp(p * 3), transform: `scale(${0.5 + 0.5 * eBack(p)})` }}>
            <Sparkle size={34} color={i % 3 === 0 ? C.peachLn : C.peach} />
          </div>
        );
      })}
    </div>
  );
};

/* ================================================================ 7 · free keys → 10 billion tokens (add → brands) */
const KEYS = ["GEMINI_API_KEY", "QWEN_API_KEY", "DEEPSEEK_API_KEY"];
const Tokens: React.FC<{ t: number; tq: number }> = ({ t, tq }) => {
  if (t < A.add - 0.34 || t > A.brands + 0.05) return null;
  const enter = eOut(ramp(t, A.add - 0.34, A.add + 0.02));
  const exit = eIn(ramp(t, A.brands - 0.36, A.brands - 0.02));
  const toks = Math.round(10_100_000_000 * eOut(ramp(tq, A.tokens, A.billion + 0.3)));
  const bar = eOut(ramp(t, A.tokens, A.billion + 0.34));
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${1100 * (1 - enter)}px) translateX(${-1600 * exit}px)` }}>
      <div style={abs({ left: 60, top: 630 })}>
        <Card w={960}>
          <Bar title="free tier · monthly" />
          <div style={{ padding: "32px 50px 42px" }}>
            <div style={{ fontFamily: MONO, fontSize: 23, letterSpacing: "0.18em", color: C.sub }}>FREE TOKENS / MONTH</div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 76, letterSpacing: "-0.04em", color: C.ink, lineHeight: 1.15, marginTop: 4, whiteSpace: "nowrap" }}>{toks.toLocaleString("en-US")}</div>
            <div style={{ marginTop: 14, height: 16, borderRadius: 8, background: C.soft, overflow: "hidden" }}>
              <div style={{ width: `${bar * 100}%`, height: "100%", background: PGRAD }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontFamily: MONO, fontSize: 22, color: C.sub }}>
              <span>0</span>
              <span style={{ color: C.peachInk }}>10.1 billion</span>
            </div>
            <div style={{ height: 2, background: "#EFECE7", margin: "28px 0 24px" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: MONO, fontSize: 23, color: C.sub, letterSpacing: "0.14em" }}>ADD YOUR FREE KEYS</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
              {KEYS.map((k, i) => (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 14, opacity: clamp(ramp(t, ws(46 + i) - 0.04, ws(46 + i) + 0.18) * 3), transform: `translateX(${(1 - eOut(ramp(t, ws(46 + i) - 0.04, ws(46 + i) + 0.22))) * 40}px)` }}>
                  <Dot on={t > ws(46 + i) ? 1 : 0} />
                  <span style={{ fontFamily: MONO, fontSize: 25, color: C.ink }}>{k}</span>
                  <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: C.green }}>saved ✓</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 8 · one key (brands → trick, pushes into the key) */
const BRANDS = ["Gemini", "Qwen", "DeepSeek"];
const OneKey: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.brands - 0.34 || t > A.trick - 0.02) return null;
  const enter = eOut(ramp(t, A.brands - 0.34, A.brands - 0.02));
  const push = eIn(ramp(t, A.trick - 0.36, A.trick - 0.06));
  const at = [A.brands, A.qwen, A.deep];
  const key = pop(t, A.onekey - 0.04, 0.32);
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateX(${1500 * (1 - enter)}px) scale(${1 + push * 3.2})`, transformOrigin: "540px 1060px" }}>
      <div style={abs({ left: 60, top: 640 })}>
        <Card w={960}>
          <Bar title="one key" />
          <div style={{ padding: "40px 50px 44px" }}>
            <div style={{ display: "flex", gap: 16 }}>
              {BRANDS.map((b, i) => (
                <div key={b} style={{ flex: 1, height: 132, borderRadius: 22, background: C.card, border: `3px solid ${C.peachLn}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, transform: `scale(${pop(t, at[i] - 0.05)})`, opacity: clamp(ramp(t, at[i] - 0.08, at[i] + 0.12) * 3) }}>
                  <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 38, letterSpacing: "-0.02em" }}>{b}</span>
                  <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>free tier</span>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 18, opacity: clamp(ramp(t, A.brands + 0.08, A.brands + 0.4) * 3) }}>
              three free tiers · one endpoint · rotates when one runs out
            </div>
            <svg width={860} height={120} viewBox="0 0 860 120" style={{ marginTop: 6 }}>
              <path d="M430 6 L430 96" stroke={C.peachLn} strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" opacity={eOut(ramp(t, A.brands + 0.1, A.brands + 0.45))} />
              <path d="M410 84 L430 104 L450 84" stroke={C.peachLn} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={eOut(ramp(t, A.brands + 0.1, A.brands + 0.45))} />
            </svg>
            <div style={{ position: "relative", height: 108 }}>
              <div style={{ ...abs({ left: 0, right: 0, top: 0 }), display: "flex", justifyContent: "center", opacity: 1 - clamp(key * 2) }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 18, border: `3px dashed ${C.cardLine}`, borderRadius: 30, padding: "18px 34px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 56, letterSpacing: "-0.03em", color: C.lead }}>
                  <span style={{ fontFamily: MONO, fontWeight: 400, fontSize: 28, color: C.sub }}>.env</span> one key
                </span>
              </div>
              <div style={{ ...abs({ left: 0, right: 0, top: 0 }), display: "flex", justifyContent: "center", transform: `scale(${key})`, opacity: clamp(key * 3) }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 18, background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 30, padding: "18px 34px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 56, letterSpacing: "-0.03em", boxShadow: "0 22px 40px -18px rgba(151,83,60,.55)" }}>
                  <span style={{ fontFamily: MONO, fontWeight: 400, fontSize: 28, color: C.peachD }}>.env</span> one key
                </span>
              </div>
            </div>
            <div style={{ textAlign: "center", fontFamily: MONO, fontSize: 23, color: C.sub, marginTop: 18, opacity: clamp(ramp(t, A.onekey + 0.1, A.onekey + 0.3) * 3) }}>three brands, one variable, zero bills</div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 9 · the trick (trick → server) */
const Trick: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.trick - 0.3 || t > A.server + 0.06) return null;
  const enter = eOut(ramp(t, A.trick - 0.3, A.trick + 0.02));
  const exit = eIn(ramp(t, A.server - 0.3, A.server - 0.02));
  const flip = eInOut(ramp(t, ws(67) - 0.04, ws(67) + 0.14));
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${900 * (1 - enter) - 1600 * exit}px) rotate(${(1 - enter) * 2}deg)` }}>
      <div style={abs({ left: 90, top: 750 })}>
        <Card w={900} style={{ padding: "40px 46px 44px" }}>
          <div style={{ fontFamily: MONO, fontSize: 23, letterSpacing: "0.18em", color: C.sub }}>THE SWITCH</div>
          <div style={{ position: "relative", marginTop: 24, height: 150, borderRadius: 75, background: C.soft, border: `3px solid ${C.cardLine}` }}>
            <div style={{ ...abs({ left: 8, top: 8, width: 330, height: 128, borderRadius: 64, background: flip > 0.5 ? C.peach : C.ink, transform: `translateX(${flip * 400}px)`, transition: "none", display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, color: flip > 0.5 ? C.ink : C.cream }) }}>
              {flip > 0.5 ? "free models" : "Claude"}
            </div>
            <span style={{ ...abs({ left: 44, top: 46, fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, color: C.lead, opacity: flip }) }}>Claude</span>
            <span style={{ ...abs({ right: 44, top: 46, fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, color: C.lead, opacity: 1 - flip }) }}>free</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24, fontFamily: MONO, fontSize: 22, color: C.sub }}>
            <span>same API</span>
            <span style={{ color: C.peachInk }}>different brain</span>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 10-11 · the local server → the route (server → when) */
const CMD = "npx freellmapi setup-claude";
const Pipe: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.server - 0.3 || t > A.when + 0.05) return null;
  const enter = eOut(ramp(t, A.server - 0.3, A.server + 0.03));
  const exit = eIn(ramp(t, A.when - 0.34, A.when - 0.02));
  const morph = eInOut(ramp(t, A.so - 0.14, A.so + 0.14));
  const typed = Math.floor(ramp(t, A.server + 0.02, A.server + 0.8) * CMD.length);
  const live = ramp(t, A.server + 0.85, A.server + 1.05);
  const caret = Math.floor(t * 4) % 2;
  const pulse = (t * 0.9) % 1;
  const d1 = eOut(ramp(t, A.thinks - 0.04, A.thinks + 0.5));
  const d2 = eOut(ramp(t, A.every - 0.04, A.every + 0.55));
  const packet1 = ramp(t, A.thinks, A.every - 0.06);
  const packet2 = ramp(t, A.every, A.freeModel + 0.2);
  return (
    <div style={{ ...fill, transform: `translateY(${1100 * (1 - enter) - 1600 * exit}px) scale(${lerp(1.04, 1, enter)})` }}>
      <div style={abs({ left: 60, top: 610 })}>
        <Card w={960} h={770}>
          <Bar
            title={
              <>
                <span style={{ position: "absolute", opacity: 1 - morph }}>localhost</span>
                <span style={{ display: "inline-block", opacity: morph }}>the route</span>
              </>
            }
          />
          {/* terminal face */}
          <div style={{ ...abs({ left: 0, right: 0, top: 84 }), padding: "34px 46px", opacity: 1 - morph, transform: `translateY(${-40 * morph}px)` }}>
            <div style={{ background: "#26241F", borderRadius: 22, padding: "30px 32px", fontFamily: MONO, fontSize: 27, lineHeight: 1.75, color: "#F2EDE6", minHeight: 250 }}>
              <div>
                <span style={{ color: C.peach }}>$</span> {CMD.slice(0, typed)}
                <span style={{ color: C.peachLn, opacity: caret ? 1 : 0.15 }}>▌</span>
              </div>
              <div style={{ color: "#9BD8B4", opacity: clamp(live * 2) }}>listening on localhost:4141</div>
              <div style={{ color: "#8F8A93", opacity: clamp(live * 2) }}>· claude-compatible endpoint</div>
              <div style={{ color: "#8F8A93", opacity: clamp(ramp(t, A.server + 1.0, A.server + 1.2) * 3) }}>· 87 providers ready</div>
              <div style={{ color: "#8F8A93", opacity: clamp(ramp(t, A.server + 1.12, A.server + 1.32) * 3) }}>· no key for Claude needed</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 24 }}>
              <span style={{ transform: `scale(${pop(t, A.server + 0.5)})` }}><Tag text="speaks Claude's API" kind="salmon" /></span>
              <span style={{ transform: `scale(${pop(t, A.speaks + 0.12)})` }}><Tag text="runs on your machine" /></span>
              <span style={{ marginLeft: "auto", position: "relative", width: 26, height: 26 }}>
                <span style={{ ...fill, borderRadius: 13, background: C.green, opacity: clamp(live * 2) }} />
                <span style={{ ...abs({ inset: -10 }), borderRadius: 24, border: `2px solid ${C.green}`, opacity: (1 - pulse) * 0.5 * live }} />
              </span>
            </div>
            <div style={{ marginTop: 24, fontFamily: MONO, fontSize: 22, color: C.sub }}>
              <div style={{ display: "flex", justifyContent: "space-between", letterSpacing: "0.12em", fontSize: 21 }}>
                <span>REQUEST LOG</span><span>LOCAL ONLY</span>
              </div>
              {[
                ["12:04:11", "200", "gemini", C.greenT],
                ["12:04:14", "200", "qwen", C.greenT],
                ["12:04:18", "429 → next", "deepseek", C.peachInk],
              ].map(([time, code, model, color], k) => (
                <div key={time} style={{ display: "flex", alignItems: "center", gap: 16, height: 46, borderBottom: k < 2 ? "2px solid #F2EFEA" : "none", opacity: clamp(ramp(t, A.server + 0.95 + k * 0.1, A.server + 1.15 + k * 0.1) * 3) }}>
                  <span>{time}</span>
                  <span style={{ color: String(color) }}>{code}</span>
                  <span style={{ marginLeft: "auto", color: C.ink }}>{model}</span>
                </div>
              ))}
            </div>
          </div>
          {/* route face */}
          <div style={{ ...abs({ left: 0, right: 0, top: 84 }), padding: "20px 44px 0", opacity: morph }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.14em", color: C.sub }}>ONE REQUEST</span>
              <span style={{ marginLeft: "auto", opacity: clamp(ramp(t, A.every - 0.02, A.every + 0.18) * 3) }}><Tag text="never reaches Claude" kind="salmon" size={23} /></span>
            </div>
            {/* node: claude code */}
            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 18, background: C.ink, borderRadius: 20, padding: "18px 24px", minHeight: 108 }}>
              <span style={{ fontFamily: MONO, fontSize: 23, color: C.peach }}>claude code</span>
              <span style={{ marginLeft: "auto", fontFamily: DISPLAY, fontSize: 27, color: "#CFC9C1" }}>&quot;build the page&quot;</span>
              <Cursor size={34} />
            </div>
            {/* connector 1 */}
            <svg width={872} height={54} viewBox="0 0 872 54">
              <path d="M436 4 L436 40" stroke={C.peachLn} strokeWidth={6} strokeLinecap="round" strokeDasharray={36} strokeDashoffset={36 * (1 - d1)} />
              {d1 > 0.9 ? <path d="M416 30 L436 50 L456 30" stroke={C.peachLn} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
              {packet1 > 0 && packet1 < 1 ? <rect x={430} y={4 + 92 * packet1} width={12} height={12} rx={3} fill={C.peach} /> : null}
              <text x={690} y={32} textAnchor="middle" fontFamily={MONO} fontSize={21} fill={C.sub} opacity={d1}>thinks Claude</text>
            </svg>
            {/* node: localhost */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 20, padding: "18px 24px", minHeight: 108 }}>
              <span style={{ fontFamily: MONO, fontSize: 24, color: C.ink }}>localhost:4141</span>
              <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 22, color: C.peachD }}>speaks the same language</span>
            </div>
            {/* connector 2 */}
            <svg width={872} height={54} viewBox="0 0 872 54">
              <path d="M436 4 L436 40" stroke={C.peachLn} strokeWidth={6} strokeLinecap="round" strokeDasharray={36} strokeDashoffset={36 * (1 - d2)} />
              {d2 > 0.9 ? <path d="M416 30 L436 50 L456 30" stroke={C.peachLn} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
              {packet2 > 0 && packet2 < 1 ? <rect x={430} y={4 + 92 * packet2} width={12} height={12} rx={3} fill={C.peach} /> : null}
              <text x={690} y={32} textAnchor="middle" fontFamily={MONO} fontSize={21} fill={C.sub} opacity={d2}>actually free</text>
            </svg>
            {/* node: free model */}
            <div style={{ background: C.card, border: `3px solid ${C.cardLine}`, borderRadius: 20, padding: "18px 24px", minHeight: 168 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>a free model answers</span>
                <span style={{ marginLeft: "auto", transform: `scale(${pop(t, A.freeModel - 0.02)})` }}><Tag text="free tier" kind="green" size={23} /></span>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
                {["Gemini", "Qwen", "DeepSeek"].map((b) => (
                  <span key={b} style={{ flex: 1, textAlign: "center", borderRadius: 14, background: b === "Gemini" ? C.peachLt : C.soft, border: `2px solid ${b === "Gemini" ? "#F2C9B4" : C.cardLine}`, padding: "10px 0", fontFamily: DISPLAY, fontWeight: 800, fontSize: 28 }}>{b}</span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

/* ================================================================ 12 · failover (when → catch, pushes into the dark) */
const Failover: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.when - 0.3 || t > A.catch - 0.02) return null;
  const enter = eOut(ramp(t, A.when - 0.3, A.when + 0.03));
  const push = eIn(ramp(t, A.catch - 0.46, A.catch - 0.08));
  const out = ramp(t, A.runsOut - 0.04, A.runsOut + 0.18);
  const jump = eBack(clamp(ramp(t, A.jumps - 0.04, A.jumps + 0.2)));
  const row = (name: string, state: "dead" | "next" | "queued") => {
    const dead = state === "dead";
    const next = state === "next";
    return (
      <div key={name} style={{ display: "flex", alignItems: "center", gap: 18, height: 132, borderRadius: 22, padding: "0 26px", background: next ? C.peachLt : dead ? C.soft : C.card, border: `3px solid ${next ? C.peachLn : dead ? C.cardLine : C.cardLine}`, opacity: dead ? lerp(1, 0.55, out) : next ? clamp((jump - 1) * 3 + 1) : 0.7, transform: `scale(${next ? 0.94 + 0.06 * jump : 1})` }}>
        <span style={{ width: 74, height: 74, borderRadius: 18, background: next ? C.peach : dead ? "#E6E2DB" : C.soft, display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, color: next ? C.ink : C.lead }}>{name.slice(0, 2)}</span>
        <div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 42, letterSpacing: "-0.02em", color: dead ? C.lead : C.ink, textDecoration: dead ? "line-through" : "none", textDecorationColor: C.peachLn }}>{name}</div>
          <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>{next ? "answering now" : dead ? "out of tokens" : "queued"}</div>
        </div>
        <span style={{ marginLeft: "auto" }}>
          {dead ? <Tag text="limit reached" kind="dark" size={23} /> : next ? <Tag text="next ✓" kind="green" size={23} /> : <Tag text="waiting" size={23} />}
        </span>
      </div>
    );
  };
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2), transform: `translateY(${1100 * (1 - enter)}px) scale(${1 + push * 3})`, transformOrigin: "540px 980px" }}>
      <div style={abs({ left: 70, top: 630 })}>
        <Card w={940} style={{ padding: "36px 40px 40px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ fontFamily: MONO, fontSize: 23, letterSpacing: "0.16em", color: C.sub }}>FAILOVER QUEUE</span>
            <span style={{ marginLeft: "auto" }}><Pill text="automatic" dot={C.peach} size={23} /></span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 22 }}>
            {row("Gemini", "dead")}
            <svg width={860} height={46} viewBox="0 0 860 46">
              <path d="M430 4 L430 30" stroke={C.peachLn} strokeWidth={5} strokeLinecap="round" strokeDasharray={26} strokeDashoffset={26 * (1 - ramp(t, A.jumps - 0.02, A.jumps + 0.2))} />
              <path d="M414 22 L430 40 L446 22" stroke={C.peachLn} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ramp(t, A.jumps, A.jumps + 0.18)} />
              <text x={500} y={30} fontFamily={MONO} fontSize={21} fill={C.peachInk} opacity={ramp(t, A.jumps, A.jumps + 0.2)}>jumps, no key swap</text>
            </svg>
            {row("Qwen", "next")}
            {row("DeepSeek", "queued")}
          </div>
        </Card>
      </div>
      <div style={{ ...fill, background: C.darkD, opacity: clamp(push * 2) }} />
    </div>
  );
};

/* ================================================================ 13 · the truth, full dark (catch → great) */
const Truth: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.catch - 0.2 || t > A.great + 0.16) return null;
  const on = ramp(t, A.catch - 0.14, A.catch);
  const off = ramp(t, A.great - 0.12, A.great + 0.12);
  const q = pop(t, A.catch - 0.03, 0.3);
  const claude = ramp(t, A.notReal - 0.04, A.notReal + 0.12);
  const strike = ramp(t, A.real - 0.03, A.real + 0.24);
  const stamp = pop(t, ws(110) - 0.02, 0.3);
  const dolly = lerp(1, 1.06, ramp(t, A.catch, A.great));
  return (
    <div style={{ ...fill, opacity: on * (1 - off) }}>
      <DarkBg t={t} />
      <div style={{ ...fill, transform: `scale(${dolly})` }}>
        {/* the catch */}
        <div style={{ ...fill, opacity: 1 - ramp(t, A.notReal - 0.02, A.notReal + 0.1) }}>
          <div style={{ ...abs({ left: 0, right: 0, top: 760 }), textAlign: "center", fontFamily: MONO, fontSize: 32, letterSpacing: "0.34em", color: "#9A948B" }}>ONE CATCH</div>
          <div style={{ ...abs({ left: 0, right: 0, top: 810 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 420, lineHeight: 1, color: C.peach, transform: `scale(${lerp(1.8, 1, eOut(q))})`, opacity: clamp(q * 3) }}>?</div>
        </div>
        {/* not real Claude */}
        <div style={{ ...fill, opacity: claude }}>
          <div style={{ ...abs({ left: 0, right: 0, top: 740 }), textAlign: "center", fontFamily: MONO, fontSize: 28, letterSpacing: "0.3em", color: "#9A948B" }}>IT IS NOT</div>
          <div style={{ ...abs({ left: 0, right: 0, top: 800 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 268, letterSpacing: "-0.06em", lineHeight: 1, color: C.cream, transform: `scale(${lerp(1.12, 1, eOut(claude))})` }}>Claude</div>
          <div style={{ ...abs({ left: 108, right: 108, top: 944 }), height: 22, borderRadius: 11, background: C.peach, transform: `scaleX(${eInOut(strike)}) rotate(-3.4deg)`, transformOrigin: "0 50%" }} />
          <div style={{ ...abs({ left: 0, right: 0, top: 1080 }), textAlign: "center", transform: `scale(${lerp(1.6, 1, eOut(stamp))}) rotate(${lerp(-9, -4, eOut(stamp))}deg)`, opacity: clamp(stamp * 3) }}>
            <span style={{ display: "inline-block", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 16, padding: "16px 34px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 68, letterSpacing: "-0.03em", color: C.ink, boxShadow: "0 26px 50px -20px rgba(0,0,0,.6)" }}>
              not real Claude
            </span>
          </div>
          <div style={{ ...abs({ left: 0, right: 0, top: 1230 }), textAlign: "center", fontFamily: MONO, fontSize: 26, letterSpacing: "0.06em", color: "#B9B2AA", opacity: clamp(ramp(t, ws(110) + 0.1, ws(110) + 0.3) * 3) }}>
            a free model wearing the same API
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================ 14 · the fit (great → cta) */
const Fit: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.great - 0.3 || t > A.cta + 0.1) return null;
  const enter = eOut(ramp(t, A.great - 0.3, A.great + 0.02));
  const out = eIn(ramp(t, A.cta - 0.46, A.cta - 0.2));
  const good = pop(t, A.side - 0.04, 0.3);
  const bad = pop(t, A.client - 0.04, 0.3);
  const card = (kind: "good" | "bad", head: string, sub: string, tag: string, p: number) => (
    <div style={{ flex: 1, background: kind === "good" ? C.greenBg : C.card, border: `3px solid ${kind === "good" ? "#BFE3C6" : C.cardLine}`, borderRadius: 30, padding: "34px 30px", boxShadow: "0 26px 50px -30px rgba(70,58,46,.4)", transform: `scale(${lerp(1.14, 1, eOut(p))})`, opacity: clamp(p * 2.2) }}>
      <span style={{ display: "inline-grid", placeItems: "center", width: 86, height: 86, borderRadius: 43, background: kind === "good" ? C.green : C.ink, color: "#fff", fontFamily: DISPLAY, fontWeight: 800, fontSize: 44 }}>{kind === "good" ? "✓" : "✗"}</span>
      <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 52, letterSpacing: "-0.03em", marginTop: 22, color: kind === "good" ? C.greenT : C.ink }}>{head}</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 27, color: C.sub, marginTop: 10, lineHeight: 1.35 }}>{sub}</div>
      <div style={{ marginTop: 24 }}><Tag text={tag} kind={kind === "good" ? "green" : "grey"} size={24} /></div>
    </div>
  );
  return (
    <div style={{ ...fill, opacity: clamp(enter * 2) * (1 - out), transform: `translateY(${500 * (1 - enter) - 220 * out}px)` }}>
      <div style={{ ...abs({ left: 70, top: 730, right: 70 }), display: "flex", gap: 40 }}>
        {card("good", "Side projects", "experiments, drafts, glue code, weekend builds", "go for it", good)}
        {card("bad", "Client work", "not for anything you ship or get paid for", "don't", bad)}
      </div>
      <div style={{ ...abs({ left: 0, right: 0, top: 1300 }), textAlign: "center", opacity: clamp(ramp(t, ws(117) - 0.02, ws(117) + 0.22) * 3) }}>
        <Pill text="the repo says so itself" dot={C.peach} size={26} />
      </div>
    </div>
  );
};

/* ================================================================ camera + picture */
/** [t, scale, dx, dy] — a slow camera that never settles; each scene's own moves ride on top. */
const CAM: CamKey[] = [
  [0, 1.05, 0, 8],
  [A.agent - 0.3, 1.0, 0, -4],
  [A.brain - 0.3, 1.03, 0, 0],
  [A.swap - 0.3, 1.0, 0, 4],
  [A.called - 0.3, 1.04, 0, 0],
  [A.stacks, 1.0, 0, -4],
  [A.add, 1.03, 0, 0],
  [A.brands, 1.0, 0, 4],
  [A.trick, 1.03, 0, 0],
  [A.server, 1.0, 0, -4],
  [A.so, 1.02, 0, 0],
  [A.when, 1.0, 0, 4],
  [A.catch, 1.03, 0, 0],
  [A.notReal, 1.0, 0, -2],
  [A.great, 1.03, 0, 0],
  [A.cta, 1.0, 0, 0],
  [A.end, 1.04, 0, -8],
];

const Picture: React.FC = () => {
  const raw = useCurrentFrame();
  const t = raw / FPS;
  const tq = Math.floor(raw) / FPS; // counters sample once per output frame (16 blur samples would smear digits)
  return (
    <Stage
      t={t}
      cam={CAM}
      overlay={
        <>
          <Chrome t={t} rows={CHROME} salmon={salmonW} dark={darkW} endFooter={{ from: A.cta, text: "● recreated demo · not affiliated with FreeLLMAPI" }} />
          <Headline t={t} words={WORDLIST} blocks={HB} marks={MARKS} keys={KEY} salmon={salmonW} dark={darkW} />
        </>
      }
    >
      <Price t={t} />
      <Agent t={t} />
      <Brain t={t} />
      <Swap t={t} />
      <Name t={t} />
      <Providers t={t} tq={tq} />
      <Tokens t={t} tq={tq} />
      <OneKey t={t} />
      <Trick t={t} />
      <Pipe t={t} />
      <Failover t={t} />
      <Truth t={t} />
      <Fit t={t} />
      <Wipe t={t} a={A.cta - 0.46} b={A.cta - 0.1} />
      <KeywordCta t={t} keyword={KEYWORD} a={A.cta - 0.28} slam={A.slam} send={A.send} end={A.end} link={LINK} />
    </Stage>
  );
};

export type ReelProps = { music?: "bed" | "none" };

export const FreeLlmApiReel: React.FC<ReelProps> = ({ music = "bed" }) => (
  <AbsoluteFill style={{ background: C.paper }}>
    <CameraMotionBlur shutterAngle={180} samples={16}>
      <Picture />
    </CameraMotionBlur>
    <ReelAudio voice={VOICE} words={WORDLIST} end={A.end} bed={music === "bed" ? BED : undefined} cues={cues()} />
  </AbsoluteFill>
);
