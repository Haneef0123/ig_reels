#!/usr/bin/env bash
# Render the 9 board frames (3 per version) and tile them into reels/styles_ten/style_frames/board.png
set -euo pipefail
cd /Users/haneefshaikh/Documents/haneef_build_ig_video_production/remotion
B=/private/var/folders/4r/clhnbykj3vl0xmj0r4shf1y40000gp/T/opencode
shot() { npx remotion still "StylesV$1" "$B/$3.png" --frame="$2" --scale=0.5 --port=3417 >/dev/null 2>&1; echo "$3 from V$1 f$2"; }
shot 1 72  b1
shot 1 249 b2
shot 1 678 b3
shot 2 597 b4
shot 2 690 b5
shot 2 765 b6
shot 3 249 b7
shot 3 687 b8
shot 3 765 b9
cd "$B"
ffmpeg -v error -y -i b1.png -i b2.png -i b3.png -i b4.png -i b5.png -i b6.png -i b7.png -i b8.png -i b9.png \
  -filter_complex "[0][1][2][3][4][5][6][7][8]xstack=inputs=9:layout=0_0|w0_0|w0+w1_0|0_h0|w0_h0|w0+w1_h0|0_h0+h3|w0_h0+h3|w0+w1_h0+h3" \
  /Users/haneefshaikh/Documents/haneef_build_ig_video_production/reels/styles_ten/style_frames/board.png
echo board ok
