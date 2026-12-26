# QA — nvidia_ceo v1 (no music), 2026-11-23
- File: reel_nvidia_ceo_v1_nomusic.mp4 — 1080x1920, 30 fps, 968 frames (32.3 s), H.264 High, AAC 44.1 kHz
- Loudness: -14.0 LUFS integrated, true peak -1.4 dBFS (export_ig.py, two-pass loudnorm)
- Whisper (no prompt) on the EXPORTED file: all 117 script words heard in order. "Missing/extra" lines are only number, % and hyphen formatting ("28%" -> "28" "%", "key-person" -> "key person").
- Low Whisper confidence: "Nvidia" (0.22), "Comment" (0.07), "backup" (0.14) on the first listen of the CTA. Heard correctly, but the owner should listen to these two spots.
- Voice takes: seed 7 used. Seed 21 was heard as "Invidia" twice (rejected). Seed 42 dropped "Do" (rejected). Takes kept in voice/.
- Contact sheet (2 fps) looked at: all 7 scenes + CTA present, headline blocks on 2 lines, no text over the footer.
## NOT verified
- Nobody has LISTENED to the voice or the mix. Not watched on a phone.
- No music (undecided). SFX levels set by the skill's table, not by ear.
- Mid-transition frames (whip-pans, collapse into node) only seen at 2 fps, not frame-by-frame.
- Numbers on screen (-28% through Fri Nov 20, +37% intraday high Nov 23: CNBC) must be re-checked on posting day. Chart lines are schematic, tagged "illustrative chart".
- Script line 8 ("If it changes price or goes down, your app goes down") is a general claim with no named example.
- Starter code promised by the CTA (BACKUP) is NOT written yet.
- Lower third of several scenes is empty (cards sit at y 640-1300, as in the approved board); possible polish: push cards larger / lower.

# v2 — with music (2026-11-23)
- File: reel_nvidia_ceo_v2.mp4 — 968 frames (32.3 s), -14.0 LUFS, true peak -1.3 dBFS
- Music: Kraft Twerk bed (Mixkit, Arulo, 117.5 BPM; same bed family as claude_wifi / off_grid), cut by music/make_bed.py: break under "Comment" (27.80-28.90 s), return at the keyword (28.90 s), vol 0.42, ducked 0.38x under speech by ReelAudio.
- Whisper on the exported v2: all 117 words heard in order (same low-confidence spots: Nvidia 0.21, Comment 0.08, backup 0.15). Music did not hide any word.
- Slam: the bed is silent 27.80-28.90 by construction; mix loudness dips to about -15 dB at 28.2-28.6 s and rises to about -10 dB at 28.8 s. That measurement includes voice, riser and impact, so it is NOT an isolated beat-return measurement.
- NOT verified: nobody listened to the mix (music level against voice, riser/impact balance, the break); not watched on a phone.
- Music licence: Mixkit free licence per the workspace's earlier reels; Instagram may still flag it. v1_nomusic is the fallback for adding Instagram's library in-app.

# v3 — two new music versions (2026-11-23), same picture and voice as v1/v2
- reel_nvidia_ceo_v3_cat.mp4: Mixkit "Cat Walk" (the free_llm_api / erase_data house bed), vol 0.38. 968 frames, -14.0 LUFS, TP -1.3 dBFS.
- reel_nvidia_ceo_v3_ttb.mp4: "Tick Tick Boom" instrumental stem (owner's song, as in content_skills), vol 0.38. 968 frames, -14.0 LUFS, TP -1.4 dBFS.
- Both beds cut by music/make_beds.py: slice chosen so a detected beat (bar line) lands on the slam (28.90 s); bed silent 27.80-28.90 under "Comment". Measured on the bed alone: drum hit 11 ms (cat) / 23 ms (ttb) BEFORE the keyword start, under one frame (33 ms). Tempo came out as 127.8 BPM for both from librosa; Tick Tick Boom is documented at 129.2 BPM, so the tempo estimate is rough, only the single beat at the slam was used.
- Whisper (no prompt) on both exports: all 117 words heard in order. Low confidence: cat — Nvidia 0.11, Comment 0.06, backup 0.09; ttb — Nvidia's 0.19, Comment 0.08, backup 0.18. "backup" (the keyword) is lowest with Cat Walk, but the voice alone already scored 0.02-0.08 on "Comment", so this is a hint, not proof, that the music return competes with the keyword.
- NOT verified: nobody listened to either mix; not watched on a phone; no loudness-by-section measurement (music vs voice level).
- Music licence: Tick Tick Boom is an owner-supplied commercial song (owner's call per the skill; Instagram may mute or flag it). Cat Walk and Kraft Twerk are Mixkit. v1_nomusic remains the fallback for adding a track in-app.
- OWNER PICK 2026-11-23: v3_cat (Cat Walk) is the version to post. Still open: BACKUP starter code, line 8 source, recheck numbers on posting day, listen to the mix.
