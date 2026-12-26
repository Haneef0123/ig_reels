#!/usr/bin/env bash
# Generate speech with the local VoiceStudio app (debpalash/VoiceStudio, API on 127.0.0.1:3900).
#   bash voicestudio_generate.sh --text-file script.txt --out take.wav [--engine cosyvoice|omnivoice]
#        [--ref ref.wav --ref-text-file ref.txt] [--profile <profile_id>] [--speed 1.05] [--seed 7] [--instruct "..."]
# Clone from a reference clip (--ref + --ref-text-file) or use a voice saved in the app (--profile; list them with
#   curl -s 127.0.0.1:3900/profiles). The whole script goes in ONE call so prosody flows across sentences.
# Needs the app running (open -a VoiceStudio) and the engine's model installed; CosyVoice runs on CPU on Apple Silicon
# (~30 s for a 20 s read). A 403 "model_licence_required" means that engine's licence was never accepted in the app.
set -euo pipefail
URL=${VOICESTUDIO_URL:-http://127.0.0.1:3900}
ENGINE=""; TEXT=""; OUT=""; REF=""; REFTXT=""; PROFILE=""; SPEED=""; SEED=""; INSTRUCT=""
while [ $# -gt 0 ]; do
  case $1 in
    --text-file) TEXT=$(tr '\n' ' ' < "$2" | sed 's/  */ /g;s/ $//'); shift 2;;
    --out) OUT=$2; shift 2;;
    --engine) ENGINE=$2; shift 2;;
    --ref) REF=$2; shift 2;;
    --ref-text-file) REFTXT=$(cat "$2"); shift 2;;
    --profile) PROFILE=$2; shift 2;;
    --speed) SPEED=$2; shift 2;;
    --seed) SEED=$2; shift 2;;
    --instruct) INSTRUCT=$2; shift 2;;
    *) echo "unknown arg $1"; exit 1;;
  esac
done
[ -n "$TEXT" ] && [ -n "$OUT" ] || { sed -n '2,8p' "$0"; exit 1; }
ARGS=(-F language=en -F "text=$TEXT")
[ -n "$ENGINE" ] && ARGS+=(-F "engine=$ENGINE")
[ -n "$REF" ] && ARGS+=(-F "ref_audio=@$REF")
[ -n "$REFTXT" ] && ARGS+=(-F "ref_text=$REFTXT")
[ -n "$PROFILE" ] && ARGS+=(-F "profile_id=$PROFILE")
[ -n "$SPEED" ] && ARGS+=(-F "speed=$SPEED")
[ -n "$SEED" ] && ARGS+=(-F "seed=$SEED")
[ -n "$INSTRUCT" ] && ARGS+=(-F "instruct=$INSTRUCT")
CODE=$(curl -s --max-time 900 -X POST "$URL/generate" "${ARGS[@]}" -o "$OUT" -w "%{http_code}")
if [ "$CODE" != 200 ]; then echo "HTTP $CODE:"; cat "$OUT"; echo; rm -f "$OUT"; exit 1; fi
echo "$OUT  $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s"
