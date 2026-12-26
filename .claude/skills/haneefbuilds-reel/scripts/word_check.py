"""No-prompt Whisper word check: transcribe a finished mix and diff it against the script.

    $PY $SKILL/scripts/word_check.py mix.mp4 --script reels/<name>/script.txt

Decodes with ffmpeg -> numpy because faster-whisper's own decoder breaks on newer PyAV. Never passes a prompt:
a prompt hides the defects this check exists to find. Prints each heard word with its probability, then the diff.
Expected, harmless: spoken forms of symbols ("70K+" -> "70k plus"), brand names heard as words.
"""
import argparse
import re
import subprocess

import numpy as np
from faster_whisper import WhisperModel

ap = argparse.ArgumentParser()
ap.add_argument("audio")
ap.add_argument("--script", required=True)
ap.add_argument("--model", default="small.en")
a = ap.parse_args()

pcm = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", a.audio, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
    capture_output=True,
    check=True,
).stdout
audio = np.frombuffer(pcm, np.float32)
model = WhisperModel(a.model, device="cpu", compute_type="int8")
segs, _ = model.transcribe(audio, word_timestamps=True)
heard = [(w.word.strip(), w.start, w.end, w.probability) for s in segs for w in s.words]

print("HEARD")
print(" ".join(f"{w}@{s:.2f}-{e:.2f}({p:.2f})" for w, s, e, p in heard))

norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
script = [w for line in open(a.script, encoding="utf-8") for w in line.split()]
A, B = [norm(w) for w in script], [norm(w) for w, _, _, _ in heard]

from difflib import SequenceMatcher

missing, extra = [], []
for op, a0, a1, b0, b1 in SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
    if op in ("delete", "replace"):
        missing += script[a0:a1]
    if op in ("insert", "replace"):
        extra += [w for w, _, _, _ in heard[b0:b1]]

print("\nMISSING (in script, not heard):", " ".join(missing) or "none")
print("EXTRA (heard, not in script):", " ".join(extra) or "none")
low = [f"{w}({p:.2f})" for w, _, _, p in heard if p < 0.55]
print("LOW CONFIDENCE:", " ".join(low) or "none")
print(f"words: script {len(script)} · heard {len(heard)}")
