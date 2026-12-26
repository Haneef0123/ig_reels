#!/usr/bin/env bash
# Render the three STYLES reels, export each for Instagram, and drop a contact sheet next to each.
set -euo pipefail
cd /Users/haneefshaikh/Documents/haneef_build_ig_video_production/remotion
PY="$HOME/Documents/Video_production/.venv/bin/python"
SKILL=/Users/haneefshaikh/Documents/haneef_build_ig_video_production/.claude/skills/haneefbuilds-reel
mkdir -p out
for v in 1 2 3; do
  echo "== render V$v"
  npx remotion render "StylesV$v" "out/styles_v$v.mp4" --codec=h264 --crf=16 --concurrency=8 --port=3417 > "/tmp/render_v$v.log" 2>&1 || { echo "RENDER FAILED V$v"; tail -20 "/tmp/render_v$v.log"; exit 1; }
  echo "== export V$v"
  "$PY" "$SKILL/scripts/export_ig.py" "out/styles_v$v.mp4" "../reels/styles_ten/reel_styles_ten_v$v.mp4"
  bash "$SKILL/scripts/contact_sheet.sh" "../reels/styles_ten/reel_styles_ten_v$v.mp4" "../reels/styles_ten/contact_sheet_v$v.png" 2 10
done
echo "ALL DONE"
