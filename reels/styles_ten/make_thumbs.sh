#!/usr/bin/env bash
# Pre-render the ten art thumbnails to PNG. The grids use them as images: ten live SVG components with blur/turbulence
# filters on screen at once made Chrome mis-tile the frame (a repeated strip in 5–9 frames per reel).
set -euo pipefail
cd /Users/haneefshaikh/Documents/haneef_build_ig_video_production/remotion
mkdir -p public/styles_ten/thumbs
for id in blueprint paper neon isometric watercolor ascii stained glass notebook sticker; do
  npx remotion still StylesThumb "public/styles_ten/thumbs/$id.png" --props="{\"id\":\"$id\",\"p\":1,\"t\":0}" --port=3417 >/dev/null 2>&1
  echo "thumb: $id"
done
ls -l public/styles_ten/thumbs | tail -3
