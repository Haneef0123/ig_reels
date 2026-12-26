import React from "react";
import { C, DISPLAY, MONO, SHADOW, abs, clamp, eIn, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Tag } from "../../../theme/ui";
import { A, S } from "../script";
import { Check } from "./PhoneUi";

/**
 * 5 · PRO SYNC — the same document on the phone and on the Mac, five devices under one licence.
 *
 * It rises from below as the actions card flies up out of frame (one vertical move). The iPhone card lands on "Phone",
 * the arrow draws itself across on "sync," and the Mac card — the destination — lands already filled salmon, so the eye
 * follows the document rather than reading two cards. The five device tiles tick up on "five" and the count lands on
 * "devices". It leaves by pushing up into the price card.
 */

/* ---------------------------------------------------------------- geometry */
const CL = 52;
const CT = 636;
const CW = 972;

/* ---------------------------------------------------------------- timing */
const IN_A = S.sync - 0.3;
const IN_B = S.sync;
const OUT_A = S.price - 0.42;
const OUT_B = S.price - 0.16;

const Arrow: React.FC<{ p: number }> = ({ p }) => (
  <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke={C.peachInk} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: clamp(p * 3) }}>
    <path d="M4 12h15" strokeDasharray={15} strokeDashoffset={15 * (1 - clamp(p, 0, 1))} />
    <path d="M13 6l6 6-6 6" style={{ opacity: clamp((p - 0.55) * 3) }} />
  </svg>
);

const Device: React.FC<{ label: string; fg: string; doc: string; meta: string; hot?: boolean }> = ({ label, fg, doc, meta, hot }) => (
  <div style={{ flex: 1, border: `2px solid ${hot ? C.peachLn : C.cardLine}`, borderRadius: 24, padding: 24, background: hot ? C.peachLt : "#FBF8F4" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span style={{ fontFamily: MONO, fontSize: 20, color: fg }}>{label}</span>
      <span style={{ marginLeft: "auto" }}>
        <Check size={24} />
      </span>
    </div>
    <div style={{ fontFamily: DISPLAY, fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em", marginTop: 16, color: C.ink }}>{doc}</div>
    <div style={{ fontFamily: MONO, fontSize: 19, color: fg, marginTop: 6 }}>{meta}</div>
    <div style={{ height: 9, borderRadius: 5, background: hot ? "#F2C9B4" : "#EFECE7", marginTop: 20 }} />
    <div style={{ height: 9, borderRadius: 5, background: hot ? "#F2C9B4" : "#EFECE7", marginTop: 10, width: "70%" }} />
  </div>
);

export const Sync: React.FC<{ t: number }> = ({ t }) => {
  if (t < IN_A || t > OUT_B + 0.05) return null;

  const enter = eOut(ramp(t, IN_A, IN_B));
  const leave = eIn(ramp(t, OUT_A, OUT_B));
  const drift = ramp(t, IN_B, OUT_A);

  const phone = pop(t, A.phoneMac, 0.3);
  const link = ramp(t, A.sync - 0.02, A.sync + 0.34);
  const mac = pop(t, A.sync + 0.06, 0.3);
  const count = pop(t, A.devices, 0.3);

  return (
    <div style={{ ...fill, transform: `translateY(${lerp(900, 0, enter)}px) translateY(${-760 * leave}px)`, opacity: clamp(enter * 2.4) }}>
      <div
        style={{
          ...abs({ left: CL, top: CT }),
          width: CW,
          boxSizing: "border-box",
          background: C.card,
          border: `2px solid ${C.cardLine}`,
          borderRadius: 30,
          boxShadow: SHADOW,
          padding: "38px 42px 34px",
          transformOrigin: "50% 0%",
          transform: `rotate(${lerp(-0.7, -0.2, drift)}deg)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 800, letterSpacing: "0.1em", color: C.lead }}>PRO SYNC</div>
          <div style={{ marginLeft: "auto" }}>
            <Tag text="encrypted · device to device" kind="grey" size={26} />
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "stretch", gap: 20, marginTop: 26 }}>
          <div style={{ flex: 1, opacity: clamp(phone * 2.4), transform: `translateY(${(1 - clamp(phone, 0, 1.1)) * 22}px)` }}>
            <Device label="IPHONE" fg={C.lead} doc="Acme rollout" meta="edited 9:41" />
          </div>
          <div style={{ display: "grid", placeItems: "center", width: 60 }}>
            <Arrow p={link} />
          </div>
          <div style={{ flex: 1, opacity: clamp(mac * 2.4), transform: `translateY(${(1 - clamp(mac, 0, 1.1)) * 22}px)` }}>
            <Device label="MAC" fg={C.peachD} doc="Acme rollout" meta="opened 9:42" hot />
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 30 }}>
          <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.14em", color: C.lead }}>ONE KEY COVERS</div>
          <div style={{ display: "flex", gap: 10 }}>
            {[0, 1, 2, 3, 4].map((i) => {
              const p = pop(t, A.five + i * 0.06, 0.24);
              return <span key={i} style={{ width: 34, height: 34, borderRadius: 10, background: C.peach, border: `2px solid ${C.peachLn}`, transform: `scale(${clamp(p, 0, 1)})` }} />;
            })}
          </div>
          <div style={{ marginLeft: "auto", fontFamily: DISPLAY, fontSize: 30, fontWeight: 800, color: C.ink, opacity: clamp(count * 2.2), transform: `translateY(${(1 - clamp(count, 0, 1.1)) * 10}px)` }}>5 devices</div>
        </div>
      </div>
    </div>
  );
};
