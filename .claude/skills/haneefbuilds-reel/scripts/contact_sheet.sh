#!/usr/bin/env bash
# Tile a video into one PNG for visual QA.
#   bash contact_sheet.sh <video> <out.png> [fps=2] [cols=11]
# 2 fps / 11 columns covers a 24 s reel in 5 rows. Use 6 fps to inspect transitions; for one suspect moment pull a
# full-resolution frame instead: ffmpeg -ss 8.83 -i <video> -frames:v 1 frame.png
set -euo pipefail
V=${1:?usage: contact_sheet.sh video out.png [fps] [cols]}; O=${2:?out.png}; F=${3:-2}; C=${4:-11}
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
ROWS=$(python3 -c "import math;print(max(1,math.ceil($D*$F/$C)))")
ffmpeg -v error -y -i "$V" -vf "fps=$F,scale=180:-1,tile=${C}x${ROWS}" -frames:v 1 "$O"
echo "$O  (${D}s at ${F} fps, ${C}x${ROWS})"
