"""Re-time the STYLES voiceover: keep the single take, but give every style name a 1.7 s beat.

Why: the take reads all ten names in 7.5 s (0.6 s each) — too fast for the picture. Cutting at the silences between
names and placing each name on a fixed grid keeps the prosody of one continuous read (no retakes, no stitching of
different breaths) and only inserts room tone, which is tiled from the take's own floor.

Writes: take_paced.wav + words_paced.json (in this folder).
"""
import json, subprocess, numpy as np

SRC = "take_s21.wav"
OUT_WAV = "take_paced.wav"
OUT_JSON = "words_paced.json"
SR = 48000

T0, STEP = 4.0, 1.70          # first style at 4.0 s, one beat every 1.7 s
FINAL_ANCHOR = 21.15          # "Same" lands here
CTA_ANCHOR = 27.24            # "Comment" lands here (the dark beat needs room)
NAME_IDX = [9, 10, 12, 13, 14, 15, 17, 19, 20, 22]        # first word of each name
NAME_LAST = [9, 11, 12, 13, 14, 16, 18, 19, 21, 22]       # last word of each name

raw = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                                   capture_output=True, check=True).stdout, np.float32)
words = json.load(open("/private/var/folders/4r/clhnbykj3vl0xmj0r4shf1y40000gp/T/opencode/words_raw.json"))

# Whisper never heard the spelled-out name; the real speech starts after the breath at 6.95 s.
WORDS_OVERRIDE = {15: (7.02, 7.94)}   # ASCII

def db(x):
    return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)

def quietest(a, b, win=0.02):
    """Lowest-energy point in [a,b] — a safe place to cut."""
    i0, i1 = int(a * SR), int(b * SR)
    w = int(win * SR)
    if i1 - i0 <= w:
        return (a + b) / 2
    seg = raw[i0:i1]
    rms = np.array([np.sqrt((seg[i:i + w] ** 2).mean()) for i in range(0, len(seg) - w, w // 2)])
    return a + (int(np.argmin(rms)) * (w // 2)) / SR

for i, (s, e) in WORDS_OVERRIDE.items():
    words[i]["start"], words[i]["end"] = s, e

# --- boundaries between segments -------------------------------------------------------------
gaps = []
for k in range(1, 10):
    gaps.append(quietest(words[NAME_LAST[k - 1]]["end"], max(words[NAME_IDX[k]]["start"], words[NAME_LAST[k - 1]]["end"] + 0.14)))
B = [quietest(words[8]["end"], words[NAME_IDX[0]]["start"])] + gaps + [quietest(words[NAME_LAST[9]]["end"], words[23]["start"])]
B = [round(x, 3) for x in B]
B11 = round(quietest(words[37]["end"], words[38]["start"]), 3)   # between "code." and "Comment"

# (raw_start, raw_end, target_anchor_time, anchor_raw_time, first_word, last_word)
segments = [(0.0, B[0], 0.0, 0.0, 0, 8)]
for k in range(10):
    segments.append((B[k], B[k + 1], T0 + STEP * k, words[NAME_IDX[k]]["start"], NAME_IDX[k], NAME_LAST[k]))
segments.append((B[10], B11, FINAL_ANCHOR, words[23]["start"], 23, 37))
segments.append((B11, len(raw) / SR, CTA_ANCHOR, words[38]["start"], 38, 46))

# --- room tone bed ---------------------------------------------------------------------------
bed = np.zeros(40 * SR, np.float32)

out_len = int((segments[-1][2] + (len(raw) / SR - segments[-1][0]) + 0.8) * SR)
out = bed[:out_len].copy()

def fade(x, ms=14):
    n = int(ms / 1000 * SR)
    r = np.linspace(0, 1, n) ** 2
    x[:n] *= r
    x[-n:] *= r[::-1]
    return x

for a, b, target, anchor, _i0, _i1 in segments:
    piece = raw[int(a * SR):int(b * SR)].copy()
    if len(piece) < 50:
        continue
    fade(piece)
    off = int((target - anchor + a) * SR)
    end = min(out_len, off + len(piece))
    out[off:end] = piece[: end - off]

# --- word times ------------------------------------------------------------------------------
for a, b, target, anchor, i0, i1 in segments:
    d = target - anchor
    for i in range(i0, i1 + 1):
        words[i]["start"] += d
        words[i]["end"] += d
# the one-word fix Whisper merged with the keyword
words[38]["start"] = round(words[39]["start"] - 0.24, 3)

for w in words:
    w["start"], w["end"] = round(w["start"], 3), round(w["end"], 3)

# --- write -----------------------------------------------------------------------------------
pcm = np.clip(out, -1, 1)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                "-c:a", "pcm_s16le", OUT_WAV], input=pcm.astype(np.float32).tobytes(), check=True)
json.dump(words, open(OUT_JSON, "w"), indent=0)

print(f"boundaries {B}")
print(f"duration {len(out)/SR:.2f}s")
print("style starts:", [round(words[i]['start'], 2) for i in NAME_IDX])
print("close:", [round(words[i]['start'], 2) for i in (23, 31, 37, 38)])
print(f"last word ends {words[-1]['end']:.2f}s")
