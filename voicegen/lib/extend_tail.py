#!/usr/bin/env python3
"""Extend the tail of a take with room tone copied from the take itself.

The VoiceStudio engine stops a fraction of a second after the last phoneme and fades to
digital zero in ~40 ms. Next to music or a hard cut that reads as a chopped word.
This appends the recording's own room tone - no synthesised silence, no level step, no
new timbre - and gives it a soft fade, so the last word decays instead of ending.

  python extend_tail.py voice.wav voice_tail.wav [--extra 0.9] [--fade 0.3]

Word timings are unchanged: only the end of the file grows.
"""
import argparse, sys
import numpy as np
import soundfile as sf


def db(a):
    return 20 * np.log10(np.sqrt(np.mean(a ** 2) + 1e-12))


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("dst")
    p.add_argument("--extra", type=float, default=0.9, help="seconds of tail to add")
    p.add_argument("--fade", type=float, default=0.3, help="seconds of fade at the very end")
    p.add_argument("--pick", type=float, default=0.35, help="seconds of room tone to copy")
    p.add_argument("--win", type=float, default=0.005, help="envelope window, seconds")
    p.add_argument("--floor", type=float, default=-50.0, help="dB below which the take counts as stopped")
    p.add_argument("--max-gain", type=float, default=6.0, help="cap on the level match, dB")
    a = p.parse_args()

    x, sr = sf.read(a.src)
    if x.ndim > 1:
        x = x.mean(1)
    n = len(x)
    w = max(1, int(a.win * sr))
    frames = np.array([db(x[i:i + w]) for i in range(0, n - w, w)])

    # splice point: just past the last window that still carries sound
    loud = np.where(frames > a.floor)[0]
    if not len(loud):
        sys.exit("no audio above the floor found")
    cut = min(n, (loud[-1] + 1) * w + w)
    print(f"take {n / sr:.3f} s, sound stops at {cut / sr:.3f} s, "
          f"{(n - cut) / sr * 1000:.0f} ms of tail left")

    # room tone: the window with the lowest PEAK, not the lowest RMS - a breathy pause can have
    # a low average and still contain transients, and tiling that would repeat a click.
    # (words.json has no gaps to search: every word's end is the next word's start.)
    span = int(a.pick * sr)
    step = max(1, int(0.02 * sr))
    cands = [(i, np.abs(x[i:i + span]).max()) for i in range(0, n - span, step)
             if i < cut - span]                     # never copy the word being faded
    s0, pk = min(cands, key=lambda c: c[1])
    room = x[s0:s0 + span].copy()
    print(f"room tone from {s0 / sr:.2f}-{(s0 + span) / sr:.2f} s at {db(room):.1f} dB, peak {pk:.3f}")

    # level-match the room to the take's own floor so the splice makes no step
    floor_here = db(x[max(0, cut - int(0.12 * sr)):cut])
    gain = np.clip(floor_here - db(room), -a.max_gain, a.max_gain)
    room *= 10 ** (gain / 20)
    print(f"take floor {floor_here:.1f} dB -> room {db(room):.1f} dB ({gain:+.1f} dB)")

    xf = min(int(0.03 * sr), span // 2)
    need = xf + int(a.extra * sr)                    # xf is consumed by the crossfade overlap
    tail = np.resize(room, need)                     # noise: tiling is seamless, nothing to ring

    # true overlap crossfade (equal power) so the join neither dips nor steps
    t = np.linspace(0, np.pi / 2, xf, endpoint=False)
    head = x[cut - xf:cut] * np.cos(t) + tail[:xf] * np.sin(t)
    out = np.concatenate([x[:cut - xf], head, tail[xf:]])

    # soft fade to zero at the very end
    nf = min(int(a.fade * sr), len(out))
    out[-nf:] *= 0.5 * (1 + np.cos(np.linspace(0, np.pi, nf)))

    peak = np.abs(x).max()                           # never louder than the take was
    if np.abs(out).max() > peak:
        out *= peak / np.abs(out).max()

    sf.write(a.dst, out, sr)
    print(f"wrote {a.dst}: {len(out) / sr:.3f} s (+{a.extra:.2f} s), "
          f"last sample {out[-1]:.4f}, overall RMS {db(out):.1f} dB")


if __name__ == "__main__":
    main()
