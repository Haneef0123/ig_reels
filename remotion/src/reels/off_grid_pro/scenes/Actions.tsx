import React from "react";
import { C, DISPLAY, MONO, SHADOW, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, S } from "../script";
import { Check } from "./PhoneUi";

/**
 * 4 · THE ACTIONS — the draft is written from memory and then stops: it waits for a yes.
 *
 * It whips in from the right, mirroring the memory card's exit, so the two are one lateral move. The reply types itself
 * on "drafts" (type_tick per burst), the approval ring lands on "waits", the ✓ and the "approved" tag on "yes". The
 * footer line is the honesty of the beat: nothing runs until you tap send.
 */

/* ---------------------------------------------------------------- geometry */
const CL = 56;
const CT = 628;
const CW = 968;

/* ---------------------------------------------------------------- timing */
const IN_A = S.actions - 0.34;
const IN_B = S.actions;
const OUT_A = S.sync - 0.3;
const OUT_B = S.sync;

const BODY = "Hi Sam — Thursday works. I'll move the review to 4pm and send the updated plan tonight.";

export const Actions: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B + 0.05) return null;

  const enter = eOut(ramp(t, IN_A, IN_B));
  const leave = eIn(ramp(t, OUT_A, OUT_B));
  const drift = ramp(t, IN_B, OUT_A);

  const typed = Math.floor(ramp(t, A.drafts + 0.1, A.waits - 0.06) * BODY.length);
  const ring = clamp(ramp(t, A.waits - 0.02, A.waits + 0.22) * (1 - ramp(t, A.yes - 0.02, A.yes + 0.2)));
  const approved = pop(t, A.yes, 0.3);
  const card = pop(t, A.drafts, 0.32);

  return (
    <div
      style={{
        ...fill,
        transform: `translateX(${lerp(1400, 0, enter)}px) translateY(${-1150 * leave}px)`,
        opacity: clamp(enter * 2.4),
      }}
    >
      <div
        style={{
          ...abs({ left: CL, top: CT }),
          width: CW,
          boxSizing: "border-box",
          background: C.card,
          border: `2px solid ${C.cardLine}`,
          borderRadius: 30,
          boxShadow: SHADOW,
          transformOrigin: "50% 0%",
          transform: `rotate(${lerp(1, 0.5, drift)}deg) scale(${lerp(0.96, 1, enter)})`,
        }}
      >
        <div style={{ padding: "34px 44px 0", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", color: C.ink }}>Draft ready</div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
            <Tag text="needs your yes" kind="salmon" size={26} />
            <span style={{ opacity: clamp(approved * 2), transform: `scale(${lerp(0.5, 1, approved)})`, display: "inline-flex", alignItems: "center", gap: 8, background: C.greenBg, border: "2px solid #BFE3C6", borderRadius: 30, padding: "8px 18px", fontFamily: MONO, fontSize: 24, color: C.greenT }}>
              <Check size={22} /> approved
            </span>
          </div>
        </div>

        <div style={{ fontFamily: MONO, margin: "16px 44px 0", fontSize: 21, letterSpacing: "0.08em", color: C.lead }}>REPLY TO ACME · GMAIL · 1 SOURCE</div>

        <div
          style={{
            margin: "16px 44px 0",
            border: `2px solid ${C.cardLine}`,
            borderRadius: 22,
            padding: "24px 28px",
            background: "#FBF8F4",
            opacity: clamp(card * 2),
            transform: `translateY(${(1 - clamp(card, 0, 1.1)) * 26}px)`,
          }}
        >
          <div style={{ fontFamily: DISPLAY, fontSize: 31, fontWeight: 800, letterSpacing: "-0.02em", color: C.ink }}>Re: rollout plan — Thursday works</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 26, color: "#5A574F", lineHeight: 1.4, marginTop: 12, minHeight: 110 }}>
            {BODY.slice(0, typed)}
            {typed > 0 && typed < BODY.length ? <span style={{ color: C.peachLn }}>|</span> : null}
          </div>
          <div style={{ fontFamily: MONO, fontSize: 20, color: "#A9A49C", marginTop: 14 }}>drafted from memory · not sent yet</div>
        </div>

        <div style={{ display: "flex", gap: 14, margin: "22px 44px 0" }}>
          <div
            style={{
              flex: 1,
              height: 82,
              borderRadius: 20,
              background: C.ink,
              color: C.card,
              display: "grid",
              placeItems: "center",
              fontFamily: DISPLAY,
              fontSize: 29,
              fontWeight: 800,
              position: "relative",
              boxShadow: ring > 0.02 ? `0 0 0 ${4 + 8 * ring}px rgba(244,168,132,${0.55 * ring})` : "none",
              transform: `scale(${1 - 0.03 * ring})`,
            }}
          >
            Send it
          </div>
          <div style={{ flex: 1, height: 82, borderRadius: 20, background: C.soft, border: `2px solid ${C.cardLine}`, display: "grid", placeItems: "center", fontFamily: DISPLAY, fontSize: 29, fontWeight: 800, color: "#5A574F" }}>Edit</div>
        </div>

        <div style={{ display: "flex", gap: 10, margin: "22px 44px 0", flexWrap: "wrap" }}>
          {["gmail", "linear", "jira", "notion"].map((k) => (
            <Tag key={k} text={k} kind="grey" size={26} />
          ))}
        </div>

        <div style={{ fontFamily: MONO, margin: "20px 44px 30px", fontSize: 21, color: "#5A574F", display: "flex", alignItems: "center", gap: 12 }}>
          <Check size={26} color={C.greenT} />
          nothing runs until you tap send
        </div>
      </div>
    </div>
  );
};
