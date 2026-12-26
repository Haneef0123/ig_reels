import React from "react";
import { C, DISPLAY, MONO, SHADOW, abs, clamp, eIn, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Ticks } from "../../../theme/ui";
import { A, S } from "../script";
import { Bubble, Caret, ComposerInWindow, CREAM, DIM, Island, Phone, Plane, SLATE_LINE, StatusBar } from "./Phone";

/**
 * 1 · HOOK — the phone on the paper, a real chat in it, and the word the headline marks.
 *
 * The cover has to read as a finished picture on frame 0: the device is already in focus and fully opaque, it is only
 * still travelling (it climbs 220 px on an eOut and its tilt relaxes −6° → −3.5°), so there is no blank opening. On
 * "uncensored" the reply starts typing — the roast *is* the proof of an uncensored model, so it arrives with the word —
 * and the salmon NO INTERNET sticker slams onto the empty lower third of the screen on the same word, never over the
 * text. On "phone." the spec card rises at the right edge: 1 app, 0 servers, 12 GB RAM, all of it on the device.
 *
 * It leaves by whipping LEFT on eIn while the privacy card whips in from the right — one 0.34 s move, no fade.
 */

/* ---------------------------------------------------------------- geometry (stage px, straight from the S.s1 frame) */
/** The device: 566 × 1240 slab, cropped to a 1010 px window so it stops above the footer (stage y 600 → 1610). */
const PH_L = 96;
const PH_T = 600;
const PH_W = 566;
const PH_H = 1240;
const CUT = 1010;
/** The sticker, in the dead band between the last screen line and the composer. */
const STK_L = 392;
const STK_T = 1250;
/** The spec card, clear of the phone's right edge. */
const SPEC_L = 760;
const SPEC_T = 700;
const SPEC_W = 270;

/* ---------------------------------------------------------------- timing */
/** Entrance. Frame 0 is already sharp: no opacity ramp, only travel. */
const RISE_A = 0;
const RISE_B = 0.5; // settled by half a second — fully readable well before 0.7 s
const RISE_Y = 220; // px it climbs
const ROT_A = -6; // the tilt it arrives with
const ROT_B = -3.5; // the tilt it settles on (the approved frame)
/** The roast types on "uncensored" and is complete by 1.5 s. */
const TYPE_A = A.uncensored; // 0.70
const TYPE_B = 1.5;
/** The sticker slams on the same word the headline marks. */
const SLAM = A.uncensored; // 0.70
/** The spec card lands on "phone." */
const SPEC = A.phone; // 1.98
const SPEC_DT = 0.06; // the three numbers, 60 ms apart
/** Exit: the whip left, on the exact window the privacy card enters in. */
const EXIT_A = S.privacy - 0.34;
const EXIT_B = S.privacy;

/** The reply, in segments: the model name is mono + peach inside the DISPLAY sentence. */
const ROAST: { s: string; mono?: boolean }[] = [
  { s: "Your variable names read like raid boss names. " },
  { s: "userData2", mono: true },
  { s: " isn't a variable, it's a confession." },
];
const ROAST_LEN = ROAST.reduce((n, g) => n + g.s.length, 0);

/**
 * Reveal the first `n` characters and keep the remainder in the layout but invisible, so the bubble's height never
 * jumps mid-sentence and the caret always sits on the last character drawn.
 */
const typed = (n: number, blink: number): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let seen = 0;
  let caret = false;
  ROAST.forEach((g, i) => {
    const take = Math.round(clamp(n - seen, 0, g.s.length));
    seen += g.s.length;
    const st: React.CSSProperties | undefined = g.mono ? { fontFamily: MONO, fontSize: 24, color: C.peach } : undefined;
    if (take > 0) {
      out.push(
        <span key={`t${i}`} style={st}>
          {g.s.slice(0, take)}
        </span>,
      );
    }
    if (take < g.s.length) {
      if (!caret) {
        out.push(<Caret key="caret" k={blink} />);
        caret = true;
      }
      out.push(
        <span key={`r${i}`} style={{ ...st, opacity: 0 }}>
          {g.s.slice(take)}
        </span>,
      );
    }
  });
  if (!caret) out.push(<Caret key="caret" k={blink} />);
  return out;
};

/** 1 app / 0 servers / 12 GB RAM — the card that makes the claim concrete. */
const SPECS: [string, string][] = [
  ["1", "app"],
  ["0", "servers"],
  ["12", "gb ram"],
];

export const Hook: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0 || t > S.privacy + 0.05) return null;

  const rise = eOut(ramp(t, RISE_A, RISE_B));
  const leave = eIn(ramp(t, EXIT_A, EXIT_B));
  const chars = Math.round(ROAST_LEN * ramp(t, TYPE_A, TYPE_B));
  const blink = Math.floor(t * 2) % 2; // the caret blinks at 1 Hz
  const slam = pop(t, SLAM, 0.3); // scale 1.6 → 1 with overshoot
  const tilt = eOut(ramp(t, SLAM, SLAM + 0.26)); // and the rotation settles −12° → −6°
  const card = eOut(ramp(t, SPEC, SPEC + 0.3));

  return (
    <div style={{ ...abs({ inset: 0 }), transform: `translateX(${-1400 * leave}px)` }}>
      {/* the device, still climbing on frame 0 */}
      <div style={{ ...abs({ left: PH_L, top: PH_T }), transform: `translateY(${RISE_Y * (1 - rise)}px)` }}>
        <Phone w={PH_W} h={PH_H} rot={lerp(ROT_A, ROT_B, rise)} left={0} top={0} cut={CUT} overlay={<ComposerInWindow cut={CUT} w={PH_W} />}>
          <Island />
          <StatusBar />
          {/* conversation header */}
          <div style={{ padding: "44px 30px 0", display: "flex", alignItems: "center", gap: 14 }}>
            <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke={CREAM} strokeWidth={2.4} strokeLinecap="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
            <div>
              <div style={{ fontFamily: DISPLAY, fontSize: 31, fontWeight: 800, color: CREAM, letterSpacing: "-0.02em" }}>Roast my code</div>
              <div style={{ fontFamily: MONO, fontSize: 20, color: DIM, marginTop: 4 }}>llama 3.2 3b · abliterated</div>
            </div>
          </div>
          <div style={{ padding: "0 30px" }}>
            <Bubble me>Roast my code. No filter.</Bubble>
            {/* the reply — empty but for the caret until "uncensored", finished by 1.5 s */}
            <Bubble size={26}>
              {chars === 0 ? (
                /* frame 0 is the cover: an empty bubble would read as a hole, so it is thinking instead */
                <span style={{ display: "inline-flex", gap: 9, padding: "6px 0" }}>
                  {[0, 1, 2].map((i) => (
                    <i key={i} style={{ width: 13, height: 13, borderRadius: 7, background: CREAM, opacity: 0.22 + 0.62 * Math.max(0, Math.sin(t * 7 - i * 0.9)) }} />
                  ))}
                </span>
              ) : (
                typed(chars, blink)
              )}
            </Bubble>
            <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
              {["roast it harder", "fix it for me"].map((p) => (
                <span key={p} style={{ fontFamily: MONO, fontSize: 20, color: DIM, border: `1px solid ${SLATE_LINE}`, borderRadius: 16, padding: "9px 16px" }}>
                  {p}
                </span>
              ))}
            </div>
            <div style={{ fontFamily: MONO, fontSize: 20, color: DIM, marginTop: 22, display: "flex", alignItems: "center", gap: 10 }}>
              <Plane size={20} color={DIM} /> offline · on device · <span style={{ color: C.green }}>0 requests</span>
            </div>
          </div>
        </Phone>
      </div>

      {/* NO INTERNET — the same word the headline marks, slammed onto the screen's empty lower third */}
      <div
        style={{
          ...abs({ left: STK_L, top: STK_T }),
          transformOrigin: "30% 40%",
          opacity: clamp(slam * 2.5),
          transform: `rotate(${lerp(-12, -6, tilt)}deg) scale(${lerp(1.6, 1, slam)})`,
        }}
      >
        <div
          style={{
            position: "relative",
            boxSizing: "border-box",
            background: C.peach,
            border: `3px solid ${C.peachLn}`,
            borderRadius: 24,
            padding: "26px 30px 24px",
            boxShadow: "0 34px 60px -24px rgba(151,83,60,.6)",
          }}
        >
          <Ticks s={18} off={-12} color={C.peachD} k={pop(t, SLAM + 0.14, 0.26)} />
          <div style={{ fontFamily: DISPLAY, fontSize: 64, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.95, color: C.ink }}>NO INTERNET</div>
          <div style={{ fontFamily: MONO, fontSize: 21, letterSpacing: "0.1em", color: C.peachD, marginTop: 10 }}>AIRPLANE MODE IS FINE</div>
        </div>
      </div>

      {/* the spec card: what the thing actually costs you in hardware */}
      <div
        style={{
          ...abs({ left: SPEC_L, top: SPEC_T }),
          width: SPEC_W,
          boxSizing: "border-box",
          background: C.card,
          border: `2px solid ${C.cardLine}`,
          borderRadius: 30,
          boxShadow: SHADOW,
          padding: "22px 24px",
          opacity: card,
          transform: `translateY(${(1 - card) * 40}px)`,
        }}
      >
        {SPECS.map(([n, l], i) => {
          const p = pop(t, SPEC + i * SPEC_DT, 0.26);
          return (
            <div key={l} style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: i === 0 ? 0 : 14, opacity: clamp(p * 2.5) }}>
              <span
                style={{
                  fontFamily: DISPLAY,
                  fontSize: 56,
                  fontWeight: 800,
                  letterSpacing: "-0.05em",
                  lineHeight: 0.9,
                  color: C.ink,
                  transformOrigin: "0% 100%",
                  transform: `scale(${lerp(0.7, 1, clamp(p, 0, 1.1))})`,
                  display: "inline-block",
                }}
              >
                {n}
              </span>
              <span style={{ fontFamily: MONO, fontSize: 21, color: C.sub }}>{l}</span>
            </div>
          );
        })}
        <div style={{ height: 2, background: C.cardLine, margin: "16px 0 12px" }} />
        <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.1em", color: C.lead }}>ON DEVICE</div>
      </div>
    </div>
  );
};
