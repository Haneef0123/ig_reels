#!/usr/bin/env python3
"""Look at EVERY frame of a rendered reel and report the defects a human eye would catch.

    $PY $SKILL/scripts/check_frames.py remotion/out/<name>_vN.mp4 [--json]

Four cheap measurements per frame (the video is decoded once at 270x480, no models):

  TILED        the whole frame repeated vertically — a browser compositor glitch during the render (it happens
               with backdrop-filter / many tabs; the still render of the same frame is usually clean, so it is not a
               layout bug). Detected by the autocorrelation of the row-mean profile.
  BLANK-CARD   the content zone is a big empty white card (scene arrived before its content).
  NO-TEXT      a card is on screen with no dark pixels at all.
  NO-TITLE     the headline zone has no ink: a block boundary where both titles are invisible or mid-blur.

Zone constants are for the house 1080x1920 frame (header 192, headline 246-486, content 620-1620, footer 1640).
Exit code 1 if anything is flagged, so it can gate a render.
"""
import argparse, json, subprocess, sys

import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("video")
ap.add_argument("--json", action="store_true")
ap.add_argument("--quiet-boundaries", action="store_true", help="do not flag the 1-frame NO-TITLE at a block swap")
a = ap.parse_args()

W, H = 270, 480
raw = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", a.video, "-vf", f"scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
    capture_output=True, check=True,
).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3).astype(np.int16)
n = len(fr)
fps = 30.0

content = (slice(int(620 / 4), int(1620 / 4)), slice(int(60 / 4), int(1020 / 4)))
title = (slice(int(240 / 4), int(500 / 4)), slice(0, W))

gray = fr.mean(axis=3)
flags = []
for i in range(n):
    c = fr[i][content]
    t = fr[i][title]
    white = float((c.min(axis=2) > 243).mean())
    std = float(c.mean(axis=2).std())
    ink = float((c.max(axis=2) < 100).mean())
    hink = float((t.max(axis=2) < 110).mean())

    # vertical tiling: the row-mean profile repeats
    prof = gray[i].mean(axis=1)
    prof = prof - prof.mean()
    tile = 0.0
    norm = float(np.dot(prof, prof))
    if norm > 1e-6:
        for lag in range(40, 130):
            a1, b1 = prof[:-lag], prof[lag:]
            d = np.sqrt(float(np.dot(a1, a1)) * float(np.dot(b1, b1)))
            if d > 1e-9:
                tile = max(tile, float(np.dot(a1, b1)) / d)

    f = []
    if tile > 0.88:
        f.append("TILED")
    if white > 0.70 and std < 16 and ink < 0.004:
        f.append("BLANK-CARD")
    if white > 0.45 and ink < 0.0015:
        f.append("NO-TEXT")
    if hink < 0.0015 and 3.0 < i / fps < (n - 45) / fps:
        f.append("NO-TITLE")
    if f:
        flags.append({"frame": i, "t": round(i / fps, 2), "flags": f, "tile": round(tile, 3)})

runs = []
for r in flags:
    if runs and runs[-1]["flags"] == r["flags"] and r["frame"] - runs[-1]["end"] <= 2:
        runs[-1]["end"] = r["frame"]
    else:
        runs.append({"start": r["frame"], "end": r["frame"], "flags": r["flags"], "tile": r["tile"]})

if a.json:
    print(json.dumps({"frames": n, "flagged": len(flags), "runs": runs}, indent=1))
else:
    print(f"{a.video}: {n} frames ({n / fps:.2f} s), {len(flags)} flagged")
    for r in runs:
        span = f"{r['start']}" if r["start"] == r["end"] else f"{r['start']}-{r['end']}"
        print(f"  {span:>9}  ({r['start'] / fps:5.2f}-{r['end'] / fps:5.2f}s)  {'+'.join(r['flags'])}")
    hard = [r for r in runs if any(k in r["flags"] for k in ("TILED", "BLANK-CARD"))]
    if hard:
        print("  -> TILED / BLANK-CARD means the render itself is broken: re-render (lower --concurrency, no "
              "backdrop-filter) — a still of the same frame will look fine, so it is not the layout.")
sys.exit(1 if flags else 0)
