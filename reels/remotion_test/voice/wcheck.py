# no-prompt Whisper word check: python wcheck.py <audio/video>
import sys, subprocess, numpy as np
from faster_whisper import WhisperModel
pcm = subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True,check=True).stdout
m = WhisperModel('small.en', device='cpu', compute_type='int8')
segs, _ = m.transcribe(np.frombuffer(pcm, np.float32), word_timestamps=True)
for g in segs:
    print(' '.join(f'{w.word.strip()}@{w.start:.2f}-{w.end:.2f}({w.probability:.2f})' for w in g.words))
