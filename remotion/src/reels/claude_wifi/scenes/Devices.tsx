import React from "react";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, fill, lerp, ramp } from "../../../theme/lib";
import { Card, Cursor, Pill } from "../../../theme/ui";
import { A } from "../script";
import { DeviceRow, Stamp, type DevState } from "../ui_wifi";

/**
 * 13 · THE DEVICE LIST — "It found two devices that weren't mine. Someone's been using my Wi-Fi for free.
 * I picked the ones I knew and Claude blocked the rest."
 *
 * One card (940 × 800 at 70, 600): six rows, each one on its own word. The two strangers flag salmon with an
 * `unknown` chip and shift right (A.two + 0.1), the stamp slams over them on "for free", the four known rows tick
 * green one by one under a cursor as the owner picks them, and at A.blocked the strangers strike out, shake, and the
 * count becomes `4 known · 2 blocked`. Out at A.guide − 0.3: the card slides left −1200 and up under the wipe.
 */

const IN = A.two - 0.34;
const OUT = A.guide + 0.06;
const CARD_X = 70;
const CARD_Y = 600;
const CARD_W = 940;
const CARD_H = 860;
/** rows: first row top inside the card's padding box; a DeviceRow lands at 98 tall, 8 apart */
const ROW_TOP = 172;
const ROW_H = 106;
/** the DeviceRow check badge's centre, in CARD-LOCAL px (measured off a still: abs 955, 817) */
const BADGE_Y = 223;

type Kind = "laptop" | "phone" | "tv" | "printer" | "console" | "plug";
const ROWS: { kind: Kind; name: string; meta: string; unknown: boolean }[] = [
  { kind: "laptop", name: "MacBook Pro (you)", meta: "192.168.1.10", unknown: false },
  { kind: "phone", name: "iPhone 15 (you)", meta: "192.168.1.11", unknown: false },
  { kind: "tv", name: "Living room TV", meta: "192.168.1.14", unknown: false },
  { kind: "printer", name: "Office printer", meta: "192.168.1.16", unknown: false },
  { kind: "phone", name: "Android-9f2c", meta: "192.168.1.42", unknown: true },
  { kind: "plug", name: "ESP-4A1B", meta: "192.168.1.57", unknown: true },
];

const BLOCKED = A.blocked + 0.06;

export const Devices: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN || t > OUT) return null;

  const enter = eOut(ramp(t, IN, IN + 0.34)); // rises from below, the prompt card flies up
  const ex = eIn(ramp(t, A.guide - 0.3, A.guide)); // slides left and up under the wipe
  const stampP = ramp(t, A.using + 0.02, A.using + 0.3);
  const blocked = t >= BLOCKED;
  const countP = clamp(ramp(t, BLOCKED + 0.08, BLOCKED + 0.3));

  // the cursor that picks the four known devices
  const curP = eInOut(ramp(t, A.mine + 0.02, A.mine + 0.6));
  const curX = 846;
  const curY = lerp(BADGE_Y + 30, BADGE_Y + 3 * ROW_H + 12, curP);
  const curOn = ramp(t, A.mine - 0.06, A.mine + 0.08) * (1 - ramp(t, A.mine + 0.72, A.mine + 0.9));

  return (
    <div style={{ ...fill, transform: `translate(${-1200 * ex}px, ${(1 - enter) * 680 - 240 * ex}px) rotate(${-3 * ex}deg)`, opacity: clamp(enter * 1.6) }}>
      <div style={{ ...abs({ left: CARD_X, top: CARD_Y, width: CARD_W }) }}>
        <Card w={CARD_W} style={{ height: CARD_H, padding: 0 }}>
          {/* header */}
          <div style={{ ...abs({ left: 28, top: 26, right: 28 }), display: "flex", alignItems: "center", height: 50 }}>
            <span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 34, letterSpacing: "-0.02em", color: C.ink, whiteSpace: "nowrap" }}>devices on your Wi-Fi</span><span style={{ fontFamily: MONO, fontSize: 22, color: C.sub, letterSpacing: "0.08em", marginTop: 2 }}>example data · recreated UI</span></span>
            <div style={{ marginLeft: "auto", transformOrigin: "100% 50%", transform: `scale(${1 + 0.08 * Math.sin(countP * Math.PI)})`, display: "flex", justifyContent: "flex-end" }}>
              <Pill text={blocked ? "4 known · 2 blocked" : "6 online"} size={24} dot={blocked ? C.green : C.peach} />
            </div>
          </div>

          {/* the six rows */}
          <div style={{ ...abs({ left: 26, right: 26, top: ROW_TOP }), display: "flex", flexDirection: "column", gap: 8 }}>
            {ROWS.map((r, i) => {
              const rowP = ramp(t, A.two + i * 0.05, A.two + i * 0.05 + 0.3);
              // a stranger lands as an ordinary row, then flags 0.2 s later (never before it is on screen)
              const flagAt = Math.max(A.two + 0.1, A.two + i * 0.05 + 0.2);
              const flagP = eOut(ramp(t, flagAt, flagAt + 0.18));
              const state: DevState = r.unknown ? (blocked ? "blocked" : "unknown") : "known";
              const shake = blocked ? Math.sin((t - BLOCKED) * 46 + i) * 10 * (1 - ramp(t, BLOCKED, BLOCKED + 0.34)) : 0;
              const shift = r.unknown ? 10 * flagP : 0;
              return (
                <div key={r.name} style={{ transform: `translateX(${shift + shake}px)` }}>
                  <DeviceRow kind={r.kind} name={r.name} meta={r.meta} state={state} p={rowP} checked={r.unknown ? true : t >= A.mine + i * 0.12} />
                </div>
              );
            })}
          </div>
        </Card>

        {/* the stamp over the two strangers — it drops away when the block lands */}
        <div style={{ ...abs({ left: 150, top: 900 }), transformOrigin: "12% 50%", opacity: 1 - ramp(t, BLOCKED, BLOCKED + 0.3), transform: `translateY(${34 * eIn(ramp(t, BLOCKED, BLOCKED + 0.3))}px)` }}>
          <Stamp text="using my Wi-Fi for free" p={stampP} size={36} rotate={-3} />
        </div>

      </div>
    </div>
  );
};
