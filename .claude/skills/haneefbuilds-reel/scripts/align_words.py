"""Word timings for a finished voice take -> words.json for the Remotion timeline (at('word') / phrase(i)).

Whisper (small.en, word timestamps, rare words as prompt) runs on the whole take; each script token is matched to the next
heard word by sequence alignment (difflib), so on-screen spelling always stays exactly as written in script.txt. Unmatched
tokens are filled between their neighbours and listed. `phrase` = the script line index (one sentence per line).

Usage (from the workspace root; PY = ~/Documents/Video_production/.venv/bin/python, the shared venv):
  $PY $SKILL/scripts/align_words.py \
      --audio reels/<name>/voice/voice_take.wav --script reels/<name>/script.txt --out reels/<name>/words.json \
      [--tempo 1.1]   # only if you will speed the audio up AFTER aligning; times are divided by it

Audio is decoded with ffmpeg -> numpy because faster-whisper's own decoder breaks with newer PyAV
("open() got an unexpected keyword argument 'metadata_errors'").
"""
import argparse, json, re, subprocess
import numpy as np
from faster_whisper import WhisperModel

ap = argparse.ArgumentParser()
ap.add_argument('--audio', required=True)
ap.add_argument('--script', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--tempo', type=float, default=1.0)
a = ap.parse_args()

pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.audio, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'],
                     capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.float32)
lines = [l.strip() for l in open(a.script, encoding='utf-8') if l.strip()]
model = WhisperModel('small.en', device='cpu', compute_type='int8')
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
script = [(w, i) for i, line in enumerate(lines) for w in line.split()]

# Prompt with the rare words only: passing the WHOLE script as initial_prompt makes Whisper skip everything it thinks
# it already "heard" (on the Content Skills reference it returned only the last 17 of 94 words).
rare = sorted({w.strip('.,!?') for w, _ in script if w[:1].isupper() or any(c.isdigit() for c in w)})


def transcribe(prompt):
    segs, _ = model.transcribe(audio, word_timestamps=True, initial_prompt=prompt)
    return [w for s in segs for w in s.words]


heard = transcribe(', '.join(rare))
if len(heard) < 0.7 * len(script):  # still lost words: retry without any prompt
    retry = transcribe(None)
    heard = retry if len(retry) > len(heard) else heard

# Sequence-align script tokens to heard tokens (robust to inserted/dropped words; never jumps to a later duplicate)
from difflib import SequenceMatcher
A, B = [norm(w) for w, _ in script], [norm(h.word) for h in heard]
match = {}
for op, a0, a1, b0, b1 in SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
    if op == 'equal' or (op == 'replace' and a1 - a0 == b1 - b0):  # same-length replace = misspelt words, keep times
        for k in range(a1 - a0):
            match[a0 + k] = heard[b0 + k]
out, missed = [], []
for k, (w, i) in enumerate(script):
    h = match.get(k)
    out.append(dict(w=w, start=h.start if h else None, end=h.end if h else None, phrase=i))
    if not h:
        missed.append(w)

for i, o in enumerate(out):  # fill gaps between matched neighbours
    if o['start'] is None:
        prev = out[i - 1]['end'] if i else 0.0
        nxt = next((x['start'] for x in out[i + 1:] if x['start'] is not None), prev + 0.3)
        o['start'], o['end'] = prev, nxt
for o in out:
    o['start'] = round(o['start'] / a.tempo, 3)
    o['end'] = round(o['end'] / a.tempo, 3)
assert all(out[i]['start'] <= out[i + 1]['start'] + 1e-6 for i in range(len(out) - 1)), 'word times not monotonic'
# Whisper sometimes stamps two adjacent words with the same start (seen on a spliced take: "Comment"/"AGENCY" both at
# 26.22 s). Animations that ramp between consecutive words then divide by ~0, so warn loudly.
dups = [out[i]['w'] for i in range(1, len(out)) if out[i]['start'] - out[i - 1]['start'] < 0.02]
if dups:
    print('WARNING: words sharing a start time (fix by hand from a Whisper pass on that region):', dups)

json.dump(out, open(a.out, 'w'), indent=0)
print('filled (not heard cleanly):', missed or 'none')
print(' '.join(f"{o['w']}@{o['start']}" for o in out))
