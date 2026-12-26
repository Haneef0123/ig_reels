import React from "react";
import { clamp, eIn, eOut, fill, ramp } from "../../../theme/lib";
import { PromptCard } from "../ui_wifi";
import { A } from "../script";

/**
 * 12 · THE SECOND PROMPT — "Show me every device on my Wi-Fi and flag anything I don't recognize."
 *
 * The dark beat flies up, the paper is back, and the prompt card rises from below into the same slot the first prompt
 * used (920 wide at 80, 690), tagged `same chat`. The text types from A.devices + 0.02 to A.flag + 1.2 — a long,
 * unhurried sentence — then the send button turns green just before the device list takes the question over.
 * Out at A.two − 0.3: card flies up −1500 while the device list rises behind it.
 */

const LEFT = 80;
const TOP = 690;
const W = 920;
const TEXT = "show me every device on my Wi-Fi and flag anything I don't recognize.";

export const DevicePrompt: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.devices - 0.22 || t > A.two + 0.02) return null;

  const enter = eOut(ramp(t, A.devices - 0.22, A.devices + 0.02));
  const out = eIn(ramp(t, A.two - 0.42, A.two - 0.1));
  const done = t >= A.two - 0.25;

  return (
    <div style={{ ...fill, transform: `translateY(${(1 - enter) * 1100 - 1500 * out}px)`, opacity: clamp(enter * 1.6) }}>
      <div style={{ position: "absolute", left: LEFT, top: TOP, width: W }}>
        <PromptCard w={W} t={t} t0={A.devices + 0.02} t1={A.flag + 1.2} text={TEXT} title="Claude Code" tag="same chat" done={done} />
      </div>
    </div>
  );
};
