import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eBack, eIn, eOut, fill, lerp, ramp } from "../../../theme/lib";
import { A } from "../script";
import { DeviceGlyph, WifiGlyph } from "../ui_wifi";

/**
 * 11 · 2× — the one dark beat. "and boom, my Wi-Fi speed literally doubled. But the craziest part?"
 *
 * The Fixes card scales past the camera into black, and this layer is already under it: its own DarkBg ramps with the
 * reel's darkW, so the frame is dark before the 2× lands. The 2× slams on the word (1.9 → 1, eOut), a salmon square
 * full stop pops 0.26 s after "doubled", the before/after bar draws 9 → 94, and the six devices fade in low as the
 * constellation that sets up the next question. Out at A.devices − 0.34: everything — dark layer included — flies up
 * −1600 and the paper is back underneath for the prompt card.
 */

const IN = A.boom - 0.62;
const OUT = A.devices + 0.02;

const EYE_TOP = 600;
const TWO_TOP = 646;
const CAP_TOP = 982;
const HUB = { x: 540, y: 1256 };

type Node = { kind: "laptop" | "phone" | "tv" | "printer" | "console" | "plug"; x: number; y: number };
/** Six devices in a shallow arc under the hub: it reads in one glance and never touches the 2×. */
const NODES: Node[] = [
  { kind: "laptop", x: 150, y: 1332 },
  { kind: "phone", x: 306, y: 1396 },
  { kind: "tv", x: 462, y: 1428 },
  { kind: "printer", x: 618, y: 1428 },
  { kind: "console", x: 774, y: 1396 },
  { kind: "plug", x: 930, y: 1332 },
];

export const TwoX: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN || t > OUT) return null;

  const out = eIn(ramp(t, A.devices - 0.4, A.devices - 0.12)); // the whole beat flies up, dark included
  const eye = eOut(ramp(t, A.boom - 0.18, A.boom + 0.06));
  const slam = ramp(t, A.boom - 0.02, A.boom + 0.2); // scale 1.9 → 1
  const dot = eBack(clamp(ramp(t, A.doubled + 0.26, A.doubled + 0.52))); // square full stop, 0.26 s after "doubled"
  const dolly = lerp(1, 1.035, ramp(t, IN, A.devices)); // the frame keeps breathing

  const conIn = ramp(t, A.doubled + 0.05, A.doubled + 0.55);

  return (
    <div style={{ ...fill, transform: `translateY(${-1200 * out}px)`, opacity: 1 - 0.85 * out }}>
      <div style={{ ...fill, opacity: clamp(ramp(t, A.boom - 0.56, A.boom - 0.32)) }}>
        {/* the dark beat's own night: opaque, warm, structured — never a translucent wash over paper */}
        <div style={{ ...fill, background: "linear-gradient(180deg,#221D19 0%,#191512 55%,#120F0D 100%)" }} />
        <div style={{ ...fill, background: "radial-gradient(64% 34% at 50% 42%, rgba(120,96,76,.20), rgba(0,0,0,0) 70%)" }} />
        <div style={{ ...fill, backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)", backgroundSize: "64px 64px", transform: `translateY(${t * -10}px)` }} />
        <div style={{ ...fill, background: "radial-gradient(120% 80% at 50% 50%, rgba(0,0,0,0) 52%, rgba(0,0,0,.5) 100%)" }} />
      </div>

      <div style={{ ...fill, opacity: clamp(ramp(t, A.boom - 0.54, A.boom - 0.3) * 1.15) * (1 - out), transformOrigin: "540px 960px", transform: `scale(${dolly})` }}>
        {/* eyebrow */}
        <div
          style={{
            ...abs({ left: 0, right: 0, top: EYE_TOP, height: 40 }),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: MONO,
            fontSize: 28,
            letterSpacing: `${lerp(0.5, 0.34, eye)}em`,
            color: "#9A948B",
            whiteSpace: "nowrap",
            opacity: clamp(eye * 1.5),
            filter: `blur(${(1 - eye) * 8}px)`,
          }}
        >
          AND BOOM
        </div>

        {/* 2×. */}
        <div
          style={{
            ...abs({ left: 0, right: 0, top: TWO_TOP, height: 342 }),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${lerp(1.9, 1, eOut(slam))})`,
            opacity: clamp(slam * 3),
            transformOrigin: "540px 817px",
          }}
        >
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 336, letterSpacing: "-0.06em", lineHeight: 1, color: C.cream }}>2×</span>
          <span
            style={{
              display: "inline-block",
              width: 56,
              height: 56,
              background: C.peach,
              borderRadius: 8,
              marginLeft: 18,
              marginTop: 54,
              flex: "none",
              transform: `scale(${clamp(dot, 0, 1.3)})`,
              transformOrigin: "0 50%",
            }}
          />
        </div>

        {/* what doubled */}
        <div
          style={{
            ...abs({ left: 0, right: 0, top: CAP_TOP, height: 44 }),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: DISPLAY,
            fontWeight: 600,
            fontSize: 34,
            color: "#9A948B",
            whiteSpace: "nowrap",
            opacity: clamp(ramp(t, A.boom + 0.1, A.boom + 0.34) * 1.6),
          }}
        >
          my Wi-Fi speed
        </div>

        {/* the constellation: six devices, one hub, drawn from it */}
        <div style={{ ...fill, opacity: conIn }}>
          <svg width={1080} height={1920} style={abs({ left: 0, top: 0 })}>
            {NODES.map((n, i) => {
              const dx = n.x - HUB.x;
              const dy = n.y - HUB.y;
              const d = Math.hypot(dx, dy);
              const x1 = HUB.x + (dx / d) * 56;
              const y1 = HUB.y + (dy / d) * 56;
              const x2 = n.x - (dx / d) * 48;
              const y2 = n.y - (dy / d) * 48;
              const len = Math.hypot(x2 - x1, y2 - y1);
              const p = eOut(ramp(t, A.doubled + 0.05 + i * 0.045, A.doubled + 0.33 + i * 0.045));
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.peach} strokeWidth={3.5} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} opacity={0.9} />;
            })}
          </svg>

          {/* hub */}
          <div
            style={{
              ...abs({ left: HUB.x - 52, top: HUB.y - 52, width: 104, height: 104 }),
              borderRadius: 52,
              background: "rgba(245,239,234,.10)",
              border: "2px solid rgba(245,239,234,.52)",
              display: "grid",
              placeItems: "center",
              transform: `scale(${eBack(clamp(ramp(t, A.doubled + 0.05, A.doubled + 0.29)))})`,
            }}
          >
            <WifiGlyph size={56} color={C.cream} />
          </div>

          {NODES.map((n, i) => {
            const p = clamp(ramp(t, A.craziest + 0.08 + i * 0.045, A.craziest + 0.3 + i * 0.045));
            return (
              <div
                key={n.kind}
                style={{
                  ...abs({ left: n.x - 45, top: n.y - 45, width: 90, height: 90 }),
                  borderRadius: 45,
                  background: "rgba(245,239,234,.07)",
                  border: "2px solid rgba(245,239,234,.34)",
                  display: "grid",
                  placeItems: "center",
                  transform: `scale(${lerp(0.6, 1, eBack(p))})`,
                }}
              >
                <DeviceGlyph kind={n.kind} size={42} color={C.cream} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
