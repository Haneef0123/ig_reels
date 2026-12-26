#!/usr/bin/env bash
# Pull the frames that matter out of a rendered reel and tile them: every style flip, the grid entry, the code
# entry, the CTA wipe and the slam. Usage: qa_frames.sh <video> <outdir> <prefix> <styleStartsCsv...>
set -euo pipefail
V=${1:?video}; O=${2:?outdir}; P=${3:?prefix}; shift 3
mkdir -p "$O"
i=0
for t in "$@"; do
  i=$((i+1))
  ffmpeg -v error -y -ss "$t" -i "$V" -frames:v 1 -vf scale=432:-1 "$O/${P}_$(printf %02d $i).png"
done
ffmpeg -v error -y -pattern_type glob -i "$O/${P}_*.png" -filter_complex "tile=6x4:padding=6:color=white" -frames:v 1 "$O/${P}_board.png"
echo "$O/${P}_board.png"
