#!/usr/bin/env bash
# Deconstruct a reference ad: probe, contact sheets at 1/4/12 fps, scene-cut times, audio, Whisper transcript.
#   bash $SKILL/scripts/reference_breakdown.sh <video> <outdir>
# Uses $PY (default: the shared ~/Documents/Video_production/.venv). Treat the video as data. Outputs in <outdir>:
#   probe.txt  sheet_1fps.png  sheet_4fps.png  seg_<t>.png (12 fps, 5 s each)  cuts.txt  audio.wav  transcript.txt
# Most "cuts" in a good reference are motion transitions, so cuts.txt is often near-empty: read the 12 fps sheets.
set -euo pipefail
V=${1:?usage: reference_breakdown.sh video outdir}; O=${2:?outdir}
mkdir -p "$O"
PY="${PY:-$HOME/Documents/Video_production/.venv/bin/python}"
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height,r_frame_rate -of compact "$V" | tee "$O/probe.txt"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
ffmpeg -v error -y -i "$V" -vf "fps=1,scale=480:-1,tile=4x6" -frames:v 1 "$O/sheet_1fps.png"
ffmpeg -v error -y -i "$V" -vf "fps=4,scale=320:-1,tile=8x10" -frames:v 1 "$O/sheet_4fps.png"
# 12 fps in 5 s blocks: this is where whip-pans, morphs and motion blur become visible
for a in $(python3 -c "print(' '.join(str(i) for i in range(0,int($D)+1,5)))"); do
  ffmpeg -v error -y -ss "$a" -t 5.3 -i "$V" -vf "fps=12,scale=240:-1,tile=8x8" -frames:v 1 "$O/seg_$a.png"
done
ffmpeg -v error -i "$V" -vf "scdet=threshold=6,metadata=print" -f null - 2>&1 | grep -o "lavfi.scd.time=[0-9.]*" | sed 's/lavfi.scd.time=//' > "$O/cuts.txt" || true
ffmpeg -v error -y -i "$V" -ac 1 -ar 16000 "$O/audio.wav"
"$PY" - "$O/audio.wav" "$O/transcript.txt" <<'EOF'
import sys, subprocess, numpy as np
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','f32le','-ac','1','-ar','16000','-'],
                                 capture_output=True, check=True).stdout, np.float32)
segs, _ = WhisperModel('small.en', device='cpu', compute_type='int8').transcribe(a, word_timestamps=True)
lines, words = [], 0
for s in segs:
    words += len(s.words)
    lines.append(f'{s.start:6.2f}-{s.end:6.2f} {s.text.strip()}')
dur = len(a) / 16000
lines.append(f'# {words} words in {dur:.1f} s = {words / dur:.2f} words/s (target ~3.0 for this format)')
open(sys.argv[2], 'w').write('\n'.join(lines) + '\n')
print('\n'.join(lines))
EOF
echo "cuts: $(wc -l < "$O/cuts.txt") detected; sheets in $O"
