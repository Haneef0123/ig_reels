import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, fill, lerp, mix, pop, ramp } from "../../../theme/lib";
import { Cursor, Tag } from "../../../theme/ui";
import { A, ws } from "../script";
import { ClaudeCard, Hf } from "../ui_hf";

/**
 * 12 · CONNECT — "To try this yourself, connect Higgsfield MCP to Claude." (176–184)
 * In: fly-up (Commands leaves up). Claude · Settings → Connectors, Higgsfield MCP row in a salmon glow. The cursor
 * glides to the toggle and presses it on "connect" (180); the knob slides and turns green at ws(180)+0.1, "✓ connected"
 * pops; "custom connector" on "MCP" (182). Out: whip-pan left at A.newUser.
 */

const PRESS = ws(180);
const ROW = { left: 44, top: 210, w: 912, h: 150 };
const TOGGLE = { x: ROW.left + ROW.w - 3 - 28 - 60, y: ROW.top + ROW.h / 2 }; // toggle centre, card px

export const Connect: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.connect - 0.4 || t > A.newUser + 0.05) return null;
  const enter = eOut(ramp(t, A.connect - 0.36, A.connect - 0.02));
  const exit = eIn(ramp(t, A.newUser - 0.36, A.newUser - 0.02));
  const drift = Math.sin(t * 0.9) * 0.35;
  const push = lerp(1, 1.03, ramp(t, A.connect, A.newUser));

  const glide = eInOut(ramp(t, Math.max(A.connect + 0.05, PRESS - 0.75), PRESS - 0.04));
  const cur = { x: lerp(960, TOGGLE.x + 8, glide), y: lerp(720, TOGGLE.y + 6, glide) };
  const press = 1 - Math.sin(ramp(t, PRESS - 0.05, PRESS + 0.13) * Math.PI) * 0.16;
  const on = eInOut(ramp(t, PRESS, PRESS + 0.2)); // midpoint (green) at ws(180)+0.1
  const ok = pop(t, PRESS + 0.2);
  const custom = pop(t, ws(182) - 0.05);

  return (
    <div style={{ ...fill, transform: `translate(${-1400 * exit}px, ${1500 * (1 - enter)}px)` }}>
      <div style={{ ...abs({ left: 40, top: 650 }), transformOrigin: "50% 40%", transform: `scale(${push}) rotate(${-1 + drift}deg)` }}>
        <ClaudeCard w={1000} title="Claude · Settings" style={{ height: 740 }}>
          <div style={{ ...abs({ left: 44, top: 120 }), fontFamily: DISPLAY, fontSize: 50, fontWeight: 800, letterSpacing: "-0.03em", color: C.ink }}>Connectors</div>

          <div
            style={{
              ...abs({ left: ROW.left, top: ROW.top, width: ROW.w, height: ROW.h }),
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "0 28px",
              borderRadius: 24,
              border: `3px solid ${C.peachLn}`,
              background: "#FBF8F4",
              boxShadow: "0 0 0 8px rgba(244,168,132,.18)",
            }}
          >
            <Hf size={84} />
            <div>
              <div style={{ fontFamily: DISPLAY, fontSize: 46, fontWeight: 800, letterSpacing: "-0.02em", color: C.ink }}>Higgsfield MCP</div>
              <div style={{ fontFamily: MONO, fontSize: 26, color: C.sub, marginTop: 6 }}>mcp.higgsfield.ai/mcp</div>
            </div>
            <div style={{ marginLeft: "auto", width: 120, height: 66, borderRadius: 40, background: mix("#D9D6D0", C.green, on), position: "relative", flex: "none" }}>
              <div style={{ ...abs({ left: lerp(6, 60, on), top: 6, width: 54, height: 54 }), borderRadius: "50%", background: C.card, boxShadow: "0 3px 8px rgba(0,0,0,.18)" }} />
            </div>
          </div>

          {["Google Drive", "GitHub"].map((n, i) => (
            <div key={n} style={{ ...abs({ left: 72, top: 410 + i * 120, height: 80 }), display: "flex", alignItems: "center", gap: 24, opacity: 0.45 }}>
              <span style={{ width: 60, height: 60, borderRadius: 16, background: C.cardLine }} />
              <span style={{ fontFamily: DISPLAY, fontSize: 36, fontWeight: 700, color: C.ink }}>{n}</span>
            </div>
          ))}

          <div style={{ ...abs({ left: 44, top: 640 }), display: "flex", gap: 14 }}>
            <span style={{ display: "inline-flex", opacity: clamp(ok * 3), transform: `scale(${ok})`, transformOrigin: "0 50%" }}>
              <Tag text="✓ connected" kind="green" />
            </span>
            <span style={{ display: "inline-flex", opacity: clamp(custom * 3), transform: `scale(${custom})`, transformOrigin: "0 50%" }}>
              <Tag text="custom connector" />
            </span>
          </div>
        </ClaudeCard>

        {/* the cursor rides with the card; tip at (11, 5) of the 64 px glyph */}
        <div style={{ ...abs({ left: cur.x - 11, top: cur.y - 5 }), opacity: clamp(ramp(t, A.connect + 0.05, A.connect + 0.2)), transform: `scale(${press})`, transformOrigin: "11px 5px" }}>
          <Cursor size={64} />
        </div>
      </div>
    </div>
  );
};

export const connectCues = (): Cue[] => [
  { t: A.connect - 0.3, sfx: "whoosh_fast", vol: 0.46 }, // fly-up from Commands
  { t: PRESS - 0.02, sfx: "click", vol: 0.5 }, // cursor presses the toggle
  { t: PRESS + 0.18, sfx: "ding", vol: 0.32 }, // ✓ connected
  { t: ws(182) - 0.03, sfx: "pop_small", vol: 0.2 }, // custom connector tag
];
