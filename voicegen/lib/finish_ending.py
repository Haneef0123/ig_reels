#!/usr/bin/env python3
"""Give a take a finished ending: release the last word, then pad true silence.

The VoiceStudio engine stops a few tens of milliseconds after the last phoneme and fades
to digital zero in ~40 ms. On a reel that reads as a chopped last word.

Copying "room tone" from the same take is NOT a fix for these files: earshot describes
every quiet window in them as speech (0.53-0.70), so the pauses hold voice residue, and
looping one repeats a soft syllable. This adds nothing instead: it applies a short cosine
release over whatever is left after the last audible peak, then pads digital silence.

  python finish_ending.py in.wav out.wav [--pad 0.6] [--release 0.12]

Word timings are unchanged: only the end of the file grows.
"""
import argparse
import numpy as np
import soundfile as sf


def env_peaks(x, sr, win=0.001):
    w = max(1, int(win * sr))
    return np.array([np.abs(x[i:i + w]).max() for i in range(0, len(x) - w, w)])


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("dst")
    p.add_argument("--pad", type=float, default=0.6, help="seconds of true silence to add")
    p.add_argument("--release", type=float, default=0.12, help="cosine release over the last residue")
    p.add_argument("--audible", type=float, default=-40.0, help="dBFS peak that counts as still audible")
    p.add_argument("--gap-warn", type=float, default=0.10, help="warn if the real gap is shorter than this")
    a = p.parse_args()

    x, sr = sf.read(a.src)
    if x.ndim > 1:
        x = x.mean(1)
    n = len(x)
    pk = env_peaks(x, sr)
    loud = np.where(pk > 10 ** (a.audible / 20))[0]
    word_end = (loud[-1] + 1) / 1000.0 if len(loud) else n / sr
    gap = n / sr - word_end
    print(f"take {n / sr:.3f} s | last audible peak at {word_end:.3f} s | real gap after it {gap * 1000:.0f} ms")
    if gap < a.gap_warn:
        print(f"  WARNING: the engine cut in {gap * 1000:.0f} ms - under {a.gap_warn * 1000:.0f} ms. "
              f"Nothing can put back audio that was never written; take another seed if this is the last word.")

    # cosine release from just after the last audible peak to the end of the file
    e0 = min(n, int((word_end + 0.002) * sr))
    rel = n - e0
    out = x.copy()
    if rel > 0:
        out[e0:] *= 0.5 * (1 + np.cos(np.linspace(0, np.pi, rel)))

    # true silence, so nothing repeats and nothing to loop
    out = np.concatenate([out, np.zeros(int(a.pad * sr))])

    # hold the take's own peak
    peak = np.abs(x).max()
    if np.abs(out).max() > peak:
        out *= peak / np.abs(out).max()

    sf.write(a.dst, out, sr)
    print(f"wrote {a.dst}: {len(out) / sr:.3f} s (release {rel / sr * 1000:.0f} ms + pad {a.pad:.2f} s), "
          f"last sample {out[-1]:.3f}")


if __name__ == "__main__":
    main()
