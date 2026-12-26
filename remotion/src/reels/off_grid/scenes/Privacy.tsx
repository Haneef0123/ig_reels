import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Bar, Card, RepoIcon, Tag } from "../../../theme/ui";
import { A, S, ws } from "../script";
import { Check, Coin, GlobeOff, Person } from "./Phone";

/**
 * 2 · THE PRIVACY — one white card that answers "but what does it send?" with four rows.
 *
 * It whips in from the right while the hook whips out to the left (same 0.34 s, no cut), so the frame is never empty.
 * The card is the app itself: a repo bar, the mono eyebrow THIS APP, ON THIS PHONE, and INTERNET / ACCOUNT / PRICE /
 * UPLOADS. Each row lands on its own spoken word — not on a timer — so the eye is always on the row the voice is on,
 * and the ✓ line under them closes the argument on "free.".
 *
 * It leaves by pushing INTO the title: the layer swells about the headline's name area and fades as the salmon beat
 * arrives, so the card itself becomes the push rather than cutting away from it. The card also drifts (scale
 * 1.000 → 1.025) the whole time it is up — the composition never settles.
 */

/* ---------------------------------------------------------------- geometry (stage px, straight from the S.s2 frame) */
const CL = 56;
const CT = 620;
const CW = 968;
const PADX = 44;
const PADT = 36;
const PADB = 30;

/* ---------------------------------------------------------------- timing */
/** Whip in — the mirror of the hook's exit, so the two moves are one. */
const IN_A = S.privacy - 0.34; // 2.10
const IN_B = S.privacy; // 2.44
/** Rows land on words: "No", "no account" (no), "account," (+60 ms), "free." */
const ROW1 = A.noInternet; // 2.54
const ROW2 = ws(11); // 3.30
const ROW3 = A.account + 0.06; // 3.48
const ROW4 = A.free; // 4.36
const ROW_POP = 0.26; // one row's own entrance
const DONE = A.free + 0.18; // 4.54 — the ✓ line, one tick after the last row (the "ding" cue)
/** Exit: push into the title, then hand the frame to the salmon beat. */
const OUT_A = S.name - 0.3; // 4.65 — swell + fade start
const OUT_B = S.name; // 4.95 — fully faded (the privacy card is gone by the time the name slams)
const OUT_C = S.name + 0.1; // 5.05 — swell end

type Row = {
  k: string;
  v: string;
  tag: string;
  kind: "salmon" | "grey" | "green";
  at: number;
  icon: React.ReactNode;
};

/** The four claims, in the order the voice makes them. */
const ROWS: Row[] = [
  { k: "INTERNET", v: "off", tag: "off", kind: "salmon", at: ROW1, icon: <GlobeOff size={40} /> },
  { k: "ACCOUNT", v: "none", tag: "none", kind: "grey", at: ROW2, icon: <Person size={40} /> },
  { k: "PRICE", v: "$0", tag: "free", kind: "green", at: ROW3, icon: <Coin size={40} /> },
  { k: "UPLOADS", v: "0 KB", tag: "never", kind: "grey", at: ROW4, icon: <GlobeOff size={40} /> },
];

export const Privacy: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > S.name + 0.05) return null;

  const enter = eOut(ramp(t, IN_A, IN_B));
  const drift = lerp(1, 1.025, ramp(t, IN_A, OUT_A)); // the slow swell under everything
  const push = eIn(ramp(t, OUT_A, OUT_C)); // 1 → 2.5, into the name area
  const fade = ramp(t, OUT_A, OUT_B);
  const done = eOut(ramp(t, DONE, DONE + ROW_POP));

  return (
    <div
      style={{
        ...fill,
        transformOrigin: "540px 400px", // the headline's name area at the salmon beat
        transform: `translateX(${1400 * (1 - enter)}px) scale(${drift * (1 + 1.5 * push)})`,
        opacity: 1 - fade,
      }}
    >
      <div style={{ ...abs({ left: CL, top: CT }), transformOrigin: "50% 0", transform: `rotate(${lerp(-3.5, -1.2, enter)}deg)` }}>
        <Card w={CW} style={{ boxSizing: "border-box" }}>
          <Bar
            title={
              <>
                <RepoIcon size={34} />
                off-grid-ai/OGAM
              </>
            }
          />
          <div style={{ padding: `${PADT}px ${PADX}px ${PADB}px` }}>
            <div style={{ fontFamily: MONO, fontSize: 23, letterSpacing: "0.14em", color: C.lead, opacity: clamp(ramp(t, IN_B - 0.06, IN_B + 0.14)) }}>
              THIS APP, ON THIS PHONE
            </div>

            <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 16 }}>
              {ROWS.map((r) => {
                const e = eOut(ramp(t, r.at, r.at + ROW_POP));
                const tp = clamp(pop(t, r.at + 0.1, 0.26), 0, 1.25); // the tag answers with a small overshoot
                return (
                  <div
                    key={r.k}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 24,
                      boxSizing: "border-box",
                      background: C.soft,
                      border: `2px solid ${C.cardLine}`,
                      borderRadius: 24,
                      padding: "20px 28px",
                      opacity: e,
                      transform: `translateY(${(1 - e) * 18}px) scale(${lerp(0.985, 1, e)})`,
                    }}
                  >
                    <span
                      style={{
                        display: "grid",
                        placeItems: "center",
                        width: 64,
                        height: 64,
                        boxSizing: "border-box",
                        borderRadius: 18,
                        background: C.card,
                        border: `2px solid ${C.cardLine}`,
                        flex: "none",
                      }}
                    >
                      {r.icon}
                    </span>
                    <div>
                      <div style={{ fontFamily: MONO, fontSize: 21, letterSpacing: "0.14em", color: C.lead }}>{r.k}</div>
                      <div style={{ fontFamily: DISPLAY, fontSize: 54, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05, color: C.ink }}>{r.v}</div>
                    </div>
                    <div style={{ marginLeft: "auto", display: "inline-flex", transformOrigin: "100% 50%", transform: `scale(${tp})` }}>
                      <Tag text={r.tag} kind={r.kind} size={26} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* the conclusion, on the quiet tick after "free." */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 26, opacity: done }}>
              <span style={{ display: "inline-flex", transformOrigin: "50% 50%", transform: `scale(${clamp(pop(t, DONE, 0.3), 0, 1.2)})` }}>
                <Check size={34} />
              </span>
              <span style={{ fontFamily: MONO, fontSize: 24, letterSpacing: "0.06em", color: C.sub }}>nothing ever leaves the phone</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
