"""script.txt -> tts.txt: the same words, written the way the TTS needs to hear them.

Rules (every change is reported, never silent):
  ALL-CAPS words are lowercased        the engine swallows caps ("AGENCY" -> "gency")
  known acronyms are spelled out       AI -> "A I" (voicegen/brands.json, editable)
  numbers / money / % / x / ranges     written as spoken: "50+" -> "fifty plus", "$20/mo" -> "twenty dollars per month"
  brand spellings                      brands.json "words": {"Ootto": "auto"}
  marks the TTS misreads               em dash -> comma, arrows -> "to", markdown stripped

The script.txt is never modified: on-screen spelling stays exact, only tts.txt changes.

  python3 voicegen/lib/normalize.py --script reels/<n>/script.txt --out reels/<n>/voice/tts.txt \
      [--map voicegen/brands.json] [--report voicegen/out/<job>/normalize.txt]
"""
import argparse
import json
import re
import sys

ONES = ("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen "
        "sixteen seventeen eighteen nineteen").split()
TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split()

ORDINALS = {
    1: "first", 2: "second", 3: "third", 4: "fourth", 5: "fifth", 6: "sixth", 7: "seventh", 8: "eighth",
    9: "ninth", 10: "tenth", 11: "eleventh", 12: "twelfth", 13: "thirteenth", 14: "fourteenth",
    15: "fifteenth", 16: "sixteenth", 17: "seventeenth", 18: "eighteenth", 19: "nineteenth", 20: "twentieth",
    30: "thirtieth", 40: "fortieth", 50: "fiftieth", 60: "sixtieth", 70: "seventieth", 80: "eightieth",
    90: "ninetieth", 100: "hundredth", 1000: "thousandth",
}


def int_words(n):
    if n < 0:
        return "minus " + int_words(-n)
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10 - 2] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000:
        return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + int_words(n % 100))
    for div, name in ((10 ** 12, "trillion"), (10 ** 9, "billion"), (10 ** 6, "million"), (10 ** 3, "thousand")):
        if n >= div:
            return int_words(n // div) + " " + name + ("" if n % div == 0 else " " + int_words(n % div))
    return str(n)  # unreachable for sane numbers


def ordinal_words(n):
    if n in ORDINALS:
        return ORDINALS[n]
    if n < 100:
        return TENS[n // 10 - 2].rstrip("y") + "ieth" if n % 10 == 0 else int_words(n - n % 10) + " " + ORDINALS[n % 10]
    return int_words(n) + "th"


def number_words(tok):
    """'1,234.5' -> 'one thousand two hundred thirty four point five'"""
    tok = tok.replace(",", "")
    if "." in tok:
        whole, frac = tok.split(".", 1)
        parts = []
        if whole:
            parts.append(int_words(int(whole)))
        parts.append("point")
        parts.append(" ".join(ONES[int(d)] for d in frac if d.isdigit()))
        return " ".join(parts)
    return int_words(int(tok))


def scale_words(num, suffix):
    """'7' + 'k' -> 'seven thousand'; '1.5' + 'm' -> 'one point five million'."""
    scale = {"k": (1000, "thousand"), "m": (1000000, "million"),
             "b": (1000000000, "billion"), "bn": (1000000000, "billion")}.get(suffix.lower())
    if not scale:
        return number_words(num)
    mult, word = scale
    if "." in num:  # "1.5 million" reads better than "one million five hundred thousand"
        return number_words(num) + " " + word
    return int_words(int(num.replace(",", "")) * mult)


NUM = r"\d[\d,]*(?:\.\d+)?"


def normalize(text, brands):
    changes = []

    def sub(pattern, repl, flags=0):
        nonlocal text

        def do(m):
            new = repl(m) if callable(repl) else m.expand(repl)
            if new != m.group(0):
                changes.append(f"{m.group(0).strip()} -> {new}")
            return new

        text = re.sub(pattern, do, text, flags=flags)

    # markdown / layout noise
    text = re.sub(r"^[ \t]*[#>*\-]+[ \t]*", "", text, flags=re.M)
    text = text.replace("**", "").replace("__", "").replace("`", "")

    # brand words the voice gets wrong (before caps/numbers, case-insensitive whole words)
    for wrong, right in (brands.get("words") or {}).items():
        sub(r"(?i)\b" + re.escape(wrong) + r"\b", right)

    # money, keep the currency after the number the way it is spoken
    sub(r"\$\s*(" + NUM + r")(?:\s*(k|K|m|M|bn|BN))?\b",
        lambda m: scale_words(m.group(1), m.group(2) or "") + " dollars")

    # percent, thousands/millions, times, plus
    sub(r"(" + NUM + r")\s*%", lambda m: number_words(m.group(1)) + " percent")
    sub(r"(" + NUM + r")\s*(k|K)\b", lambda m: scale_words(m.group(1), "k"))
    sub(r"(" + NUM + r")\s*[mM]\b", lambda m: scale_words(m.group(1), "m"))
    sub(r"(" + NUM + r")\s*[xX]\b", lambda m: number_words(m.group(1)) + " times")
    sub(r"(" + NUM + r")\s*\+", lambda m: number_words(m.group(1)) + " plus")

    # ranges across an en dash ("3–5"), and short ASCII-hyphen ranges only so dates stay intact
    sub(r"(" + NUM + r")\s*[–]\s*(" + NUM + r")\b",
        lambda m: number_words(m.group(1)) + " to " + number_words(m.group(2)))
    sub(r"(?<![\d-])\b(\d{1,2})\s*-\s*(\d{1,2})\b(?![\d-])",
        lambda m: number_words(m.group(1)) + " to " + number_words(m.group(2)))
    sub(r"\b24\s*/\s*7\b", "twenty four seven")
    sub(r"\b(" + NUM + r")\s*/\s*(" + NUM + r")\b",
        lambda m: number_words(m.group(1)) + " " + number_words(m.group(2)))

    # per-unit prices
    for pat, word in ((r"/\s*mo\b", " per month"), (r"/\s*month\b", " per month"), (r"/\s*wk\b", " per week"),
                      (r"/\s*week\b", " per week"), (r"/\s*yr\b", " per year"), (r"/\s*year\b", " per year"),
                      (r"/\s*day\b", " per day")):
        sub(pat, word)

    # ordinals, then plain and decimal numbers
    sub(r"\b(\d+)(st|nd|rd|th)\b", lambda m: ordinal_words(int(m.group(1))))
    sub(r"(" + NUM + r")", lambda m: number_words(m.group(1)))

    # symbols that are spoken, not printed
    sub(r"\s*[—–]\s*", ", ")
    sub(r"\s*(?:->|→|=>)\s*", " to ")
    sub(r"\s+&\s+", " and ")
    sub(r"•", ", ")

    # ALL-CAPS: lowercased, unless it is a known acronym that should be spelled out
    acronyms = brands.get("acronyms") or {}

    def caps(m):
        w = m.group(0)
        if w in acronyms:
            changes.append(f"{w} -> {acronyms[w]}  (acronym spelled out)")
            return acronyms[w]
        changes.append(f"{w} -> {w.lower()}  (caps get swallowed by the TTS)")
        return w.lower()

    text = re.sub(r"\b[A-Z][A-Z0-9]{1,}\b", caps, text)
    text = re.sub(r"\s*,\s*", ", ", text)
    text = re.sub(r" {2,}", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip() + "\n", changes


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--script", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--map", default="")
    ap.add_argument("--report", default="")
    a = ap.parse_args()

    brands = {}
    if a.map:
        try:
            brands = json.load(open(a.map, encoding="utf-8"))
        except FileNotFoundError:
            print(f"warning: {a.map} not found, using rules only", file=sys.stderr)

    src = open(a.script, encoding="utf-8").read()
    tts, changes = normalize(src, brands)
    open(a.out, "w", encoding="utf-8").write(tts)

    words = len(tts.split())
    lines = [ln for ln in tts.splitlines() if ln.strip()]
    report = [f"tts.txt: {words} words, {len(lines)} lines, about {words / 2.9:.1f} s at 2.9 words/s", ""]
    report += ["changes:"] + ["  " + c for c in changes] if changes else ["changes: none (already TTS-ready)"]
    flags = []
    for pat, why in ((r"https?://", "URL"), (r"@[A-Za-z0-9_.]+", "@handle"), (r"(?<!\w)#[A-Za-z]", "#hashtag"),
                     (r"\b\d{4}-\d{2}-\d{2}\b", "date (write it as spoken: 'December first')"),
                     (r"\b[A-Za-z0-9_.+-]+@[A-Za-z0-9-]+\.[a-z]{2,}", "email")):
        for m in re.finditer(pat, src):
            flags.append(f"  {why} in the script: {m.group(0)} - the TTS will read it oddly; spell it out in brands.json")
    if flags:
        report += ["", "worth checking:"] + flags
    out = "\n".join(report)
    print(out)
    if a.report:
        open(a.report, "w", encoding="utf-8").write(out + "\n")


if __name__ == "__main__":
    main()
