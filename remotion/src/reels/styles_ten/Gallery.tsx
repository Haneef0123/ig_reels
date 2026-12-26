import React from "react";
import { AbsoluteFill } from "remotion";
import { C, MONO } from "../../theme/lib";
import { STYLES, type StyleId, type StyleArtProps } from "./art/rocket";
import { Blueprint } from "./art/Blueprint";
import { Paper } from "./art/Paper";
import { Neon } from "./art/Neon";
import { Isometric } from "./art/Isometric";
import { Watercolor } from "./art/Watercolor";
import { Ascii } from "./art/Ascii";
import { Stained } from "./art/Stained";
import { Glass } from "./art/Glass";
import { Notebook } from "./art/Notebook";
import { Sticker } from "./art/Sticker";

export const ART_COMPONENTS: Record<StyleId, React.FC<StyleArtProps>> = {
  blueprint: Blueprint,
  paper: Paper,
  neon: Neon,
  isometric: Isometric,
  watercolor: Watercolor,
  ascii: Ascii,
  stained: Stained,
  glass: Glass,
  notebook: Notebook,
  sticker: Sticker,
};

/** QA board: every style at `p` (settled) so the ten can be judged side by side. Not part of any reel. */
export const ArtGallery: React.FC<{ p?: number; t?: number }> = ({ p = 1, t = 0 }) => (
  <AbsoluteFill style={{ background: C.paper, padding: 30, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
    {STYLES.map((s) => {
      const A = ART_COMPONENTS[s.id];
      return (
        <div key={s.id} style={{ position: "relative", height: 340, borderRadius: 18, overflow: "hidden", boxShadow: "0 10px 26px -14px rgba(0,0,0,.45)" }}>
          <A p={p} t={t} />
          <span style={{ position: "absolute", left: 12, top: 10, fontFamily: MONO, fontSize: 15, letterSpacing: "0.14em", color: "#fff", background: "rgba(0,0,0,.55)", padding: "3px 9px", borderRadius: 6 }}>
            {s.short}
          </span>
        </div>
      );
    })}
  </AbsoluteFill>
);

/** One style, full frame — for QA stills (`--props='{"id":"neon","p":1,"t":0}'`). */
export const ArtOne: React.FC<{ id: StyleId; p?: number; t?: number }> = ({ id, p = 1, t = 0 }) => {
  const A = ART_COMPONENTS[id];
  return (
    <AbsoluteFill>
      <A p={p} t={t} />
    </AbsoluteFill>
  );
};
