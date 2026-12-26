#!/usr/bin/env python3
"""Cut two beds for nvidia_ceo from music the owner already uses, with the beat return ON the keyword slam.

  cat  = Mixkit "Cat Walk" (the free_llm_api / erase_data house bed)
  ttb  = "Tick Tick Boom" instrumental stem (the owner's favourite, content_skills)

The slice start is chosen so a detected beat (a bar line: every 4th beat) lands exactly on `slam`; the bed is gated to
silence for the 1.1 s before it (the break under "Comment"). Usage (shared venv): python make_beds.py <slam_s> <dur_s>
"""
import sys, os, subprocess, wave
import numpy as np, librosa

slam, dur = float(sys.argv[1]), float(sys.argv[2])
SR = 48000
V = os.path.expanduser("~/Documents/Video_production")
SRCS = {
    "cat": f"{V}/work/mixkit/dl/Cat_Walk.mp3",
    "ttb": f"{V}/reels/mcdonalds_india/music_src/stems/htdemucs/tick_tick_boom/no_vocals.wav",
}
for name, src in SRCS.items():
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    y = x.mean(axis=1)[::2]  # 24 kHz mono for beat tracking
    tempo, beats = librosa.beat.beat_track(y=y, sr=SR // 2, units="time", tightness=120)
    tempo = float(np.atleast_1d(tempo)[0])
    total = len(x) / SR
    bars = beats[::4]
    ok = [b for b in bars if b - slam >= 0 and b - slam + dur <= total - 0.5]
    if not ok:
        sys.exit(f"{name}: song too short for slam {slam}+{dur} (len {total:.1f}s)")
    B = min(ok, key=lambda b: abs(b - (slam + 10)))  # a bar line ~10 s after the slam offset, inside the groove
    start = B - slam
    seg = x[int(round(start * SR)):int(round((start + dur) * SR))].copy()
    t = np.arange(len(seg)) / SR
    env = lambda a, b, r=0.04: np.clip((t - a) / r, 0, 1) * np.clip((b - t) / r, 0, 1)
    seg *= (1 - env(slam - 1.10, slam))[:, None]
    seg *= (np.clip(t / 0.5, 0, 1) * np.clip((dur - t) / 1.4, 0, 1))[:, None]
    seg *= 0.5 / max(np.abs(seg).max(), 1e-6)  # -6 dBFS; ReelAudio ducks it under speech
    out = f"remotion/public/nvidia_ceo/music/bed_{name}.wav"
    w = wave.open(out, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((seg * 32767).astype(np.int16).tobytes()); w.close()
    # verify on the bed alone: silent just before the slam, loud right after, onset within a frame
    m = seg.mean(axis=1); fr = lambda a: float(np.sqrt(np.mean(m[int(a * SR):int((a + 0.02) * SR)] ** 2)) + 1e-9)
    db = lambda v: round(20 * np.log10(v), 1)
    on = None
    for k in range(int((slam - 0.2) * 1000), int((slam + 0.3) * 1000), 5):
        if fr(k / 1000) > 10 ** (-40 / 20) and fr(k / 1000) > 20 * fr((k - 40) / 1000):
            on = k / 1000; break
    print(f"{name}: {os.path.basename(src)} tempo {tempo:.1f} BPM, song {total:.0f}s, slice from {start:.2f}s (bar line {B:.2f}s -> slam {slam}); "
          f"bed dB at slam-0.1 {db(fr(slam-0.1))}, slam+0.05 {db(fr(slam+0.05))}, onset at {on}")
