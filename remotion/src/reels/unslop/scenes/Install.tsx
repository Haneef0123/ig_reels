import React from "react";
import { C, MONO, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Bar, Card, Tag } from "../../../theme/ui";
import { A, S } from "../script";

/**
 * 5 · INSTALL — "It's a free skill for Claude Code and Codex."
 *
 * The full-salmon Name panel is collapsing to 0.30 about (540, 780); this card is growing from that same point on the
 * same 0.30 s, so the panel IS the terminal. It lands on 9.62 — the frame "It's" is said on — and then types itself in:
 * `➜ claude`, the peach prompt box, `/unslop this dashboard` typed on A.install, the audit lines, and the two ✓ done
 * states, each on its own word. Green is used only for those done marks.
 * It leaves by flying straight up (eIn) while the repo card rises from below — one move, two cards.
 */

const LEFT = 50;
const TOP = 636;
const W = 980;

const IN_A = S.install - 0.3; // 9.32 — the terminal grows out of the Name panel
const IN_B = S.install; // 9.62 — full size, the frame "It's" lands on
const OUT_A = 11.5; // fly-up
const OUT_B = S.repo + 0.02; // 11.86 — clear of the frame
const OUT_NULL = S.repo + 0.02;

const CMD = "/unslop this dashboard";
const TYPE_A = A.install + 0.18; // 9.86
const TYPE_B = A.install + 0.7; // 10.38
const FOOT_A = 11.2; // the install line, under the card

/** A terminal output line: 14 px lift + fade, keyed to its own word. */
const line = (t: number, at: number): React.CSSProperties => {
  const p = eOut(ramp(t, at, at + 0.26));
  return { opacity: p, transform: `translateY(${(1 - p) * 14}px)` };
};

export const Install: React.FC<{ t: number }> = ({ t }) => {
  if (t < S.install - 0.34 || t > OUT_NULL) return null;

  const grow = eOut(ramp(t, IN_A, IN_B));
  const alive = ramp(t, IN_B, OUT_A); // 1.00 → 1.01: never settles
  const out = eIn(ramp(t, OUT_A, OUT_B));
  const fade = 1 - ramp(t, OUT_A + 0.02, OUT_A + 0.2); // the white card must not smear down the frame
  const shrink = lerp(1, 0.24, out); // collapse, not a fly-up: a fast white card smears into a slug under motion blur
  const s = lerp(0.3, 1, grow) * lerp(1, 1.01, alive);

  /* before IN_A the Name panel still owns the frame — this only keeps a tiny card from sitting on the salmon */
  const appear = clamp(ramp(t, S.install - 0.32, S.install - 0.28) * 1.4);

  const typed = Math.round(CMD.length * ramp(t, TYPE_A, TYPE_B));
  const caretOn = t >= A.install + 0.02 && Math.sin(t * 16) > 0;

  const cmdLine = eOut(ramp(t, IN_B + 0.02, IN_B + 0.2)); // `➜ claude`
  const boxIn = eOut(ramp(t, IN_B + 0.04, IN_B + 0.24)); // the prompt box
  const tagClaude = pop(t, A.claude, 0.3);
  const tagCodex = pop(t, A.codex, 0.3);
  const tagAnti = pop(t, A.codex + 0.16, 0.3);
  const foot = eOut(ramp(t, FOOT_A, FOOT_A + 0.24));

  return (
    <div style={{ ...fill, transformOrigin: "540px 780px", transform: `scale(${s * shrink}) rotate(${3 * out}deg)`, opacity: appear * fade }}>
      <div style={{ ...abs({ left: LEFT, top: TOP, width: W }), transform: "rotate(-1.2deg)", transformOrigin: "50% 0" }}>
        <Card w={W} style={{ boxSizing: "border-box" }}>
          <Bar title="terminal" />

          <div style={{ padding: "42px 52px 46px" }}>
            {/* the prompt */}
            <div style={{ fontFamily: MONO, fontSize: 42, lineHeight: 1.2, color: C.ink, opacity: cmdLine, transform: `translateY(${(1 - cmdLine) * 10}px)` }}>
              <span style={{ color: C.peachInk }}>➜</span> claude
            </div>

            {/* what I typed — the box carries a peach ring, the text types itself on A.install */}
            <div
              style={{
                marginTop: 26,
                boxSizing: "border-box",
                border: `3px solid ${C.peachLn}`,
                borderRadius: 18,
                padding: "24px 26px",
                background: C.card,
                boxShadow: "0 0 0 6px rgba(244,168,132,.18), 0 18px 34px -20px rgba(151,83,60,.5)",
                opacity: boxIn,
                transform: `translateY(${(1 - boxIn) * 12}px)`,
              }}
            >
              <div style={{ fontFamily: MONO, fontSize: 46, lineHeight: 1.2, color: C.ink, whiteSpace: "nowrap" }}>
                {CMD.slice(0, typed)}
                <span
                  style={{
                    display: "inline-block",
                    width: 6,
                    height: 38,
                    marginLeft: 6,
                    verticalAlign: -6,
                    background: C.peachLn,
                    opacity: t >= A.install && caretOn ? 1 : 0.18,
                  }}
                />
              </div>
            </div>

            {/* what it says back */}
            <div style={{ marginTop: 26 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 30, color: C.sub, ...line(t, A.install + 0.85) }}>
                <span style={{ width: 14, height: 14, borderRadius: 7, background: C.peach, flex: "none" }} />
                auditing 6 signs…
              </div>
              <div style={{ marginTop: 16, fontFamily: MONO, fontSize: 32, color: C.ink, ...line(t, A.claude) }}>
                <span style={{ color: C.green }}>✓</span> purple gradient · hero
              </div>
              <div style={{ marginTop: 12, fontFamily: MONO, fontSize: 32, color: C.ink, ...line(t, A.code) }}>
                <span style={{ color: C.green }}>✓</span> colored glow · cards
              </div>
            </div>

            <div style={{ height: 2, background: C.soft, margin: "30px 0 24px" }} />

            {/* which harnesses it is done in — green only for the one that finished */}
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ transform: `scale(${tagClaude})`, transformOrigin: "0 50%", opacity: clamp(tagClaude * 2) }}>
                <Tag text="✓ Claude Code" kind="green" size={26} />
              </div>
              <div style={{ transform: `scale(${tagCodex})`, transformOrigin: "0 50%", opacity: clamp(tagCodex * 2) }}>
                <Tag text="Codex" kind="grey" size={26} />
              </div>
              <div style={{ transform: `scale(${tagAnti})`, transformOrigin: "0 50%", opacity: clamp(tagAnti * 2) }}>
                <Tag text="Antigravity" kind="grey" size={26} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* install once — mono, straight under the card */}
      <div style={{ ...abs({ left: LEFT, top: 1472, width: W }), textAlign: "center", fontFamily: MONO, fontSize: 22, lineHeight: 1.45, color: C.sub, opacity: foot, transform: `translateY(${(1 - foot) * 10}px)` }}>
        <div>install once · claude plugin install unslop</div>
        <div style={{ color: C.lead }}>--marketplace heydamir/unslop</div>
      </div>
    </div>
  );
};
