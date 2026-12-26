import React from "react";
import { Img, staticFile } from "remotion";
import type { StyleId } from "./rocket";

/**
 * A pre-rendered still of one style (600×760, made by `reels/styles_ten/make_thumbs.sh`).
 * Grids of ten live SVG components made Chrome mis-tile the frame — as images they cost nothing.
 */
export const Thumb: React.FC<{ id: StyleId; style?: React.CSSProperties }> = ({ id, style }) => (
  <Img src={staticFile(`styles_ten/thumbs/${id}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", ...style }} />
);
