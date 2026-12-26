"""Map a song for bed-cutting: tempo + beats, per-second instrumental/vocal energy, beat breaks, hook lyric times.

Usage (from the workspace root; PY = ~/Documents/Video_production/.venv/bin/python, the shared venv):
  $PY $SKILL/scripts/analyze_song.py <song.mp3> [--hook "tick tick boom"]

Runs demucs (htdemucs, two stems) once into <song_dir>/stems/ (~10 s on an M-series Mac) unless the stems exist.
Prints:
  - tempo and beat count (beats saved to <song_dir>/beats.npy for the bed cutter)
  - a per-second table: instrumental dB, vocal dB with bars, so you see where the rap/singing sits
  - beat breaks (instrumental drops >25 dB below its median for >=0.15 s) and the exact time the beat RETURNS:
    those returns are the "slam" points you can land on the tagline
  - Whisper word times for every occurrence of the hook phrase in the vocal stem
"""
import argparse, os, subprocess, sys
import numpy as np
import librosa

ap = argparse.ArgumentParser()
ap.add_argument('song')
ap.add_argument('--hook', default='')
a = ap.parse_args()

d = os.path.dirname(os.path.abspath(a.song))
name = os.path.splitext(os.path.basename(a.song))[0]
stems = os.path.join(d, 'stems', 'htdemucs', name)
if not os.path.exists(os.path.join(stems, 'no_vocals.wav')):
    subprocess.run([sys.executable, '-m', 'demucs', '--two-stems=vocals', '-n', 'htdemucs', '-o',
                    os.path.join(d, 'stems'), a.song], check=True)
sr = 22050
inst, _ = librosa.load(os.path.join(stems, 'no_vocals.wav'), sr=sr, mono=True)
voc, _ = librosa.load(os.path.join(stems, 'vocals.wav'), sr=sr, mono=True)

tempo, beats = librosa.beat.beat_track(y=inst, sr=sr, units='time')
np.save(os.path.join(d, 'beats.npy'), beats)
print(f'tempo {float(np.atleast_1d(tempo)[0]):.1f} BPM, {len(beats)} beats, first {np.round(beats[:4], 3)}')

db = lambda y: 20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9)
print(' sec  inst   voc')
for i in range(len(inst) // sr):
    ri, rv = db(inst[i * sr:(i + 1) * sr]), db(voc[i * sr:(i + 1) * sr])
    print(f'{i:4d} {ri:5.1f} {rv:5.1f} ' + '#' * max(0, int((ri + 40) / 2)) + '  v:' + '*' * max(0, int((rv + 40) / 2)))

hop = int(0.02 * sr)
edb = 20 * np.log10(librosa.feature.rms(y=inst, frame_length=2 * hop, hop_length=hop)[0] + 1e-9)
quiet = edb < np.median(edb) - 25
onsets = librosa.onset.onset_detect(y=inst, sr=sr, units='time')
i = 0
print('\nbeat breaks (instrumental):')
while i < len(quiet):
    if quiet[i]:
        j = i
        while j < len(quiet) and quiet[j]:
            j += 1
        if (j - i) * 0.02 >= 0.15:
            a0, b0 = i * 0.02, j * 0.02
            ret = onsets[onsets >= b0 - 0.05]
            print(f'  {a0:7.2f} - {b0:7.2f} ({b0 - a0:4.2f}s)  beat returns at {ret[0]:.3f}' if len(ret) else
                  f'  {a0:7.2f} - {b0:7.2f} (song end)')
        i = j
    else:
        i += 1

if a.hook:
    from faster_whisper import WhisperModel
    v16 = librosa.resample(voc, orig_sr=sr, target_sr=16000).astype(np.float32)
    segs, _ = WhisperModel('small.en', device='cpu', compute_type='int8').transcribe(
        v16, word_timestamps=True, initial_prompt=a.hook)
    from difflib import SequenceMatcher
    norm = lambda s: ''.join(c for c in s.lower() if c.isalpha())
    hook = [norm(x) for x in a.hook.split()]
    words = [w for s in segs for w in s.words]
    # Whisper spells sung lyrics loosely ("Tic tic boom", "tick,"), so match the whole phrase fuzzily
    print(f'\nhook "{a.hook}":')
    for k in range(len(words) - len(hook) + 1):
        span = words[k:k + len(hook)]
        if all(SequenceMatcher(None, norm(w.word), h).ratio() >= 0.75 for w, h in zip(span, hook)):
            print('  ' + ' '.join(f'{x.word.strip()}@{x.start:.2f}-{x.end:.2f}' for x in span))
