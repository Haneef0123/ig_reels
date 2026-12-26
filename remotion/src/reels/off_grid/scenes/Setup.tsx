import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, lerp, pop, ramp } from "../../../theme/lib";
import { A, S, ws } from "../script";
import { Check, ChipMark, CREAM, DIM, Island, Phone, SLATE, SLATE_LINE, StatusBar } from "./Phone";

/**
 * 5 · SETUP — "You install it, and it checks what your phone can actually run, then sets it all up for you."
 *
 * The repo card shrinking toward (540, 780) becomes this device: the phone lands on S.setup at 0.86 → 1 with a
 * -5° → -2° swing, so it reads as having dropped out of the collapsing card. The screen is the app's own setup step:
 * four device facts tick green one per word ("install", "it", "checks", "phone"), a 2 px peach sweep scans the list
 * between "checks" and "phone" with a border travelling down it, the BEST FIT card pops on "run,", the progress bar
 * runs 0 → 64 % from "sets" to "you.", and the Continue pill (no download yet) rises on "up". It exits as one fly-up
 * into the models card, on the same 0.34 s window that card rises in.
 */

const W = 596;
const H = 1120;
const LEFT = 242;
const TOP = 596;
const CUT = 1014; // the cropping window; the device's bottom runs under the footer
const CENTRE = "540px 1103px"; // the phone's centre in stage space

const LAND_A = S.setup - 0.36; // 8.21 — the phone falls out of the collapsing repo card
const OUT_A = S.models - 0.34; // the fly-up into the models card
const OUT_B = S.models; // where that card takes over
const OUT_NULL = S.models + 0.05;

/** The list: key, value, and the word each row lands on. */
const ROWS: { k: string; v: string; at: number }[] = [
  { k: "DEVICE", v: "iPhone 17 Pro", at: A.install }, // "install"
  { k: "MEMORY", v: "12 GB RAM", at: ws(31) }, // "it,"
  { k: "CHIP", v: "A19 Pro · Metal", at: A.checks }, // "checks"
  { k: "PHONE CLASS", v: "Flagship · 8 GB+", at: ws(38) }, // "phone"
];

const ROW_H = 86;
const ROW_GAP = 10;
const LIST_H = ROWS.length * ROW_H + (ROWS.length - 1) * ROW_GAP; // 374 — the sweep's travel
const PCT_MAX = 64;
const PCT_END = ws(49); // "you." — the bar is full and the whole thing is set up

export const Setup: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.setup - 0.4 || t > OUT_NULL) return null;

  /* ---- the device: drop out of the card, then fly up into the next one ---- */
  const land = eOut(ramp(t, LAND_A, S.setup));
  const rot = lerp(-5, -2, land);
  const scale = lerp(0.86, 1, land);
  const drop = lerp(-24, 0, land);
  const opacity = clamp(ramp(t, LAND_A, LAND_A + 0.2) * 2);
  const out = eIn(ramp(t, OUT_A, OUT_B));

  /* ---- the screen ---- */
  const head = clamp(ramp(t, LAND_A + 0.14, S.setup) * 2);
  const sweep = eInOut(ramp(t, A.checks, ws(38))); // "checks" → "phone": the scan reads the list
  const sweepOp = clamp(ramp(t, A.checks, A.checks + 0.12) * 2) * (1 - ramp(t, ws(38) - 0.08, ws(38) + 0.04));
  const spot = sweep * (ROWS.length - 1); // 0..3 — the row the scan line is over
  const best = pop(t, A.run, 0.32); // "run,"
  const prog = eInOut(ramp(t, A.sets, PCT_END)); // "sets" → "you."
  const pct = Math.round(PCT_MAX * prog);
  const cta = eOut(ramp(t, ws(47), ws(47) + 0.3)); // "up"

  const overlay = (
    <div style={{ ...abs({ left: 26, right: 26, top: CUT - 172 }), opacity: clamp(cta * 2.4), transform: `translateY(${(1 - cta) * 16}px) scale(${lerp(0.96, 1, cta)})` }}>
      <div style={{ height: 56, borderRadius: 30, background: C.peach, display: "grid", placeItems: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 24, color: C.ink }}>Continue</div>
      <div style={{ fontFamily: MONO, fontSize: 18, textAlign: "center", color: C.sub, marginTop: 12 }}>no download until you choose</div>
    </div>
  );

  return (
    // clipped at the tag row so the fly-up goes under the chrome instead of striping across the headline
    <div style={{ ...abs({ inset: 0 }), clipPath: "inset(560px 0px 0px 0px)" }}>
      <div style={{ ...abs({ inset: 0 }), transformOrigin: CENTRE, transform: `translateY(${drop - 1500 * out}px) scale(${scale})`, opacity }}>
        <Phone w={W} h={H} rot={rot} left={LEFT} top={TOP} cut={CUT} overlay={overlay}>
          <Island />
          <StatusBar size={22} />

          {/* the step header */}
          <div style={{ padding: "36px 30px 0", display: "flex", flexDirection: "column", alignItems: "center", opacity: head, transform: `translateY(${(1 - head) * 14}px)` }}>
            <ChipMark size={76} color={C.peachLt} />
            <div style={{ fontFamily: DISPLAY, fontSize: 36, fontWeight: 800, color: CREAM, marginTop: 12, letterSpacing: "-0.02em" }}>Finding model choices</div>
            <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: "0.06em", color: DIM, marginTop: 6 }}>on-device · no account · no internet</div>
          </div>

          <div style={{ padding: "22px 26px 0" }}>
            {/* the four facts, each ticking green on its word; the sweep highlights the row it is reading */}
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: ROW_GAP }}>
              {ROWS.map((r, k) => {
                const e = pop(t, r.at, 0.3);
                const tick = pop(t, r.at + 0.06, 0.26);
                const hot = clamp(1 - Math.abs(spot - k)) * sweepOp;
                return (
                  <div
                    key={r.k}
                    style={{
                      position: "relative",
                      boxSizing: "border-box",
                      height: ROW_H,
                      background: SLATE,
                      border: `1px solid ${SLATE_LINE}`,
                      borderRadius: 16,
                      padding: "0 18px",
                      display: "flex",
                      alignItems: "center",
                      opacity: clamp(e * 2.6),
                      transform: `translateY(${(1 - e) * 22}px) scale(${0.97 + 0.03 * e})`,
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: "0.12em", color: DIM }}>{r.k}</div>
                      <div style={{ fontFamily: DISPLAY, fontSize: 28, fontWeight: 800, color: CREAM, marginTop: 2, letterSpacing: "-0.01em" }}>{r.v}</div>
                    </div>
                    <div style={{ marginLeft: "auto", transform: `scale(${tick})` }}>
                      <Check size={28} />
                    </div>
                    {hot > 0.02 ? <div style={{ ...abs({ inset: -1 }), border: `2px solid ${C.peachLn}`, borderRadius: 16, opacity: hot * 0.85 }} /> : null}
                  </div>
                );
              })}

              {/* the scan line reading down the list */}
              <div style={{ ...abs({ left: -4, right: -4, top: (LIST_H - 2) * sweep }), height: 2, background: C.peach, opacity: sweepOp, boxShadow: `0 0 16px ${C.peach}` }} />
            </div>

            {/* what the phone can actually run */}
            <div
              style={{
                boxSizing: "border-box",
                marginTop: ROW_GAP,
                background: C.darkD,
                border: `2px solid ${C.peach}`,
                borderRadius: 16,
                padding: "13px 18px",
                opacity: clamp(best * 2.4),
                transform: `translateY(${(1 - best) * 28}px) scale(${lerp(0.94, 1, best)})`,
              }}
            >
              <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: "0.12em", color: C.peachLn }}>BEST FIT FOR 12 GB</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 30, fontWeight: 800, color: CREAM, marginTop: 2, letterSpacing: "-0.02em" }}>Qwen3 4B</div>
                <div style={{ fontFamily: MONO, fontSize: 18, color: DIM }}>2.5 GB</div>
              </div>
              <div style={{ height: 9, borderRadius: 5, background: SLATE_LINE, marginTop: 11, overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", background: C.peach }} />
              </div>
              <div style={{ fontFamily: MONO, fontSize: 18, color: DIM, marginTop: 7 }}>
                setting up · {pct}% · <span style={{ color: C.green }}>fits your phone</span>
              </div>
            </div>
          </div>
        </Phone>
      </div>
    </div>
  );
};
