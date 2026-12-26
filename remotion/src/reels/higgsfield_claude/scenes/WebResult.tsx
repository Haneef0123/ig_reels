import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eBack, eIn, eInOut, eOut, lerp, ramp } from "../../../theme/lib";
import { Bar, Card, Tag } from "../../../theme/ui";
import { A, ws } from "../script";

/**
 * 6 · NO. 1 RESULT — "and Claude builds it out for you in that look. Because honestly, Claude crushes it as a web dev."
 *
 * In: whip-pan from the right at A.builds. The yourbrand.com page is blank cream with a loading bar until "builds";
 * then it builds top → bottom across ws(57)…ws(63): nav, "Gifts that", "make noise." (salmon), subline, the three
 * product blocks. On "crushes" the camera pushes into the card and a white score badge stamps over the lower-right
 * corner (green ring counts 0 → 100, example data); "</> web dev" pops on "web". Out: fly-up at A.two.
 */

const L = 44;
const T = 640;
const CW = 992;
const LAVENDER = "#C9B8F2"; // approved style frame 6 — the one off-palette product tile

/** Build steps (fraction of ws(57) → ws(63)). */
const STEPS = [0, 0.18, 0.38, 0.6, 0.78, 0.9, 1];
const at = (k: number) => lerp(A.builds + 0.1, ws(62), STEPS[k]) - 0.05; // build starts as the whip lands, no empty page
const RING_AT = () => ws(68) - 0.05;
const RING_FULL = () => Math.min(ws(70) + 0.1, A.two - 0.5);
const PILL_AT = () => ws(72) - 0.05;

const slide = (t: number, a: number, dy = 26): React.CSSProperties => {
  const p = eOut(ramp(t, a, a + 0.32));
  return { opacity: clamp(p * 1.8), transform: `translateY(${(1 - p) * dy}px)` };
};

export const WebResult: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.builds - 0.4 || t > A.two + 0.05) return null;

  const whipIn = eOut(ramp(t, A.builds - 0.36, A.builds - 0.02));
  const flyUp = eIn(ramp(t, A.two - 0.36, A.two - 0.02));
  const push = eInOut(ramp(t, ws(68) - 0.1, ws(73)));
  const drift = Math.sin(t * 0.9) * 0.35;
  const load = ramp(t, A.builds - 0.1, at(6) + 0.3); // URL-bar progress line

  const ring = eOut(ramp(t, RING_AT() + 0.1, RING_FULL()));
  const badge = eBack(ramp(t, RING_AT(), RING_AT() + 0.32));
  const pill = eBack(ramp(t, PILL_AT(), PILL_AT() + 0.3));

  const R = 54;
  const CIRC = 2 * Math.PI * R;

  return (
    <div style={{ ...abs({ inset: 0 }), transform: `translateX(${1400 * (1 - whipIn)}px) translateY(${-1500 * flyUp}px)`, opacity: clamp(1 - flyUp * 4) }}>
      <div style={{ ...abs({ inset: 0 }), transformOrigin: "540px 1060px", transform: `scale(${lerp(1, 1.05, push)})` }}>
        <div style={{ ...abs({ left: L, top: T }), transform: `rotate(${1.2 + drift}deg)` }}>
          <Card w={CW}>
            <Bar title="yourbrand.com" />
            <div style={{ ...abs({ left: 0, top: 82, height: 4, width: `${load * 100}%` }), background: C.peachLn, opacity: 1 - ramp(t, at(6) + 0.3, at(6) + 0.5) }} />
            <div style={{ background: "#F7F1EA", padding: "40px 46px 44px", position: "relative", height: 790 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: DISPLAY, fontSize: 26, fontWeight: 700, color: C.sub, width: 640, ...slide(t, at(0), 14) }}>
                <span style={{ color: C.ink }}>● yourbrand</span>
                <span>shop · story · cart</span>
              </div>
              <div style={{ fontFamily: DISPLAY, fontSize: 108, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.98, marginTop: 40, color: C.ink }}>
                <div style={slide(t, at(1), 40)}>Gifts that</div>
                <div style={{ display: "flex", gap: "0.24em" }}>
                  <span style={slide(t, at(2), 40)}>make</span>
                  <span style={{ color: C.peachLn, ...slide(t, at(2) + 0.12, 40) }}>noise.</span>
                </div>
              </div>
              <div style={{ fontFamily: DISPLAY, fontSize: 31, color: C.sub, marginTop: 22, ...slide(t, at(3), 18) }}>Speakers, synths and radios. Shipped in 2 days.</div>
              <div style={{ display: "flex", gap: 18, marginTop: 38, height: 300 }}>
                <div style={{ flex: 1.3, borderRadius: 24, background: `linear-gradient(150deg,${C.peach},${C.peachLn})`, position: "relative", overflow: "hidden", ...slide(t, at(4), 60) }}>
                  <div style={{ ...abs({ left: 40, top: 60, width: 180, height: 180 }), borderRadius: "50%", background: C.ink }} />
                  <div style={{ ...abs({ left: 90, top: 110, width: 80, height: 80 }), borderRadius: "50%", background: C.peach }} />
                  <div style={{ ...abs({ right: 30, top: 40, width: 110, height: 220 }), borderRadius: 20, background: C.peachLt }} />
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
                  <div style={{ flex: 1, borderRadius: 24, background: C.ink, position: "relative", ...slide(t, at(5), 60) }}>
                    <div style={{ ...abs({ inset: 30 }), display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
                      {Array.from({ length: 8 }, (_, i) => (
                        <div key={i} style={{ borderRadius: 6, background: C.peach, opacity: 0.8 * clamp(ramp(t, at(5) + 0.1 + i * 0.03, at(5) + 0.2 + i * 0.03)) }} />
                      ))}
                    </div>
                  </div>
                  <div style={{ flex: 1, borderRadius: 24, background: LAVENDER, ...slide(t, at(6), 60) }} />
                </div>
              </div>
              <div style={{ ...abs({ right: 36, top: 36 }), ...slide(t, at(0) + 0.1, 10) }}>
                <Tag text="example output" size={24} />
              </div>
            </div>
          </Card>
        </div>

        {/* the stamp: score ring on "crushes", "</> web dev" on "web" */}
        <div
          style={{
            ...abs({ left: 586, top: 1300, width: 430 }),
            transformOrigin: "50% 50%",
            transform: `rotate(${4 - drift}deg) scale(${badge})`,
            opacity: clamp(ramp(t, RING_AT(), RING_AT() + 0.08)),
          }}
        >
          <Card w={430} style={{ padding: "24px 26px", display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ position: "relative", width: 2 * R + 16, height: 2 * R + 16, flex: "none" }}>
              <svg width={2 * R + 16} height={2 * R + 16} style={{ display: "block", transform: "rotate(-90deg)" }}>
                <circle cx={R + 8} cy={R + 8} r={R} fill={C.greenBg} stroke="#D6EBD9" strokeWidth={12} />
                <circle cx={R + 8} cy={R + 8} r={R} fill="none" stroke={C.green} strokeWidth={12} strokeLinecap="round" strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - ring)} />
              </svg>
              <div style={{ ...abs({ inset: 0 }), display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, letterSpacing: "-0.04em", color: C.greenT }}>{Math.round(100 * ring)}</div>
            </div>
            <div>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 32, color: C.ink, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>
                <span style={{ color: C.green }}>✓</span> performance
              </div>
              <div style={{ fontFamily: MONO, fontSize: 22, color: C.sub, marginTop: 8 }}>example data</div>
            </div>
          </Card>
        </div>
        <div style={{ ...abs({ left: 520, top: 1494 }), transformOrigin: "20% 50%", transform: `rotate(${-3 + drift}deg) scale(${pill})`, opacity: clamp(ramp(t, PILL_AT(), PILL_AT() + 0.08)) }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 14, background: C.ink, color: "#fff", borderRadius: 40, padding: "16px 30px", fontFamily: MONO, fontSize: 34, boxShadow: "0 14px 30px -12px rgba(40,30,20,.5)", whiteSpace: "nowrap" }}>
            <span style={{ color: C.peach }}>{"</>"}</span> web dev
          </span>
        </div>
      </div>
    </div>
  );
};

export const webResultCues = (): Cue[] => [
  ...[0, 1, 2, 3, 4, 5, 6].map((k) => ({ t: at(k), sfx: "swipe", vol: k === 1 || k === 2 ? 0.34 : 0.26 })), // the page builds
  { t: RING_AT(), sfx: "pop", vol: 0.32 }, // score badge stamps
  { t: RING_FULL() - 0.05, sfx: "ding", vol: 0.3 }, // 100
  { t: PILL_AT(), sfx: "click", vol: 0.42 }, // </> web dev
  { t: A.two - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // fly-up into the reels editor
];
