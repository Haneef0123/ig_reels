"""Listen to every seed of a take and pick the one that is actually all there.

Runs faster-whisper (small.en, word timestamps, NO prompt - a prompt hides the defects this exists to find) on each
take, aligns what it heard against the text that was spoken, and ranks by:
  1. coverage       share of script words heard cleanly
  2. low-confidence fewest uncertain words
  3. length         closest to the expected 2.9 words/s (too short = words dropped, too long = stumbles)

Both sides are canonicalised before comparing, so the engine writing "thirty" and Whisper hearing "30" is a match,
and a spoken "A P I" matching a heard "API" is a match too - what is left is a word that really went missing.

  $PY voicegen/lib/pick_take.py --dir <job>/takes --text <job>/tts.txt --seeds 7,21,42 \
      --out <job>/check.txt --pick <job>/pick.json

Writes the human-readable check.txt and pick.json; prints the report, with the chosen seed on the last line.
"""
import argparse
import json
import os
import re
import subprocess
import sys
from difflib import SequenceMatcher

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from normalize import normalize  # noqa: E402  (same folder)

import numpy as np  # noqa: E402  (from the shared venv)
from faster_whisper import WhisperModel  # noqa: E402

ap = argparse.ArgumentParser()
ap.add_argument("--dir", required=True, help="folder holding take_s<seed>.wav")
ap.add_argument("--text", required=True, help="the exact text sent to the TTS (tts.txt)")
ap.add_argument("--seeds", default="7,21,42")
ap.add_argument("--out", required=True, help="check.txt report")
ap.add_argument("--pick", required=True, help="pick.json result")
ap.add_argument("--model", default="small.en")
ap.add_argument("--wps", type=float, default=2.9, help="expected words per second (house pace)")
a = ap.parse_args()

norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())


def script_tokens(text):
    """Spoken text -> comparable tokens. A run of single letters is one acronym ("A P I" -> "api")."""
    out, run, display = [], [], []

    def flush():
        if len(run) >= 2:
            out.append(("".join(run), "".join(display)))
        else:
            out.extend((r, d) for r, d in zip(run, display))
        run.clear()
        display.clear()

    for tok in text.split():
        n = norm(tok)
        if len(n) == 1 and n.isalpha():
            run.append(n)
            display.append(tok.strip(".,!?;:\"'"))
        else:
            flush()
            if n:
                out.append((n, tok.strip(".,!?;:\"'")))
    flush()
    return out


def heard_tokens(words):
    """Heard words -> comparable tokens, rewritten the way the script was ("30" -> "thirty", "API" -> "api")."""
    text = " ".join(w for w, _, _, _ in words)
    for _ in range(3):  # 12 ,000 -> 12,000 (Whisper splits thousands on a comma)
        text = re.sub(r"(\d)\s*,\s*(\d{3})\b", r"\1,\2", text)
    text, _ = normalize(text, {})  # digits to words, caps down; no brand map (we want the literal sound)
    return [(norm(t), t) for t in text.split() if norm(t)]


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", path], capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def transcribe(model, path):
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    audio = np.frombuffer(pcm, np.float32)
    segs, _ = model.transcribe(audio, word_timestamps=True)
    return [(w.word.strip(), w.start, w.end, w.probability) for s in segs for w in s.words]


script = script_tokens(open(a.text, encoding="utf-8").read())
A = [k for k, _ in script]
expected = len(A) / a.wps

model = WhisperModel(a.model, device="cpu", compute_type="int8")
rows, report = [], []
for seed in [s.strip() for s in a.seeds.split(",") if s.strip()]:
    path = f"{a.dir}/take_s{seed}.wav"
    heard = transcribe(model, path)
    B = [k for k, _ in heard_tokens(heard)]
    matched = 0
    missing, extra = [], []
    for op, a0, a1, b0, b1 in SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if op == "equal" or (op == "replace" and a1 - a0 == b1 - b0):
            matched += a1 - a0
        if op in ("delete", "replace"):
            missing += [d for _, d in script[a0:a1]]
        if op in ("insert", "replace"):
            extra += [d for _, d in heard_tokens(heard)[b0:b1]]
    dur = duration(path)
    coverage = matched / max(len(A), 1)
    low = [(w, p) for w, _, _, p in heard if p < 0.55]
    rows.append(dict(seed=seed, coverage=round(coverage, 3), words=len(B), duration=round(dur, 2),
                     low=len(low), missing=missing, extra=extra, heard=heard))
    report.append(f"seed {seed:>2}  {coverage * 100:5.1f}% heard   {len(B):>3}/{len(A)} words   "
                  f"{dur:5.1f} s (expected {expected:.1f})   {len(low)} low-confidence")
    report.append("        heard: " + " ".join(w for w, _, _, _ in heard))
    if missing:
        report.append("        MISSING: " + " ".join(dict.fromkeys(missing)))
    if extra:
        report.append("        EXTRA:   " + " ".join(dict.fromkeys(extra)))
    if low:
        report.append("        unsure:  " + " ".join(f"{w}({p:.2f})" for w, p in low))
    report.append("")

ranked = sorted(rows, key=lambda r: (-r["coverage"], r["low"], abs(r["duration"] - expected)))
pick = ranked[0]
header = [f"text: {a.text}   ({len(A)} words, expected {expected:.1f} s at {a.wps} words/s)",
          f"PICK seed {pick['seed']} - {pick['coverage'] * 100:.0f}% heard, {pick['duration']} s", ""]
open(a.out, "w", encoding="utf-8").write("\n".join(header + report) + "\n")
json.dump(dict(pick=pick["seed"], expected_s=round(expected, 2), rows=rows), open(a.pick, "w"), indent=1)

print("\n".join(header + report))
print(f"PICK {pick['seed']}")
