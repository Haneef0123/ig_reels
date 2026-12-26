"""Two frame-level checks on a rendered reel, run at full 30 fps.

1. outlier: |frame_i − mean(frame_{i−1}, frame_{i+1})| — a corrupted frame is a spike against both neighbours.
2. repeat:  the frame contains a strip of itself repeated (the Chrome mis-tiling we hit with too many filter layers).

Usage: python3 check_frames.py reel.mp4
"""
import subprocess, sys
import numpy as np

def frames(path, w=108, h=192):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vf", f"scale={w}:{h}",
                          "-f", "rawvideo", "-pix_fmt", "gray", "-"], capture_output=True).stdout
    n = len(raw) // (w * h)
    return np.frombuffer(raw[: n * w * h], np.uint8).reshape(n, h, w).astype(np.float32)

for path in sys.argv[1:]:
    a = frames(path)
    n = len(a)
    out = np.abs(a[1:-1] - (a[:-2] + a[2:]) / 2).mean(axis=(1, 2))
    med = np.array([np.median(out[max(0, i - 12): i + 13]) for i in range(len(out))])
    spikes = [i + 1 for i in range(len(out)) if out[i] > max(5.0, 8 * med[i] + 1)]
    rep = [i for i in range(n) if min(np.abs(a[i, 0:192 - sh] - a[i, sh:192]).mean() for sh in range(12, 64)) < 1.5]
    print(f"{path.split('/')[-1]}: {n} frames | outlier frames {spikes or 'none'} | repeated-strip frames {rep or 'none'}")
