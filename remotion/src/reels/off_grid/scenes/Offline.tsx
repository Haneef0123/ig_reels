import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { Ticks } from "../../../theme/ui";
import { A, S } from "../script";
import { Bubble, CREAM, Caret, ComposerInWindow, DIM, Island, Phone, Plane, SLATE_LINE, StatusBar } from "./Phone";

/**
 * 7 · OFFLINE — "Then chat with it with the internet completely off." — the reel's one dark beat.
 *
 * The parent paints the dark and turns the headline cream; this layer draws only the phone and its furniture. The
 * device arrives out of the models card's push (1.18 → 1, eInOut) and lands on the impact at A.chat; the chat settles,
 * the reply types under "with the internet" and lands on "off.", while the salmon OFFLINE stamp slams on "completely" with a ring of peach expanding out of it — early enough to read before the wipe takes the frame.
 * The left mono column says what the beat means, one line per word. Out: a soft push to 1.1 and a late fade, both
 * finishing under the salmon wipe that takes the frame back to paper — no cut, no flash.
 */

const WIN0 = A.chat - 0.4; // 16.40 · the layer opens while the models card is still swelling
const IN0 = A.chat - 0.36; // 16.44 · 1.18 → 1 lands exactly on the impact at A.chat
const IN_LEN = 0.36;
const STAMP = A.completely; // 18.10 · the stamp slams on "completely" — 0.56 s of air before the wipe
const TYPE0 = A.internet + 0.04; // 17.80 · the reply starts typing as he says "with the internet"
const TYPE1 = A.off2; // 18.46 · and it lands exactly on "off."
const MONO_AT = A.internet + 0.06; // 17.82 · the 0-requests line, with the airplane pill
const OUT0 = S.images - 0.48; // 18.52 · the wipe is already sweeping
const OUT1 = S.images - 0.14; // 18.86 · the fade finishes under the paper slab
const GONE = S.images - 0.12; // 18.88

/** The phone is drawn at left 250 / top 616, so its centre on the 1080 × 1920 stage is (563, 1066): it scales about itself. */
const ORIGIN = "563px 1066px";

const REPLY = "Three nested try/catch blocks isn't error handling. It's hiding.";
const LINES = ["NO SERVER", "NO ACCOUNT", "NO UPLOAD"];
const LINE_AT = [A.internet, A.completely, A.off2 + 0.08]; // 17.76, 18.10, 18.54

/** The caret's blink — a pure function of t (~2.4 Hz, 50 % duty). */
const blink = (t: number) => 0.12 + 0.88 * (Math.sin(t * Math.PI * 4.8) > 0 ? 1 : 0);

export const Offline: React.FC<{ t: number }> = ({ t }) => {
  if (t < WIN0 || t > GONE) return null;

  const inS = lerp(1.18, 1, eInOut(ramp(t, IN0, IN0 + IN_LEN))); // out of the push
  const inK = clamp(ramp(t, IN0, IN0 + 0.2) * 1.6);
  const alive = lerp(1, 1.03, ramp(t, A.chat, OUT0)); // never settles
  const drift = -6 * ramp(t, A.chat, OUT0); // a 6 px lift over the beat
  const push = eIn(ramp(t, OUT0, OUT1)); // under the wipe
  const s = inS * alive * lerp(1, 1.1, push);

  const meK = clamp(eOut(ramp(t, A.chat - 0.02, A.chat + 0.24)) * 2.5); // the user bubble lands with the device
  const replyK = clamp(ramp(t, A.chat + 0.1, A.chat + 0.3) * 2); // the bubble opens right after the device lands
  const typed = Math.floor(ramp(t, TYPE0, TYPE1) * REPLY.length); // types under "with the internet completely"
  const caretK = t < TYPE1 ? 1 : blink(t);
  const chipsK = clamp(eOut(ramp(t, A.internet + 0.12, A.internet + 0.38)) * 2.5);
  const monoK = clamp(eOut(ramp(t, MONO_AT, MONO_AT + 0.26)) * 2.5);

  const slam = pop(t, STAMP, 0.26);
  const settle = eOut(ramp(t, STAMP, STAMP + 0.22)); // −14° → −7°
  const ringP = eOut(ramp(t, STAMP, STAMP + 0.4));
  const ringR = lerp(60, 430, ringP);

  return (
    <div style={{ ...abs({ inset: 0 }), transformOrigin: ORIGIN, transform: `translateY(${drift}px) scale(${s})`, opacity: inK * (1 - push) }}>
      <Phone w={626} h={1160} rot={-2} left={250} top={616} cut={900} overlay={<ComposerInWindow cut={900} w={626} />}>
        <Island />
        <StatusBar />

        {/* ——— the thread: title + the airplane pill ——— */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "44px 30px 0" }}>
          <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke={CREAM} strokeWidth={2.4} strokeLinecap="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
          <div style={{ fontFamily: DISPLAY, fontSize: 31, fontWeight: 800, letterSpacing: "-0.02em", color: CREAM, whiteSpace: "nowrap" }}>Roast my code</div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, border: `1px solid ${C.peachLn}`, borderRadius: 14, padding: "5px 12px", fontFamily: MONO, fontSize: 18, color: C.peach, whiteSpace: "nowrap" }}>
            <Plane size={16} color={C.peach} /> airplane
          </div>
        </div>

        <div style={{ padding: "0 30px" }}>
          <div style={{ opacity: meK }}>
            <Bubble me>Roast my code. No filter.</Bubble>
          </div>

          {/*
           * The reply keeps its full, untyped text in the flow (opacity 0) so the bubble never changes height while
           * it types: the words appear in place, and the caret sits exactly at the typing head.
           */}
          <div style={{ opacity: replyK }}>
            <Bubble>
              <span style={{ position: "relative", display: "inline-block", verticalAlign: "top" }}>
                <span style={{ visibility: t < TYPE0 ? "hidden" : "visible" }}>{REPLY.slice(0, typed)}</span>
                <span style={{ opacity: 0 }}>{REPLY.slice(typed)}</span>
                {t < TYPE0 ? (
                  /* thinking: three dots over the hidden text, so the bubble is already its final height */
                  <span style={{ position: "absolute", left: 2, top: 8, display: "flex", gap: 9 }}>
                    {[0, 1, 2].map((i) => (
                      <i key={i} style={{ width: 13, height: 13, borderRadius: 7, background: CREAM, opacity: 0.22 + 0.62 * Math.max(0, Math.sin(t * 7 - i * 0.9)) }} />
                    ))}
                  </span>
                ) : (
                  <Caret k={caretK} h={26} />
                )}
              </span>
            </Bubble>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap", opacity: chipsK }}>
            {["make it worse", "try again"].map((text) => (
              <span key={text} style={{ border: `1px solid ${SLATE_LINE}`, borderRadius: 16, padding: "9px 16px" }}>
                <span style={{ fontFamily: MONO, fontSize: 19, color: CREAM, opacity: 0.78 }}>{text}</span>
              </span>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 22, fontFamily: MONO, fontSize: 19, color: DIM, opacity: monoK }}>
            <Plane size={18} color={DIM} />
            <span>offline · llama 3.2 3b ·</span>
            <span style={{ color: C.green }}>0 requests</span>
          </div>
        </div>
      </Phone>

      {/* ——— the stamp: it slams on the beat, and a ring of peach carries the hit out ——— */}
      <div style={{ ...abs({ left: 70, top: 1300 }), transformOrigin: "50% 50%", transform: `scale(${lerp(1.7, 1, slam)}) rotate(${lerp(-14, -7, settle)}deg)`, opacity: clamp(slam * 3) }}>
        {/* painted before the sticker, so only the part that escapes its edges is seen */}
        <div style={{ ...abs({ left: "50%", top: "50%", width: ringR * 2, height: ringR * 2 }), marginLeft: -ringR, marginTop: -ringR, borderRadius: "50%", border: `6px solid ${C.peach}`, opacity: 0.18 * (1 - ringP) }} />
        <div style={{ position: "relative", background: C.peach, border: `3px solid ${C.peachLn}`, borderRadius: 22, padding: "20px 30px", boxShadow: "0 30px 60px -22px rgba(31,27,25,.7)" }}>
          <Ticks s={18} off={-12} color={C.peachLn} k={pop(t, STAMP + 0.14, 0.26)} />
          <div style={{ fontFamily: DISPLAY, fontSize: 60, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, color: C.ink }}>OFFLINE</div>
          <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.12em", color: C.peachD, marginTop: 6 }}>WI-FI AND CELLULAR OFF</div>
        </div>
      </div>

      {/* ——— the margin note: one line per word ——— */}
      <div style={{ ...abs({ left: 24, top: 760, width: 210 }) }}>
        {LINES.map((line, i) => {
          const k = eOut(ramp(t, LINE_AT[i], LINE_AT[i] + 0.26));
          return (
            <div key={line} style={{ fontFamily: MONO, fontSize: 22, letterSpacing: "0.1em", lineHeight: 2.1, color: C.lead, opacity: clamp(k * 2.5), transform: `translateX(${(1 - k) * -10}px)` }}>
              {line}
            </div>
          );
        })}
      </div>
    </div>
  );
};
