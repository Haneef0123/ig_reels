import React from "react";
import { C, DISPLAY, MONO, SALMON_BG, SALMON_GRID, clamp, eIn, eOut, fill, lerp, ramp } from "../../../theme/lib";
import { Card } from "../../../theme/ui";
import { A, salmonW } from "../script";
import { BigNumber, MeterBar, Stamp } from "../ui_wifi";

/**
 * 2 · THE CLAIM — "10 times faster, for absolutely free" — the one full-salmon beat.
 *
 * The salmon frame opens out of the speed-test dial (it grows 0.42 → 1 about the gauge centre at 540, 971, exactly
 * where scene 1's push ended) and its own opacity follows salmonW, so the whole beat is the continuation of the push,
 * not a cut. The white poster rides on top, slightly pushed in and tilted −2.2°, so it bleeds a little past the right
 * edge. Inside: a 300 px `10×` with a salmon underline, the before/after bar counting 9 → 94, and the `$0` stamp that
 * slams on "free". Out: the poster collapses to 0.18 at y 780 while the salmon fades to paper, and the 3-step strip
 * of scene 3 stands where it was.
 */

const L = 78,
  T = 640,
  W = 940;
const PADX = 52;

const mono = (size: number, color: string = C.sub, ls = "0.02em"): React.CSSProperties => ({
  fontFamily: MONO,
  fontSize: size,
  letterSpacing: ls,
  color,
  whiteSpace: "nowrap",
});

export const TenX: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.ten - 0.34 || t > A.how + 0.02) return null;

  const sal = salmonW(t); // the frame's salmon weight: the layer is invisible where it is 0
  const open = eOut(ramp(t, A.ten - 0.3, A.ten + 0.02)); // the panel opens out of the gauge
  const enter = eOut(ramp(t, A.ten - 0.2, A.ten + 0.12)); // the poster lands as the salmon does
  const out = eIn(ramp(t, A.how - 0.42, A.how - 0.08)); // collapses into the 3-step strip
  const big = clamp(ramp(t, A.ten - 0.12, A.ten + 0.12) * 1.5);
  const line = eOut(ramp(t, A.ten + 0.1, A.ten + 0.4)); // the underline swipes under 10×
  const row = ramp(t, A.ten + 0.28, A.ten + 0.46);
  const count = eOut(ramp(t, A.ten + 0.42, A.ten + 0.9)); // 9 → 94
  const foot = ramp(t, A.ten + 0.5, A.ten + 0.66);
  const stamp = clamp(ramp(t, A.free - 0.08, A.free + 0.22) * 1.6); // the $0 lands on "free"

  return (
    <div style={{ ...fill }}>
      {/* the full-bleed salmon frame — this scene paints its own beat */}
      <div
        style={{
          ...fill,
          opacity: sal,
          background: SALMON_BG,
          transformOrigin: "540px 971px",
          transform: `scale(${lerp(0.42, 1, open)})`,
          borderRadius: lerp(46, 0, open),
          overflow: "hidden",
          boxShadow: open < 1 ? "0 40px 90px -30px rgba(151,83,60,.55)" : "none",
        }}
      >
        <div style={{ ...fill, ...SALMON_GRID }} />
        <div style={{ ...fill, opacity: 0.32 * open, background: "radial-gradient(70% 44% at 50% 40%,rgba(255,255,255,.28),rgba(255,255,255,0))" }} />
      </div>

      {/* the poster */}
      <div
        style={{
          position: "absolute",
          left: L,
          top: T,
          transformOrigin: "50% 50%",
          transform: `rotate(${-2.2 + Math.sin(t * 0.9) * 0.35}deg) translateY(${out * 140}px) scale(${lerp(lerp(1.6, 1.03, enter), 0.18, out)})`,
          opacity: clamp(enter * 2.2) * (1 - out),
        }}
      >
        <Card w={W}>
          {/* $0 sticker, pinned clear of the 10× */}
          <div style={{ position: "absolute", right: 40, top: 30 }}>
            <Stamp text="$0" p={stamp} size={56} rotate={-6} />
          </div>

          <div style={{ padding: `58px ${PADX}px 50px` }}>
            {/* the number, with its underline swipe */}
            <div style={{ position: "relative", height: 320, opacity: big, transform: `translateY(${(1 - big) * 18}px)` }}>
              <BigNumber size={300} color={C.ink} style={{ letterSpacing: "-0.06em" }}>
                10×
              </BigNumber>
              <div style={{ position: "absolute", left: 6, top: 292, width: 470, height: 16, borderRadius: 8, background: C.peach, transformOrigin: "0 50%", transform: `scaleX(${line})` }} />
            </div>

            {/* before → after, on a shared scale */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: 22, marginTop: 44, height: 160, opacity: clamp(row * 2.4), transform: `translateY(${(1 - row) * 16}px)` }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={mono(22)}>before · Mbps</span>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontFamily: DISPLAY, fontSize: 62, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, color: C.lead }}>9</span>
                  <MeterBar p={0.09} w={170} h={18} />
                </div>
              </div>

              <svg width={64} height={44} viewBox="0 0 64 44" style={{ flex: "none", marginBottom: 14, opacity: clamp(row * 2.4) }}>
                <path d="M2 22 H42" stroke={C.peachLn} strokeWidth={6} strokeLinecap="round" />
                <path d="M32 10 L46 22 L32 34" stroke={C.peachLn} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={mono(22)}>after · Mbps</span>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontFamily: DISPLAY, fontSize: 92, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.86, color: C.ink, width: 118 }}>{Math.round(lerp(9, 94, count))}</span>
                  <MeterBar p={0.09 + 0.85 * count} w={170} h={18} />
                </div>
              </div>
            </div>

            {/* the footnote that keeps the claim honest */}
            <div style={{ ...mono(24, C.sub, "0.04em"), marginTop: 26, opacity: clamp(foot * 2.2) }}>my run · example data</div>
          </div>
        </Card>
      </div>
    </div>
  );
};
