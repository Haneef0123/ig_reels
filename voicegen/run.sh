#!/usr/bin/env bash
# voicegen - script in, voice out. Nothing about video: it makes the take, times its words, and checks it.
#   bash voicegen/run.sh script.txt [options]
#     script.txt          the script, one sentence per line (the input)
#     --name slug         job folder under voicegen/out/ (default: the script file name; a repeat run gets _v2)
#     --profile ID        VoiceStudio profile (default 4aacc994, the owner's own voice)
#     --seeds 7,21,42     candidate takes; the best is picked by Whisper word check
#     --speed 1.04        VoiceStudio speed (default 1.0)
#     --engine cosyvoice|omnivoice   (default: VoiceStudio's own choice)
#     --text file         skip normalisation, speak this file instead (for a hand-edited tts.txt)
#     --raw               skip normalisation and speak the script verbatim
#     --tighten [tempo]   trim pauses / speed up (scripts/tighten_voice.sh; before alignment)
#     --no-align          skip words.json
#     --dry-run           only write tts.txt and stop (review the spoken text before spending minutes)
#   Output: voicegen/out/<slug>/{script.txt,tts.txt,voice.wav,voice.mp3,words.json,check.txt,voice.json,takes/}
# TTS steps are the ones from the haneefbuilds-reel skill (voicestudio_generate.sh, align_words.py), unchanged.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/.." && pwd)"
SKILL="$ROOT/.claude/skills/haneefbuilds-reel/scripts"
GEN="$SKILL/voicestudio_generate.sh"
ALIGN="$SKILL/align_words.py"
TIGHTEN="$SKILL/tighten_voice.sh"
PY="${PY:-$HOME/Documents/Video_production/.venv/bin/python}"
URL="${VOICESTUDIO_URL:-http://127.0.0.1:3900}"
PROFILE=4aacc994
SEEDS=7,21,42
SPEED=1.0
NAME=""
RAW=0
TEXT=""
ENGINE=""
TEMPO=""
DO_ALIGN=1
DRY=0
SCRIPT=""

usage() { sed -n '2,16p' "$0" | sed 's/^# \{0,1\}//'; exit "${1:-0}"; }

while [ $# -gt 0 ]; do
  case $1 in
    --name) NAME=${2:?--name needs a slug}; shift 2;;
    --profile) PROFILE=${2:?--profile needs an id}; shift 2;;
    --seeds) SEEDS=${2:?--seeds needs 7,21,42}; shift 2;;
    --speed) SPEED=${2:?--speed needs a number}; shift 2;;
    --engine) ENGINE=${2:?--engine needs a name}; shift 2;;
    --text) TEXT=${2:?--text needs a file}; shift 2;;
    --tighten) TEMPO=${2:?--tighten needs a tempo, e.g. 1.1}; shift 2;;
    --raw) RAW=1; shift;;
    --no-align) DO_ALIGN=0; shift;;
    --dry-run) DRY=1; shift;;
    -h|--help) usage 0;;
    -*) echo "unknown option $1"; usage 1;;
    *) [ -z "$SCRIPT" ] || { echo "one script at a time (got $SCRIPT and $1)"; exit 1; }; SCRIPT=$1; shift;;
  esac
done

[ -n "$SCRIPT" ] || usage 1
[ -f "$SCRIPT" ] || { echo "no such script: $SCRIPT"; exit 1; }
[ -s "$SCRIPT" ] || { echo "script is empty: $SCRIPT"; exit 1; }
[ -f "$GEN" ] && [ -f "$ALIGN" ] || { echo "missing $SKILL - is this the video workspace?"; exit 1; }
command -v ffmpeg >/dev/null || { echo "ffmpeg not found"; exit 1; }

SLUG=$(basename "$SCRIPT" .txt | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9]\+/_/g;s/^_//;s/_$//')
[ -n "$NAME" ] && SLUG=$(echo "$NAME" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9]\+/_/g;s/^_//;s/_$//')
[ -n "$SLUG" ] || { echo "could not make a job name from $SCRIPT - pass --name"; exit 1; }

BASE="$HERE/out/$SLUG"
JOB="$BASE"
if [ -e "$JOB" ] && ! ls "$JOB"/takes/*.wav >/dev/null 2>&1; then
  echo "reusing $JOB (a dry run left it empty)"
else
  n=2
  while [ -e "$JOB" ]; do JOB="${BASE}_v$n"; n=$((n + 1)); done
fi
mkdir -p "$JOB/takes"
cp "$SCRIPT" "$JOB/script.txt"
echo "job: $JOB"

# ---- 1. the spoken text ----------------------------------------------------------------------------------------
if [ -n "$TEXT" ]; then
  [ -f "$TEXT" ] || { echo "no such text file: $TEXT"; exit 1; }
  cp "$TEXT" "$JOB/tts.txt"
  echo "tts.txt: copied from $TEXT (normalisation skipped)"
elif [ "$RAW" = 1 ]; then
  tr '\n' ' ' < "$SCRIPT" | sed 's/  */ /g;s/ $//' > "$JOB/tts.txt"
  echo "tts.txt: verbatim, no normalisation"
else
  python3 "$HERE/lib/normalize.py" --script "$SCRIPT" --out "$JOB/tts.txt" \
    --map "$HERE/brands.json" --report "$JOB/normalize.txt"
fi

WORDS=$(wc -w < "$JOB/tts.txt" | tr -d ' ')
echo
echo "spoken text ($WORDS words, about $(awk -v w="$WORDS" 'BEGIN{printf "%.1f", w/2.9}') s):"
sed 's/^/  /' "$JOB/tts.txt"
echo
if [ "$DRY" = 1 ]; then
  echo "dry run: nothing generated. Edit $JOB/tts.txt if needed, then:"
  echo "  bash voicegen/run.sh \"$SCRIPT\" --name $SLUG --text $JOB/tts.txt"
  exit 0
fi

# ---- 2. VoiceStudio --------------------------------------------------------------------------------------------
vs_up() { curl -s --max-time 3 "$URL/profiles" 2>/dev/null | grep -q '"id"'; }
if ! vs_up; then
  echo "VoiceStudio is not answering on $URL - opening the app"
  open -a VoiceStudio 2>/dev/null || true
  for _ in $(seq 1 60); do sleep 1; vs_up && break; done
fi
vs_up || { echo "VoiceStudio still not answering on $URL - open it once by hand and retry"; exit 1; }
curl -s --max-time 3 "$URL/profiles" | grep -q "\"$PROFILE\"" || {
  echo "profile $PROFILE not found. Available:"; curl -s "$URL/profiles" | python3 -c 'import json,sys;[print(" ",p["id"],p["name"]) for p in json.load(sys.stdin)]'; exit 1; }

# ---- 3. takes, one per seed ------------------------------------------------------------------------------------
for s in ${SEEDS//,/ }; do
  echo "generating seed $s (~1 min per line, this can take a while) ..."
  args=(--text-file "$JOB/tts.txt" --out "$JOB/takes/take_s$s.wav" --profile "$PROFILE" --seed "$s")
  [ "$SPEED" != "1.0" ] && args+=(--speed "$SPEED")
  [ -n "$ENGINE" ] && args+=(--engine "$ENGINE")
  bash "$GEN" "${args[@]}"
done

# ---- 4. pick the take that is actually all there ---------------------------------------------------------------
"$PY" "$HERE/lib/pick_take.py" --dir "$JOB/takes" --text "$JOB/tts.txt" --seeds "$SEEDS" \
  --out "$JOB/check.txt" --pick "$JOB/pick.json" >/dev/null
cat "$JOB/check.txt"
SEED=$(python3 -c "import json,sys;print(json.load(open('$JOB/pick.json'))['pick'])")
cp "$JOB/takes/take_s$SEED.wav" "$JOB/voice.wav"

# ---- 5. optional tighten, then align and install ---------------------------------------------------------------
if [ -n "$TEMPO" ]; then
  bash "$TIGHTEN" "$JOB/voice.wav" "$JOB/voice_tight.wav" "$TEMPO"
  mv "$JOB/voice_tight.wav" "$JOB/voice.wav"
fi

if [ "$DO_ALIGN" = 1 ]; then
  "$PY" "$ALIGN" --audio "$JOB/voice.wav" --script "$JOB/script.txt" --out "$JOB/words.json" | tee "$JOB/align.txt"
fi

ffmpeg -v error -y -i "$JOB/voice.wav" -c:a libmp3lame -b:a 192k "$JOB/voice.mp3"

# ---- 6. manifest -----------------------------------------------------------------------------------------------
python3 - "$JOB" "$PROFILE" "$SEED" "$SPEED" "$ENGINE" "$SEEDS" "$SLUG" <<'EOF'
import json, os, subprocess, sys, datetime
job, profile, seed, speed, engine, seeds, slug = sys.argv[1:]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                            f"{job}/voice.wav"], capture_output=True, text=True, check=True).stdout)
pick = json.load(open(f"{job}/pick.json"))
row = next(r for r in pick["rows"] if str(r["seed"]) == seed)
words = json.load(open(f"{job}/words.json")) if os.path.exists(f"{job}/words.json") else []
m = {"job": slug, "created": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
     "script": "script.txt", "spoken": "tts.txt", "voice": {"engine": "voicestudio", "profile_id": profile,
     "speed": float(speed), "engine_hint": engine or "default"},
     "take": {"seed": int(seed), "seeds_tried": [int(s) for s in seeds.split(",")], "duration_s": round(dur, 2),
              "heard": row["words"], "coverage": row["coverage"], "low_confidence": row["low"],
              "missing": row["missing"], "expected_s": pick["expected_s"]},
     "words": len(words), "files": {"wav": "voice.wav", "mp3": "voice.mp3", "words": "words.json",
     "check": "check.txt", "takes": "takes/"}}
json.dump(m, open(f"{job}/voice.json", "w"), indent=1)
print(f"\nvoice.wav {dur:.2f} s  |  {len(words)} words aligned  |  seed {seed}  |  {row['coverage'] * 100:.0f}% heard")
EOF

echo
echo "out:    $JOB/voice.wav   $JOB/voice.mp3"
[ "$DO_ALIGN" = 1 ] && echo "timing: $JOB/words.json  (script.txt spellings, tts.txt sound)"
echo "check:  $JOB/check.txt  (every seed, no prompt)"
echo "note:   the pick is Whisper's, not your ears - listen to voice.wav before building around it."
