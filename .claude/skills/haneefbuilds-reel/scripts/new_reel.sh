#!/usr/bin/env bash
# Scaffold a new haneefbuilds reel in this workspace.
#   bash new_reel.sh <name> <KEYWORD> [script.txt]
#     name     snake_case folder id, e.g. youtube_agent   -> composition YoutubeAgent (+ YoutubeAgentNoMusic)
#     KEYWORD  the comment keyword, caps, e.g. AGENT
#     script   optional script file (one sentence per line); otherwise a placeholder is written
# Creates reels/<name>/ (script, facts, caption, reel.json, voice/), remotion/src/reels/<name>/ (starter scene +
# script.tsx + placeholder words.json at 0.3 s/word so it renders before the voice exists) and remotion/public/<name>/,
# and registers the compositions in remotion/src/Root.tsx.
set -euo pipefail
NAME=${1:?usage: new_reel.sh <name> <KEYWORD> [script.txt]}; KW=${2:?KEYWORD (caps)}; SRC=${3:-}
[[ $NAME =~ ^[a-z][a-z0-9_]*$ ]] || { echo "name must be snake_case: $NAME"; exit 1; }
[[ $KW =~ ^[A-Z0-9]+$ ]] || { echo "KEYWORD must be caps letters/digits: $KW"; exit 1; }
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
ROOT="$(cd "$SKILL/../../.." && pwd)"           # the workspace: .claude/skills/<skill>/ -> root
R="$ROOT/reels/$NAME"; S="$ROOT/remotion/src/reels/$NAME"; P="$ROOT/remotion/public/$NAME"
[ -e "$R" ] || [ -e "$S" ] && { echo "already exists: $R or $S"; exit 1; }
COMP=$(python3 -c "print(''.join(p.capitalize() for p in '$NAME'.split('_')))")
mkdir -p "$R/voice" "$S" "$P/music"
if [ -n "$SRC" ]; then cp "$SRC" "$R/script.txt"; else
  printf 'Hook line that stops the scroll.\nWhat it is, in one line.\nComment %s and I'"'"'ll send you the link.\n' "$KW" > "$R/script.txt"; fi
cat > "$R/facts.md" <<EOF
# Facts (on screen or in the voice). Every number and claim gets a source and a date.
claim | source | date
EOF
cat > "$R/reel.json" <<EOF
{
 "name": "$NAME",
 "keyword": "$KW",
 "composition": "$COMP",
 "format": "9:16",
 "size": "1080x1920",
 "fps": 30,
 "look": "haneefbuilds theme (skill haneefbuilds-reel)",
 "voice": {"engine": "voicestudio", "profile_id": "4aacc994", "name": "Haneef Shaik"},
 "music": "tbd",
 "decisions": []
}
EOF
printf 'Comment "%s" and I'"'"'ll send you the link.\n\n#claudecode #aitools\n' "$KW" > "$R/caption.txt"
for f in script.tsx Reel.tsx; do
  sed -e "s/__ID__/$NAME/g" -e "s/__COMP__/$COMP/g" -e "s/__KEYWORD__/$KW/g" "$SKILL/assets/starter/$f" > "$S/$f"; done
python3 - "$R/script.txt" "$S/words.json" <<'EOF'
import json, sys
lines = [l.strip() for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
out, t = [], 0.0
for p, line in enumerate(lines):
    for w in line.split():
        out.append({"w": w, "start": round(t, 2), "end": round(t + 0.28, 2), "phrase": p}); t += 0.3
    t += 0.25
json.dump(out, open(sys.argv[2], 'w'), indent=1)
print(f"placeholder words.json: {len(out)} words, {t:.1f} s")
EOF
python3 - "$ROOT/remotion/src/Root.tsx" "$NAME" "$COMP" <<'EOF'
import sys
p, name, comp = sys.argv[1:]
s = open(p).read()
imp = f'import {{ {comp}Reel }} from "./reels/{name}/Reel";\nimport {{ FRAMES as {name.upper()}_FRAMES }} from "./reels/{name}/script";\n'
comps = (f'    <Composition id="{comp}" component={{{comp}Reel}} durationInFrames={{{name.upper()}_FRAMES}} fps={{30}} width={{1080}} height={{1920}} />\n'
         f'    <Composition id="{comp}NoMusic" component={{{comp}Reel}} defaultProps={{{{ music: "none" }}}} durationInFrames={{{name.upper()}_FRAMES}} fps={{30}} width={{1080}} height={{1920}} />\n')
a, b = '// new-reel.sh adds imports above this line', '    {/* new-reel.sh adds compositions above this line */}'
assert a in s and b in s, 'Root.tsx markers missing'
s = s.replace(a, imp + a).replace(b, comps + b)
open(p, 'w').write(s)
EOF
echo "reel:        $R"
echo "code:        $S   (composition $COMP)"
echo "assets:      $P"
echo "next: write the script + facts, style frames, then: cd $ROOT/remotion && npx tsc --noEmit -p ."
