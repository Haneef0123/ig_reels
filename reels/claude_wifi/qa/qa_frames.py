#!/usr/bin/env python3
"""Frame-by-frame QA for a rendered reel.

Reads EVERY frame, measures it (luma, detail, motion vs the previous frame), flags frames that are blank, frozen, black
or cut hard, and writes contact strips of consecutive frames for visual review.

  python3 qa_frames.py <video.mp4> <outdir> [--every N] [--cols C] [--thumb W]

Outputs: <outdir>/frames/*.png, <outdir>/metrics.csv, <outdir>/strip_XX.png, <outdir>/report.txt
"""
import argparse, csv, json, os, subprocess
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("video")
ap.add_argument("out")
ap.add_argument("--every", type=int, default=2, help="use every Nth frame in the strips")
ap.add_argument("--cols", type=int, default=15, help="frames per strip")
ap.add_argument("--thumb", type=int, default=135)
a = ap.parse_args()
os.makedirs(f"{a.out}/frames", exist_ok=True)

probe = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                                   "stream=width,height,nb_frames,r_frame_rate", "-of", "json", a.video],
                                  capture_output=True, check=True).stdout)["streams"][0]
src_w, src_h = probe["width"], probe["height"]
n = int(probe.get("nb_frames") or 0)
fps = eval(probe["r_frame_rate"].replace("/", "/")) if "/" in probe["r_frame_rate"] else float(probe["r_frame_rate"])
th = int(round(a.thumb * src_h / src_w)) // 2 * 2

# 1. every frame, small, in order (for strips)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.video, "-vf", f"scale={a.thumb}:{th}", f"{a.out}/frames/f_%05d.png"], check=True)
files = sorted(os.listdir(f"{a.out}/frames"))

# 2. one decode pass for the metrics
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.video, "-vf", f"scale={a.thumb}:{th},format=gray", "-f", "rawvideo", "-"],
                     capture_output=True, check=True).stdout
g = np.frombuffer(raw, np.uint8).reshape(-1, th, a.thumb).astype(np.float32)
rows = []
prev = None
for i in range(g.shape[0]):
    f = g[i]
    rows.append(dict(frame=i + 1, luma=round(float(f.mean()), 2), detail=round(float(f.std()), 2),
                     motion=round(float(np.abs(f - prev).mean()) if prev is not None else 0.0, 2)))
    prev = f

flags = []
for r in rows:
    if r["luma"] < 24:
        flags.append((r["frame"], "black/dark frame", r["luma"]))
    if r["detail"] < 6:
        flags.append((r["frame"], "flat frame (no detail)", r["detail"]))
    if r["frame"] > 1 and r["motion"] < 0.06:
        flags.append((r["frame"], "frozen (identical to previous)", r["motion"]))
    if r["motion"] > 42:
        flags.append((r["frame"], "hard cut / flash", r["motion"]))

with open(f"{a.out}/metrics.csv", "w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=["frame", "luma", "detail", "motion"])
    w.writeheader()
    w.writerows(rows)

# 3. strips: consecutive frames, `every` apart
picks = list(range(1, len(files) + 1, a.every))
chunks = [picks[i:i + a.cols] for i in range(0, len(picks), a.cols)]
for k, chunk in enumerate(chunks, 1):
    inputs = []
    for f in chunk:
        inputs += ["-i", f"{a.out}/frames/f_{f:05d}.png"]
    pads = "".join([f"[{i}:v]" for i in range(len(chunk))])
    subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", f"{pads}hstack=inputs={len(chunk)}", f"{a.out}/strip_{k:02d}.png"], check=True)

with open(f"{a.out}/report.txt", "w") as fh:
    fh.write(f"{a.video}\n{len(files)} frames, {len(files)/fps:.2f} s at {fps:g} fps, {src_w}x{src_h}\n\n")
    fh.write(f"{len(flags)} flagged frames\n")
    for f, why, v in flags:
        fh.write(f"  frame {f:5d}  t={f/fps:6.2f}s  {why}  ({v})\n")
print(f"{len(files)} frames, {len(chunks)} strips, {len(flags)} flags -> {a.out}/report.txt")
