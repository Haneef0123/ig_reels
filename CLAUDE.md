# haneef_build_ig_video_production

This workspace makes @haneefbuilds.ai Instagram reels in one format: the **haneefbuilds look** (paper grid, salmon
accent, white UI cards, mono labels, two-tone headline) animated **the Remotion way** (continuous camera, motion blur,
scene-to-scene moves, word-timed to the owner's voice, music + SFX, "Comment KEYWORD" ending).

- For any reel work here, use the **`haneefbuilds-reel`** skill (`.claude/skills/haneefbuilds-reel/`). It holds the
  pipeline, the theme spec, the scripts and the worked example.
- Render from `remotion/` (its own Remotion project). Always pass `--port=3417` to `npx remotion render|still`.
- There is no "v1 or v2 renderer" question in this workspace — every reel is Remotion.
- Voice on its own, no video: `voicegen/` (skill `voicegen`). `bash voicegen/run.sh script.txt` →
  `voicegen/out/<name>/` with `voice.wav`, `voice.mp3`, `words.json`, `check.txt`. It calls the reel skill's own TTS
  scripts, so the voice step exists in one place only.
- Reels live in `reels/<name>/`; code in `remotion/src/reels/<name>/`; the shared kit in `remotion/src/theme/` —
  change the kit only on purpose (it changes every reel).
- Shared tools outside this folder: Python venv `~/Documents/Video_production/.venv`, the VoiceStudio app (owner's
  profile `4aacc994`), Google Chrome.
- Show style frames and get the owner's go-ahead before building scenes. Say plainly what nobody has listened to.
