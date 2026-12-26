"""Export a Remotion master as the Instagram file: two-pass loudnorm to -14 LUFS / TP -1.5, H.264 High, AAC 192k stereo 44.1 kHz.

Usage (from the workspace root; PY = ~/Documents/Video_production/.venv/bin/python, the shared venv):
  $PY $SKILL/scripts/export_ig.py remotion/out/<master>.mp4 reels/<name>/reel_<id>_v<N>.mp4

Prints the checks afterwards: size, fps, frame count, integrated loudness and true peak.
"""
import json, re, subprocess, sys

if len(sys.argv) != 3:
    sys.exit(__doc__)
src, dst = sys.argv[1], sys.argv[2]

# pass 1: measure
err = subprocess.run(['ffmpeg', '-hide_banner', '-i', src, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json',
                      '-f', 'null', '-'], capture_output=True, text=True).stderr
found = re.search(r'\{[^{}]*"input_i"[^{}]*\}', err)
if not found:
    sys.exit(f'loudnorm measure failed (does {src} have audio?)\n{err[-600:]}')
m = json.loads(found.group(0))

# pass 2: linear gain to target, then encode
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=44100")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-c:v', 'libx264', '-profile:v', 'high', '-crf', '18',
                '-preset', 'slow', '-pix_fmt', 'yuv420p', '-r', '30', '-af', af, '-c:a', 'aac', '-b:a', '192k',
                '-ac', '2', '-movflags', '+faststart', dst], check=True)

# checks
probe = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries',
                        'stream=width,height,r_frame_rate,nb_frames:format=duration', '-of', 'compact', dst],
                       capture_output=True, text=True).stdout.strip().replace('\n', ' ')
meter = subprocess.run(['ffmpeg', '-i', dst, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
summary = meter[meter.rfind('Summary:'):]
lufs = re.search(r'I:\s+(-?[\d.]+) LUFS', summary)
peak = re.search(r'Peak:\s+(-?[\d.]+) dBFS', summary)
print(probe)
print(f"loudness {lufs.group(1) if lufs else '?'} LUFS, true peak {peak.group(1) if peak else '?'} dBFS -> {dst}")
