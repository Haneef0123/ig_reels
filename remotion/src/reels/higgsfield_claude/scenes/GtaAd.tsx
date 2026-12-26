import React from "react";
import type { Cue } from "../../../theme/kit";
import { C, DISPLAY, MONO, abs, clamp, eIn, eInOut, eOut, fill, lerp, pop, ramp } from "../../../theme/lib";
import { Card, Tag } from "../../../theme/ui";
import { A, ws } from "../script";
import { ArtBottle, ArtSunset, Hf } from "../ui_hf";

/**
 * 10 · PRODUCT AD — "And number four, turn a product photo into a GTA inspired ad. GTA is all over the place, so this
 * is sure shot viral material." (words 144–168)
 *
 * Flies up in at A.four4 (the dark Film beat leaves upward). The product.jpg card starts big in the middle, bumps on
 * "product photo" (149), then on "into" (151) slides to its top-left slot while a salmon arrow draws to where the poster
 * lands; the "GTA INSPIRED" poster slams on 153. "GTA is all over the place" (156/158/160): three smaller poster
 * variants fly in around it like a collage. "sure shot viral" (165–167): a views counter counts to 1.2M (example data)
 * and a salmon VIRAL sticker slams on 167. Out: whip-pan left at A.commands.
 */

const PRODUCT = { x: 60, y: 660, w: 380, h: 494 };
const POSTER = { x: 330, y: 880, w: 710, h: 700 };

type Variant = { x: number; y: number; w: number; h: number; rot: number; from: [number, number]; word: number; label: string; sky: [string, string]; kind: "city" | "palm" | "grid" };
const VARIANTS: Variant[] = [
  { x: 690, y: 628, w: 320, h: 228, rot: 6, from: [520, -260], word: 156, label: "NIGHT DRIVE", sky: [C.ink, C.peachD], kind: "city" },
  { x: 58, y: 1196, w: 270, h: 350, rot: -6, from: [-480, 220], word: 158, label: "PALM HEAT", sky: [C.dark, C.peach], kind: "palm" },
  { x: 800, y: 1366, w: 220, h: 200, rot: 7, from: [460, 360], word: 160, label: "SUNSET RUN", sky: [C.darkD, C.peachLn], kind: "grid" },
];

/** A small poster variant (ours: flat shapes, no game logos or fonts). */
const MiniPoster: React.FC<{ v: Variant }> = ({ v }) => {
  const { w, h } = v;
  return (
    <div style={{ width: w, height: h, boxSizing: "border-box", border: `6px solid ${C.card}`, borderRadius: 20, overflow: "hidden", position: "relative", background: `linear-gradient(180deg,${v.sky[0]},${v.sky[1]})`, boxShadow: "0 30px 60px -22px rgba(90,50,30,.55)" }}>
      <div style={{ ...abs({ left: w * 0.5 - h * 0.17, top: h * 0.42, width: h * 0.34, height: h * 0.34 }), borderRadius: "50%", background: C.cream, opacity: 0.85 }} />
      {v.kind === "grid" && (
        <svg width={w} height={h * 0.32} viewBox="0 0 100 32" preserveAspectRatio="none" style={abs({ left: 0, bottom: 0 })}>
          <rect width="100" height="32" fill={C.darkD} />
          {[0, 8, 16, 24].map((y) => <line key={y} x1="0" x2="100" y1={y + 2} y2={y + 2} stroke={C.peach} strokeWidth="0.8" />)}
          {[-40, -15, 10, 35, 60, 85, 110, 135].map((x) => <line key={x} x1="50" y1="0" x2={x} y2="32" stroke={C.peach} strokeWidth="0.6" />)}
        </svg>
      )}
      {v.kind !== "grid" && <div style={{ ...abs({ left: 0, right: 0, bottom: 0, height: h * 0.26 }), background: C.darkD }} />}
      {v.kind === "city" && (
        <svg width={w} height={h * 0.5} viewBox="0 0 100 50" preserveAspectRatio="none" style={abs({ left: 0, bottom: h * 0.2 })}>
          <path d="M0 50 V30 H8 V18 H16 V34 H24 V10 H32 V28 H40 V22 H50 V36 H62 V14 H70 V26 H80 V20 H90 V32 H100 V50 Z" fill={C.darkD} />
        </svg>
      )}
      {v.kind === "palm" && (
        <svg width={w * 0.6} height={h * 0.6} viewBox="0 0 60 60" style={abs({ left: -w * 0.08, bottom: h * 0.18 })}>
          <path d="M30 60 Q28 36 32 16 M32 16 q-14 -4 -22 4 M32 16 q14 -6 22 2 M32 16 q-8 -12 -18 -10 M32 16 q8 -13 18 -8" stroke={C.darkD} strokeWidth="3.4" fill="none" strokeLinecap="round" />
        </svg>
      )}
      <div style={{ ...abs({ left: w * 0.5 - w * 0.17, bottom: h * 0.1 }) }}>
        <ArtBottle w={w * 0.34} h={w * 0.41} />
      </div>
      <div style={{ ...abs({ left: 16, top: 12, right: 12 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: Math.round(w * 0.1), lineHeight: 1, letterSpacing: "-0.02em", color: C.card, textShadow: `0 3px 0 ${C.peachD}` }}>{v.label}</div>
    </div>
  );
};

const fmtViews = (n: number) => (n < 1e6 ? `${Math.round(n / 1000)}K` : `${(n / 1e6).toFixed(1)}M`);

export const GtaAd: React.FC<{ t: number }> = ({ t }) => {
  if (t < A.four4 - 0.4 || t > A.commands + 0.05) return null;

  const enter = eOut(ramp(t, A.four4 - 0.36, A.four4 - 0.02)); // fly-up incoming
  const exit = eIn(ramp(t, A.commands - 0.36, A.commands - 0.02)); // whip-pan out
  const breathe = Math.sin(t * 0.9) * 0.35;

  // product card: big in the middle → its slot on "into"
  const bump = Math.sin(ramp(t, ws(149) - 0.05, ws(149) + 0.25) * Math.PI) * 0.07;
  const move = eInOut(ramp(t, ws(151) - 0.1, ws(151) + 0.32));
  const pc = { x: lerp(540, PRODUCT.x + PRODUCT.w / 2, move), y: lerp(1090, PRODUCT.y + PRODUCT.h / 2, move) };
  const pScale = lerp(1.32, 1, move) * (1 + bump);
  const pRot = lerp(-1.5, -4, move) + breathe;

  const arrow = eOut(ramp(t, ws(151) + 0.08, ws(151) + 0.4));
  const slam = ramp(t, ws(153) - 0.02, ws(153) + 0.2);

  const views = eOut(ramp(t, ws(165) - 0.05, ws(167) - 0.05));
  const counter = pop(t, ws(165) - 0.08);
  const viral = ramp(t, ws(167) - 0.05, ws(167) + 0.17);

  const ARROW_LEN = 330;

  return (
    <div style={{ ...fill, transform: `translate(${-1400 * exit}px, ${1500 * (1 - enter)}px)` }}>
      {/* product.jpg */}
      <div
        style={{
          ...abs({ left: pc.x - PRODUCT.w / 2, top: pc.y - PRODUCT.h / 2 }),
          transform: `scale(${pScale}) rotate(${pRot}deg)`,
        }}
      >
        <Card w={PRODUCT.w} style={{ height: PRODUCT.h, boxSizing: "border-box", padding: 24 }}>
          <div style={{ height: 400, borderRadius: 18, background: C.soft, display: "grid", placeItems: "center" }}>
            <ArtBottle w={220} h={270} />
          </div>
          <div style={{ fontFamily: MONO, fontSize: 24, color: C.sub, marginTop: 16 }}>product.jpg</div>
        </Card>
      </div>

      {/* connector */}
      <svg width={1080} height={1920} style={abs({ left: 0, top: 0 })}>
        <path d="M452 770 C560 730 650 770 668 872" stroke={C.peachLn} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray={ARROW_LEN} strokeDashoffset={ARROW_LEN * (1 - arrow)} />
        <path d="M646 852 L668 878 L686 850" stroke={C.peachLn} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={arrow > 0.92 ? 1 : 0} />
      </svg>

      {/* the GTA-inspired poster */}
      <div
        style={{
          ...abs({ left: POSTER.x, top: POSTER.y, width: POSTER.w, height: POSTER.h }),
          boxSizing: "border-box",
          borderRadius: 30,
          overflow: "hidden",
          border: `8px solid ${C.card}`,
          boxShadow: "0 40px 80px -24px rgba(90,50,30,.55)",
          transform: `scale(${lerp(1.9, 1, eOut(slam))}) rotate(${2.5 + breathe}deg)`,
          opacity: clamp(slam * 3),
        }}
      >
        <div style={fill}>
          <ArtSunset w={POSTER.w - 16} h={POSTER.h - 16} id="gta" />
        </div>
        <div style={abs({ left: 180, top: 190 })}>
          <ArtBottle w={330} h={400} />
        </div>
        <div style={{ ...abs({ left: 28, top: 26 }), fontFamily: DISPLAY, fontWeight: 800, fontSize: 58, lineHeight: 1.05, letterSpacing: "-0.02em", color: C.card, textShadow: `0 4px 0 ${C.peachD}` }}>
          GTA
          <br />
          INSPIRED
        </div>
        <div style={{ ...abs({ left: 24, bottom: 24 }), display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: C.card, borderRadius: 40, padding: "8px 20px", fontFamily: MONO, fontSize: 24, color: C.ink }}>
            <Hf size={28} /> /miami-hf
          </span>
          <Tag text="example output" size={22} />
        </div>
      </div>

      {/* "all over the place": the collage */}
      {VARIANTS.map((v, i) => {
        const p = eOut(ramp(t, ws(v.word) - 0.05, ws(v.word) + 0.25));
        return (
          <div
            key={i}
            style={{
              ...abs({ left: v.x, top: v.y }),
              transform: `translate(${v.from[0] * (1 - p)}px, ${v.from[1] * (1 - p)}px) rotate(${v.rot + (1 - p) * v.rot * 2 + breathe}deg) scale(${lerp(0.8, 1, p)})`,
              opacity: clamp(p * 3),
            }}
          >
            <MiniPoster v={v} />
          </div>
        );
      })}

      {/* sure shot viral */}
      <div
        style={{
          ...abs({ left: 680, top: 962 }),
          transform: `scale(${counter}) rotate(-2deg)`,
          transformOrigin: "0 50%",
          opacity: clamp(counter * 3),
        }}
      >
        <Card w={340} style={{ boxSizing: "border-box", padding: "18px 24px 20px", borderRadius: 26 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: DISPLAY, fontWeight: 800, fontSize: 46, letterSpacing: "-0.03em", color: C.ink, whiteSpace: "nowrap" }}>
            <svg width={40} height={40} viewBox="0 0 24 24">
              <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill={C.peach} stroke={C.peachLn} strokeWidth={1.4} />
            </svg>
            {fmtViews(1.2e6 * views)}
            <span style={{ fontFamily: MONO, fontWeight: 400, fontSize: 26, color: C.sub, letterSpacing: 0 }}>views</span>
          </div>
          <div style={{ marginTop: 10 }}>
            <Tag text="example data" size={20} />
          </div>
        </Card>
      </div>
      <div
        style={{
          ...abs({ left: 760, top: 1150 }),
          transform: `scale(${lerp(2, 1, eOut(viral))}) rotate(-12deg)`,
          opacity: clamp(viral * 3),
          padding: "10px 30px",
          borderRadius: 16,
          background: C.peach,
          border: `5px solid ${C.peachD}`,
          fontFamily: DISPLAY,
          fontWeight: 800,
          fontSize: 64,
          letterSpacing: "0.02em",
          color: C.ink,
          boxShadow: "0 20px 40px -16px rgba(151,83,60,.6)",
        }}
      >
        VIRAL
      </div>
    </div>
  );
};

export const gtaAdCues = (): Cue[] => [
  { t: A.four4 - 0.4, sfx: "whoosh_soft", vol: 0.36 }, // film flies up, the product card rises
  { t: ws(149) - 0.05, sfx: "pop", vol: 0.26 }, // product photo bump
  { t: ws(151) + 0.06, sfx: "swipe", vol: 0.32 }, // arrow draws
  { t: ws(153) - 0.02, sfx: "impact", vol: 0.36 }, // GTA poster slams
  ...VARIANTS.map((v) => ({ t: ws(v.word) - 0.05, sfx: "pop_small", vol: 0.26 })), // collage cards
  ...Array.from({ length: 5 }, (_, i) => ({ t: ws(165) - 0.05 + ((ws(167) - ws(165)) * i) / 5, sfx: "type_tick", vol: 0.16, len: 0.2 })), // views count
  { t: ws(167) - 0.05, sfx: "pop", vol: 0.34 }, // VIRAL sticker
];
