import React from "react";
import { C, MONO, clamp, eIn, eOut, fill, ramp } from "../../../theme/lib";
import { PromptCard } from "../ui_wifi";
import { A } from "../script";

/**
 * 5 · THE PROMPT — "and say: connect to my router and find everything slowing my Wi-Fi down."
 *
 * The prompt card rises from below as the desktop window pushes past the composer, so the two moves join: the app
 * becomes the prompt. The text types from A.say + 0.05 to A.find - 0.25 (word 30 → 41), the send button turns green
 * the moment the sentence is finished, and a faint `press enter ↵` sits on the paper underneath. Out: the card flies
 * up (-1500) while the router card rises from below on the same 0.3 s.
 */

const TEXT = "connect to my router and find everything slowing my Wi-Fi down.";
const LEFT = 80,
  TOP = 690,
  W = 920;

export const Prompt: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.say - 0.28 || t > A.router + 0.06) return null;

  const enter = eOut(ramp(t, A.say - 0.28, A.say + 0.06)); // rises from below
  const out = eIn(ramp(t, A.router - 0.5, A.router - 0.14)); // flies up, the router rises behind it
  const hint = ramp(t, A.router - 0.7, A.router - 0.5) * (1 - ramp(t, A.router - 0.42, A.router - 0.3));
  const done = t >= A.router - 0.45; // sent:

  return (
    // the fly-up is clipped at the tag row (outer box), so the card slides UNDER the headline instead of striping
    // across it; the clip lives outside the transform, otherwise it would ride up with the card
    <div style={{ ...fill, clipPath: "inset(600px 0px 0px 0px)" }}>
      <div style={{ ...fill, transform: `translateY(${-900 * out}px)`, opacity: 1 - 0.92 * out }}>
        {/* paper-level hint, behind the card */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 1360, textAlign: "center", fontFamily: MONO, fontSize: 24, letterSpacing: "0.12em", color: C.sub, opacity: 0.5 * hint }}>
          press enter ↵
        </div>

        <div
          style={{
            position: "absolute",
            left: LEFT,
            top: TOP,
            opacity: clamp(enter * 1.6),
            transform: `translateY(${(1 - enter) * 120}px)`,
          }}
        >
          <PromptCard w={W} t={t} t0={A.say + 0.05} t1={A.router - 0.5} text={TEXT} title="Claude Code" tag="plain English" done={done} />
        </div>
      </div>
    </div>
  );
};
