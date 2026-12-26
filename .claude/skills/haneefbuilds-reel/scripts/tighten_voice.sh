#!/usr/bin/env bash
# Tighten a voice take for ad pacing: trim leading silence, cap every pause at ~0.1 s, optional pitch-safe speed-up.
#   bash tighten_voice.sh <in.(wav|mp3)> <out.wav> [tempo]      tempo default 1.0 (we used 1.1 for the captain take)
# Do this BEFORE align_words.py (then no --tempo is needed), or align first and pass --tempo to align_words.py.
# Pauses only shrink where the gap is real silence below -42 dB; breaths stay, so expect ~0.4 s saved, not more.
set -euo pipefail
IN=${1:?usage: tighten_voice.sh in out [tempo]}; OUT=${2:?out path}; T=${3:-1.0}
ffmpeg -v error -y -i "$IN" -af "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.16:stop_threshold=-42dB:stop_silence=0.1,atempo=$T" -ar 48000 -ac 1 "$OUT"
echo "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN") s -> $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s  ($OUT)"
