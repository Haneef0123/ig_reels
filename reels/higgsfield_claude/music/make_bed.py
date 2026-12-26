#!/usr/bin/env python3
"""Cut the Kraft Twerk bed for higgsfield_claude (copied from reels/higgsfield_claude/music/make_bed.py).

Kraft Twerk (Arulo, 117.5 BPM) is a steady groove with no usable break, so the bed is a continuous bar-aligned slice with
a scripted music break: the bed drops to silence under the line before the CTA and slams back exactly on the spoken
keyword (the riser + impact cues land on the same frame). Same bed family as claude_ultra / off_grid.

  python3 reels/higgsfield_claude/music/make_bed.py <slam_s> <duration_s>

Writes remotion/public/higgsfield_claude/music/bed.wav (48 kHz stereo).
"""
import subprocess
import sys
import numpy as np

SRC = "/Users/haneefshaikh/Documents/Video_production/work/mixkit/dl/Kraft_Twerk.mp3"
OUT = "remotion/public/higgsfield_claude/music/bed.wav"
SR = 48000
BPM = 117.5
BEAT = 60.0 / BPM
BAR = BEAT * 4

slam = float(sys.argv[1])
dur = float(sys.argv[2])

raw = subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                     capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()

# start on a bar line well inside the groove
start = round(BAR * 2)  # 4.09 s
seg = x[int(start * SR):int((start + dur) * SR)].copy()
need = int(dur * SR) - len(seg)
if need > 0:  # loop the tail if the song slice is short
    seg = np.concatenate([seg, x[int(start * SR):int(start * SR) + need]])

t = np.arange(len(seg)) / SR

# music break under the line before the CTA, beat return dead on the keyword
gap_a, gap_b = slam - 1.10, slam
def env(t0, t1, ramp_len=0.03):
    return np.clip((t - t0) / ramp_len, 0, 1) * np.clip((t1 - t) / ramp_len, 0, 1)

gate = np.ones_like(t)
gate *= 1 - env(gap_a, gap_b, 0.04)
seg *= gate[:, None]

# head/tail fades
fade_in = np.clip(t / 0.5, 0, 1)
fade_out = np.clip((dur - t) / 1.4, 0, 1)
seg *= (fade_in * fade_out)[:, None]

peak = np.abs(seg).max()
seg *= 0.5 / max(peak, 1e-6)  # -6 dBFS bed; ReelAudio ducks it to 0.38x under speech

import os
os.makedirs(os.path.dirname(OUT), exist_ok=True)
pcm = (seg * 32767).astype(np.int16)
import wave
w = wave.open(OUT, "wb")
w.setnchannels(2)
w.setsampwidth(2)
w.setframerate(SR)
w.writeframes(pcm.tobytes())
w.close()
print(f"{OUT}  {dur:.2f}s  break {gap_a:.2f}-{gap_b:.2f}  slam {slam:.2f}")
