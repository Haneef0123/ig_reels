"""Cut an owner-supplied song into a reel bed from its instrumental stem, landing a beat-return "slam" on a reel time.

Why the instrumental: rap/sung vocals clash with the voiceover everywhere; the stem keeps the song's identity without
a lyric under a single spoken word. The song's beat break is placed under the line before the tagline, so the beat
drops out and slams back in exactly as the tagline card bursts on.

Structure: [part A: steady groove ending on a beat] + [part B: from a beat-return through the break and past it].
Part A fills exactly the reel time before part B starts (asserted within half a beat). Optional outro: after the voice
ends, switch on the next beat to the FULL MIX at the song's hook (e.g. the final "tick tick boom"), for a longer cut.

Usage (from the workspace root; PY = ~/Documents/Video_production/.venv/bin/python, the shared venv), config JSON with source times in seconds (find them with analyze_song.py):
  $PY $SKILL/scripts/cut_song_bed.py config.json

config example (the McDonald's / Tick Tick Boom cut):
  {"stems": "reels/mcdonalds_india/music_src/stems/htdemucs/tick_tick_boom",
   "full_mix": "reels/mcdonalds_india/music_src/tick_tick_boom.mp3",
   "out_dir": "remotion/public/mcd/music", "name": "ttb",
   "bpm": 129.2, "a_end": 60.976, "b_start": 75.743,
   "return_src": 90.511, "return_reel": 21.70, "reel_len": 24.30,
   "outro": {"hook_src": 125.22, "voice_end": 22.70, "len": 25.60}}
writes <out_dir>/bed_<name>.wav (1.0 s squared fade) and, with "outro", bed_<name>_hook.wav (0.35 s fade).
"""
import json, os, subprocess, sys
import numpy as np

SR = 48000


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def cut(x, a, b):
    return x[int(round(a * SR)):int(round(b * SR))].copy()


def join(parts, xf=0.03):
    out, n = parts[0], int(xf * SR)
    ramp = np.linspace(0, 1, n)[:, None]
    for p in parts[1:]:
        out[-n:] = out[-n:] * (1 - ramp) + p[:n] * ramp
        out = np.concatenate([out, p[n:]])
    return out


def fade_end(x, secs):
    n = int(secs * SR)
    x[-n:] *= (np.linspace(1, 0, n) ** 2)[:, None]
    return x


def save(path, x):
    x = x * (10 ** (-3 / 20) / np.abs(x).max())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-',
                    '-c:a', 'pcm_s24le', path], input=x.astype(np.float32).tobytes(), check=True)
    print(f'{path}: {len(x) / SR:.3f} s')


if len(sys.argv) != 2:
    sys.exit(__doc__)
c = json.load(open(sys.argv[1]))
beat = 60 / c['bpm']
outro = c.get('outro')
longest = max(c['reel_len'], outro['len'] if outro else 0)
inst = load(os.path.join(c['stems'], 'no_vocals.wav'))

splice_reel = c['return_reel'] - (c['return_src'] - c['b_start'])  # where part B starts in the reel
assert splice_reel > 0, 'b_start is too early for this return_reel'
assert c['a_end'] - splice_reel >= 0, 'part A would start before the song does; pick a later a_end'
part_a = cut(inst, c['a_end'] - splice_reel, c['a_end'])            # ends exactly on the a_end beat
part_b = cut(inst, c['b_start'], c['b_start'] + longest - splice_reel + 0.2)
bed = join([part_a, part_b])
os.makedirs(c['out_dir'], exist_ok=True)
save(os.path.join(c['out_dir'], f"bed_{c['name']}.wav"), fade_end(bed[: int(c['reel_len'] * SR)].copy(), 1.0))
print(f'splice at reel {splice_reel:.3f}s, beat returns at reel {c["return_reel"]:.3f}s')

if outro:
    full = load(c['full_mix'])
    k = int(np.ceil((outro['voice_end'] - c['return_reel']) / beat))
    switch_reel = c['return_reel'] + k * beat                       # first reel beat after the voice ends
    switch_src = outro['hook_src'] - 0.08                           # tiny pre-roll; the beat falls away under the chant
    tail = cut(full, switch_src, switch_src + outro['len'] - switch_reel + 0.05)
    hook = join([bed[: int(switch_reel * SR)], tail])[: int(outro['len'] * SR)]
    save(os.path.join(c['out_dir'], f"bed_{c['name']}_hook.wav"), fade_end(hook, 0.35))
    print(f'outro switches to the full mix at reel {switch_reel:.3f}s, hook at {switch_reel + 0.08:.3f}s')
