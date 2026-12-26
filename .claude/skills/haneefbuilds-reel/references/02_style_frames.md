# 02 — Style frames (approval gate)

Before any Remotion work, show the owner still frames of the reel's beats in this look and wait for a yes or changes.
On the Content Skills reel this step caught the direction before an hour of scene code, and the owner asked to keep it.

## What to make

- **6–8 frames, one per beat** (hook, name, proof/number, how-it-works, the salmon beat, the dark beat, the CTA) plus
  **one motion frame**: the middle of a transition with horizontal motion blur, so the owner sees it will move.
- Each frame is a real 1080×1920 layout with the chrome, the real headline phrase (big, two lines max), and the hero
  card as it will look *settled* — pushed in, slightly tilted, bleeding past an edge where the camera would be moving.
- Use the reel's real words, real facts (from `facts.md`) and the real keyword.

## How (HTML → headless Chrome → board)

Start from `assets/style_frames/example_frames.html` (the approved Content Skills frames). It is one HTML file: shared
tokens/CSS at the top, a `chrome()` helper, a `head()` helper that renders `{chip}` and `[box]` marks, one function
per frame, `?f=N` picks the frame, and a fit loop that shrinks a headline until it is two lines.

```bash
D=reels/<name>/style_frames; mkdir -p $D; cp $SKILL/assets/style_frames/example_frames.html $D/frames.html
# edit the frame functions for this reel, then:
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for f in 1 2 3 4 5 6 7 8; do "$CH" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --force-device-scale-factor=1 --window-size=1080,1920 --virtual-time-budget=5000 \
  --screenshot="$PWD/$D/frame_$f.png" "file://$PWD/$D/frames.html?f=$f" >/dev/null 2>&1; done
ffmpeg -v error -y $(for f in 1 2 3 4 5 6 7 8; do printf -- "-i $D/frame_%s.png " $f; done) -filter_complex \
  "[0][1][2][3][4][5][6][7]xstack=inputs=8:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0,scale=2160:-1" $D/board.png
```

Fonts load from `remotion/public/fonts/` by absolute `file://` URL — fix the paths in the copied HTML if the
workspace moved. The motion frame uses an SVG `feGaussianBlur stdDeviation="26 0"` filter on two offset scenes.

## Check before showing

Read the board image and fix: headlines on three lines or touching the tag row; stickers covering a sign or a
headline; text running off the edge (shrink the keyword); grids colliding with the footer; empty halves of the
frame. Re-render, re-check. Then send `board.png` to the owner with one line per frame (beat, background, what's on
screen) and ask for the go-ahead. Record the approval in `reel.json` → `decisions`.
