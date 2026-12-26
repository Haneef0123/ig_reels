# The ten prompts (what "Comment STYLES" delivers)

Same base prompt, one style clause swapped. Tuned for Claude → a React/Remotion or plain SVG component.

**Base (paste first):**
> Write a single self-contained React component that renders a 4:5 SVG poster of a retro rocket (capsule body, three
> fins, round porthole, flame) centred in a 600×760 art box. Props: `p` (0→1 reveal progress) and `t` (seconds, for idle
> loops). Pure function of `p`/`t` — no timers, no randomness. Everything drawn in SVG; no images.

1. **Blueprint** — cyanotype sheet: hairlines that draw on with `p`, 30 px drafting grid, dimension lines (`H 320`, `R 80`),
   title block, one salmon highlight on the porthole.
2. **Paper cut-out** — cream background, three wavy hill bands, paper sun; rocket built from separate cut pieces with offset
   drop shadows and ±1.5° rotations; pieces slide in staggered, gentle parallax on `t`.
3. **Neon** — synthwave night: receding perspective grid, striped sun, rocket as neon tube line art with a blurred outer glow;
   light up bottom-to-top with `p`, slow pulse and grid scroll on `t`.
4. **Isometric** — flat lavender field, diamond base plate, rocket extruded 14 px down-right into 2.5D with a lit face, a hard
   elliptical shadow, floating iso blocks that drop in.
5. **Watercolour** — cold-press paper texture, three blooms with darker dry edges, broken ink outline, splatter and one drip;
   washes bloom with `p`, then the ink draws on.
6. **ASCII** — 34×44 monospace character grid; test each cell centre against the silhouette and pick from `" .:-=+*#%@"` by
   edge distance; glyphs resolve from a scrambler on `p`, flame shifts on `t`, blinking block cursor.
7. **Stained glass** — full-frame triangle tessellation (~20 px) with 3 px lead lines; rocket in warm panes against cool ones;
   panes light up in a wave from the centre, candle shimmer on `t`.
8. **Glass** — three-colour gradient field with bokeh, rocket as frosted glass with bright rim highlights, refracted offset
   bands, a diagonal specular sweep that travels on `t`.
9. **Notebook doodle** — ruled paper with red margin, ballpoint rocket through a `feTurbulence` + `feDisplacementMap` wobble,
   hatching, dashed trajectory arc, stars and "!!"; strokes draw on in order.
10. **Sticker** — flat cyan with halftone, die-cut white border (~20 px) around the union silhouette, offset shadow, coral body,
    star and planet stickers, a "LAUNCH" pill; slaps on with rotation + overshoot, glossy shimmer on `t`.

**Finishing prompt:** "Now put all ten behind one `styles[i]` switch, same rocket geometry, same `p`/`t` contract, and give me
the file names."
