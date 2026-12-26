import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eBack, eIn, eOut, lerp, mix, pop, ramp } from "../../../theme/lib";
import { Card, ClaudeMark, Ticks } from "../../../theme/ui";
import { A, ws, we } from "../script";
import { Hf } from "../ui_hf";

/**
 * 7 · NO. 2 REELS — "Number two, so you get Claude to edit all your reels with Higgsfield Short Studio. This is exactly
 * how I edit my reels, because it connects and cuts every single word, adds a new graphic every two seconds."
 *
 * In: phone + timeline card fly up at A.two. "Claude · editing" pill pops on ws(79); the timeline header swaps to
 * Hf "Short Studio" on ws(86). ws(89)…ws(96): the phone caption swaps word by word and the matching clip lights up.
 * ws(99)…we(104): a playhead sweeps the clip strip and a black cut snaps in at every word boundary (7 cuts, counter
 * pill on the right). ws(105)…ws(111): four gfx blocks pop and the phone's graphic card changes with each.
 * Out: whip-pan left at A.type.
 */

const WORDS = ["this", "is", "exactly", "how", "I", "edit", "my", "reels"]; // = script words 89…96

/* phone */
const PX = 300;
const PY = 612;
const PW = 480;
const PH = 640;

/* timeline card */
const TX = 40;
const TY = 1196;
const TW = 1000;
const STRIP_W = TW - 64;
const GAP = 6;
const UNITS = WORDS.reduce((n, w) => n + w.length + 2, 0);
const CLIP_W = WORDS.map((w) => ((w.length + 2) / UNITS) * (STRIP_W - GAP * (WORDS.length - 1)));
const CLIP_X = CLIP_W.map((_, i) => CLIP_W.slice(0, i).reduce((a, b) => a + b, 0) + i * GAP);
const CUT_X = CLIP_X.slice(1).map((x) => x - GAP / 2); // 7 boundaries

const sweepA = () => ws(99);
const sweepB = () => we(104);
const cutAt = (k: number) => lerp(sweepA(), sweepB(), CUT_X[k] / STRIP_W);
const gfxAt = (i: number) => lerp(ws(105), ws(111), i / 3) - 0.05;
const claudeAt = () => ws(79) - 0.05;
const studioAt = () => ws(86) - 0.05;
const capAt = (i: number) => ws(89 + i) - 0.05;

/** The phone's graphic card, four variants (one per gfx block). */
const Graphic: React.FC<{ v: number; t: number }> = ({ v, t }) => {
  if (v === 0)
    return (
      <>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, color: C.ink }}>graphic</div>
        <div style={{ height: 14, borderRadius: 7, background: C.peach, marginTop: 16, width: "82%" }} />
        <div style={{ height: 14, borderRadius: 7, background: C.cardLine, marginTop: 12, width: "58%" }} />
        <div style={{ fontFamily: MONO, fontSize: 22, color: C.lead, marginTop: 22 }}>auto · every 2 s</div>
      </>
    );
  if (v === 1)
    return (
      <>
        <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub }}>views · this week</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 118, marginTop: 14 }}>
          {[0.3, 0.45, 0.4, 0.68, 1].map((h, i) => (
            <div key={i} style={{ flex: 1, height: `${h * 100 * eOut(ramp(t, gfxAt(1) + i * 0.04, gfxAt(1) + 0.3 + i * 0.04))}%`, borderRadius: 8, background: i === 4 ? C.peachLn : C.peach }} />
          ))}
        </div>
      </>
    );
  if (v === 2)
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 22, height: "100%" }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 96, letterSpacing: "-0.05em", color: C.ink, lineHeight: 1 }}>
          2<span style={{ color: C.peachLn }}>s</span>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub, lineHeight: 1.4 }}>
          new graphic
          <br />
          every cut
        </div>
      </div>
    );
  return (
    <div style={{ height: "100%", display: "grid", placeItems: "center" }}>
      <div style={{ position: "relative", background: C.peach, borderRadius: 18, padding: "18px 30px", fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, letterSpacing: "-0.03em", color: C.ink, transform: "rotate(-3deg)" }}>
        Short Studio
        <Ticks s={14} off={-8} />
      </div>
    </div>
  );
};

export const Reels: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.two - 0.4 || t > A.type + 0.05) return null;

  const rise = eOut(ramp(t, A.two - 0.36, A.two - 0.02));
  const whip = eIn(ramp(t, A.type - 0.36, A.type - 0.02));
  const drift = Math.sin(t * 0.9) * 0.35;
  const settle = eOut(ramp(t, A.two - 0.36, A.two + 0.5));

  /* caption: current word, then it holds "edit my reels" */
  const wi = WORDS.reduce((k, _, i) => (t >= capAt(i) ? i : k), -1);
  const capP = wi >= 0 ? pop(t, capAt(wi), 0.22) : 0;
  const held = wi >= 5; // "edit" onwards accumulates

  /* cuts + graphics */
  const cutsDone = CUT_X.filter((_, k) => t >= cutAt(k)).length;
  const sweeping = ramp(t, sweepA() - 0.1, sweepA()) * (1 - ramp(t, sweepB() + 0.1, sweepB() + 0.3));
  const headX = lerp(0, STRIP_W, ramp(t, sweepA(), sweepB()));
  const gi = [0, 1, 2, 3].reduce((k, i) => (t >= gfxAt(i) ? i : k), -1);
  const counterOn = t >= cutAt(0);
  const counterText = gi >= 0 ? `${gi + 1} gfx` : `${cutsDone} cut${cutsDone === 1 ? "" : "s"}`;
  const counterP = gi >= 0 ? pop(t, gfxAt(gi), 0.24) : pop(t, cutAt(Math.max(0, cutsDone - 1)), 0.24);

  return (
    <div style={{ ...abs({ inset: 0 }), transform: `translateX(${-1400 * whip}px) translateY(${1500 * (1 - rise)}px)` }}>
      {/* the phone */}
      <div
        style={{
          ...abs({ left: PX, top: PY, width: PW, height: PH }),
          borderRadius: 60,
          border: `12px solid ${C.ink}`,
          background: `linear-gradient(170deg,#3B332E,${C.darkD})`,
          overflow: "hidden",
          transform: `rotate(${lerp(-7, -3, settle) + drift}deg)`,
          boxShadow: "0 34px 70px -24px rgba(40,30,20,.5)",
        }}
      >
        {/* the talking head under everything */}
        <div style={{ ...abs({ left: PW / 2 - 12 - 66, top: 296, width: 132, height: 132 }), borderRadius: "50%", background: "linear-gradient(135deg,#F7C3A6,#E48F69)", display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, color: "#3A1F12" }}>HB</div>
        <div style={{ ...abs({ left: PW / 2 - 12 - 120, top: 444, width: 240, height: 200 }), borderRadius: "130px 130px 0 0", background: "#4A403A" }} />
        <div style={{ ...abs({ left: 26, top: 26 }), fontFamily: MONO, fontSize: 20, color: C.peach }}>● 0:{String(Math.floor(clamp(t - A.two, 0, 59))).padStart(2, "0")}</div>

        {/* graphic card: one per gfx block */}
        {gi >= 0 ? (
          <div
            style={{
              ...abs({ left: 30, top: 70, width: PW - 24 - 60, height: 210 }),
              borderRadius: 24,
              background: "#fff",
              padding: 24,
              transform: `scale(${pop(t, gfxAt(gi), 0.28)}) rotate(${gi % 2 ? 1.5 : -1.5}deg)`,
              transformOrigin: "50% 60%",
              boxShadow: "0 18px 30px -16px rgba(0,0,0,.5)",
            }}
          >
            <Graphic v={gi} t={t} />
          </div>
        ) : null}

        {/* caption */}
        {wi >= 0 ? (
          <div style={{ ...abs({ left: 0, right: 0, bottom: 96 }), textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 52, letterSpacing: "-0.02em", color: "#fff", whiteSpace: "nowrap" }}>
            {held ? (
              <>
                <span style={{ display: "inline-block", transform: `scale(${wi === 5 ? capP : 1})` }}>edit</span>{" "}
                {wi >= 6 ? (
                  <span style={{ display: "inline-block", background: C.peach, color: C.ink, borderRadius: 12, padding: "0 12px", transform: `scale(${wi === 6 ? capP : 1})` }}>
                    my{wi >= 7 ? <span style={{ display: "inline-block", transform: `scale(${wi === 7 ? capP : 1})` }}>&nbsp;reels</span> : null}
                  </span>
                ) : null}
              </>
            ) : (
              <span style={{ display: "inline-block", transform: `scale(${capP})` }}>{WORDS[wi]}</span>
            )}
          </div>
        ) : null}
      </div>

      {/* "Claude · editing" sticker on the left */}
      <div style={{ ...abs({ left: 36, top: 700 }), transformOrigin: "0 50%", transform: `rotate(-4deg) scale(${pop(t, claudeAt())})`, opacity: clamp(ramp(t, claudeAt(), claudeAt() + 0.08)) }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 12, background: C.card, borderRadius: 40, padding: "14px 24px", fontFamily: MONO, fontSize: 28, color: C.ink, boxShadow: "0 12px 26px -10px rgba(70,58,46,.35)", whiteSpace: "nowrap" }}>
          <ClaudeMark size={32} /> editing
        </span>
      </div>

      {/* cut / graphic counter on the right */}
      {counterOn ? (
        <div style={{ ...abs({ left: 806, top: 880 }), transformOrigin: "0 50%", transform: `rotate(3deg) scale(${counterP})` }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 12, background: C.ink, color: "#fff", borderRadius: 40, padding: "14px 24px", fontFamily: MONO, fontSize: 28, whiteSpace: "nowrap" }}>
            <span style={{ color: C.peach }}>{gi >= 0 ? "▣" : "✂"}</span> {counterText}
          </span>
        </div>
      ) : null}

      {/* the Short Studio timeline */}
      <div style={{ ...abs({ left: TX, top: TY }), transform: `rotate(${0.8 - drift * 0.6}deg)` }}>
        <Card w={TW} style={{ padding: "26px 32px 30px" }}>
          <div style={{ display: "flex", alignItems: "center", height: 56, position: "relative" }}>
            <span style={{ ...abs({ left: 0, top: 10 }), fontFamily: MONO, fontSize: 26, color: C.lead, opacity: 1 - ramp(t, studioAt(), studioAt() + 0.1) }}>timeline · untitled.mp4</span>
            <span style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: DISPLAY, fontWeight: 800, fontSize: 38, color: C.ink, transformOrigin: "0 50%", transform: `scale(${pop(t, studioAt())})`, opacity: clamp(ramp(t, studioAt(), studioAt() + 0.08)) }}>
              <Hf size={46} /> Short Studio
            </span>
            <span style={{ marginLeft: "auto", transformOrigin: "100% 50%", transform: `scale(${pop(t, ws(101) - 0.05)})`, opacity: clamp(ramp(t, ws(101) - 0.05, ws(101) + 0.03)) }}>
              <span style={{ display: "inline-flex", background: C.peachLt, color: C.peachD, border: "2px solid #F2C9B4", borderRadius: 30, padding: "8px 22px", fontFamily: MONO, fontSize: 27, whiteSpace: "nowrap" }}>cuts every single word</span>
            </span>
          </div>

          {/* ruler */}
          <div style={{ position: "relative", height: 30, marginTop: 16, fontFamily: MONO, fontSize: 18, color: C.lead }}>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} style={{ ...abs({ left: (i * STRIP_W) / 4, top: 0 }), borderLeft: `2px solid ${C.cardLine}`, paddingLeft: 6, height: 26 }}>
                0:0{i * 2}
              </span>
            ))}
          </div>

          {/* word clips: one uncut strip, then a cut per boundary */}
          <div style={{ position: "relative", height: 88, marginTop: 6 }}>
            <div style={{ ...abs({ inset: 0 }), borderRadius: 12, background: C.peachLt }} />
            {WORDS.map((w, i) => {
              const cut = i < 7 ? t >= cutAt(i) : t >= sweepB();
              const fillK = eOut(ramp(t, (i < 7 ? cutAt(i) : sweepB()) - 0.02, (i < 7 ? cutAt(i) : sweepB()) + 0.18));
              const live = wi === i && t < ws(97);
              return (
                <div
                  key={w}
                  style={{
                    ...abs({ left: CLIP_X[i], top: 0, width: CLIP_W[i], height: 88 }),
                    borderRadius: 10,
                    background: mix(C.peachLt, i % 2 ? "#FCEFE8" : C.peach, cut ? fillK : 0),
                    display: "grid",
                    placeItems: "center",
                    fontFamily: DISPLAY,
                    fontWeight: 700,
                    fontSize: 27,
                    color: C.ink,
                    boxShadow: live ? `inset 0 0 0 4px ${C.peachLn}` : "none",
                  }}
                >
                  {w}
                </div>
              );
            })}
            {CUT_X.map((x, k) => {
              const p = eBack(ramp(t, cutAt(k), cutAt(k) + 0.16));
              return <div key={k} style={{ ...abs({ left: x - 3, top: -8, width: 6, height: 104 }), borderRadius: 3, background: C.ink, transform: `scaleY(${clamp(p, 0, 1.3)})`, opacity: t >= cutAt(k) ? 1 : 0 }} />;
            })}
            {/* playhead */}
            <div style={{ ...abs({ left: headX - 2, top: -20, width: 4, height: 128 }), background: C.peachLn, opacity: sweeping }}>
              <div style={{ ...abs({ left: -9, top: -6, width: 22, height: 16 }), borderRadius: 4, background: C.peachLn }} />
            </div>
          </div>

          {/* graphics track */}
          <div style={{ display: "flex", gap: 8, marginTop: 12, height: 52 }}>
            {[0, 1, 2, 3].map((i) => {
              const on = t >= gfxAt(i);
              const p = pop(t, gfxAt(i), 0.26);
              return (
                <div key={i} style={{ flex: 1, position: "relative" }}>
                  <div style={{ ...abs({ inset: 0 }), borderRadius: 10, border: `2px dashed ${C.cardLine}`, opacity: on ? 0 : 1 }} />
                  {on ? (
                    <div style={{ ...abs({ inset: 0 }), borderRadius: 10, background: C.ink, color: C.peach, fontFamily: MONO, fontSize: 22, display: "grid", placeItems: "center", transform: `scale(${p})` }}>gfx {i * 2}s</div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};

export const reelsCues = (): Cue[] => [
  { t: claudeAt(), sfx: "pop_small", vol: 0.24 },
  { t: studioAt(), sfx: "pop", vol: 0.3 },
  ...WORDS.map((_, i) => ({ t: capAt(i), sfx: "pop_small", vol: 0.14 })), // caption swaps
  { t: ws(101) - 0.05, sfx: "pop_small", vol: 0.22 }, // "cuts every single word" tag
  ...CUT_X.map((_, k) => ({ t: cutAt(k), sfx: "click", vol: 0.3 })), // one snip per cut
  ...[0, 1, 2, 3].map((i) => ({ t: gfxAt(i), sfx: "pop_small", vol: 0.28 })),
  { t: A.type - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // whip-pan to the /shortstudio command (shared seam)
];
