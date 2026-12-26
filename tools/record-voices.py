#!/usr/bin/env python3
"""Pre-record every line the app reads aloud in the two natural voices:
Michael (for Buddy) and Heart (for Bestie), from the open Kokoro voice model.

Steps (see tools/README-voices.md):
  1. Export the lines from the app: lines.json (a list of strings), from voiceLines() in index.html.
  2. python3 tools/record-voices.py lines.json michael      (and again with: heart)
  3. python3 tools/record-voices.py --manifest              (writes voice/manifest.json)

Each clip is saved as voice/<voice>/<id>.mp3, where <id> is the FNV-1a hash of the line's text,
the same id the app works out in clipId(). Lines already recorded are skipped, so it can be
stopped and started again, and re-running after a content change only records the new lines.

Needs: pip install kokoro-onnx soundfile, ffmpeg, and the model files kokoro-v1.0.int8.onnx and
voices-v1.0.bin (from github.com/thewh1teagle/kokoro-onnx releases) in the folder named by
KOKORO_DIR (default: the current folder).
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'voice')
VOICES = {'michael': 'am_michael', 'heart': 'af_heart'}
SPEED = 0.95          # the app's "Normal" speed; Slow and Fast change the playback rate
SKIP = re.compile(r'A\$|C\$|¥|\bR\d')   # currencies without clips: the phone voice reads these lines


def clip_id(text):
    """FNV-1a over UTF-16 code units, matching clipId() in index.html."""
    s = re.sub(r'\s+', ' ', text.strip())
    h = 0x811c9dc5
    b = s.encode('utf-16-le')
    for i in range(0, len(b), 2):
        h ^= b[i] | (b[i + 1] << 8)
        h = (h * 0x01000193) & 0xffffffff
    return format(h, '08x')


CUR = {'$': ('dollar', 'dollars', 'cent', 'cents'), '£': ('pound', 'pounds', 'penny', 'pence'),
       '€': ('euro', 'euros', 'cent', 'cents'), '₹': ('rupee', 'rupees', 'paisa', 'paise')}
AMT = re.compile(r'([$£€₹])\s?(\d[\d,]*)(?:\.(\d{1,2}))?(\s?(?:million|billion|thousand|trillion|bn|m|k)\b)?', re.I)


def spoken(text):
    """Say money the way people do: "$500" -> "500 dollars", "£1.50" -> "1 pound 50"."""
    def rep(m):
        one, many, sub1, subs = CUR[m.group(1)]
        whole, dec, big = m.group(2), m.group(3), (m.group(4) or '').strip()
        if big:
            big = {'k': 'thousand', 'm': 'million', 'bn': 'billion'}.get(big.lower(), big.lower())
            return f'{whole}{"." + dec if dec else ""} {big} {many}'
        n = int(whole.replace(',', '') or 0)
        out = f'{whole} {one if n == 1 else many}'
        if dec:
            d = int(dec.ljust(2, '0'))
            if n == 0 and d:
                return f'{d} {sub1 if d == 1 else subs}'
            if d:
                out += f' {d}' if m.group(1) in '£€₹' else f' and {d} {sub1 if d == 1 else subs}'
        return out
    return AMT.sub(rep, text)


def record(lines_file, voice):
    import numpy as np
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    d = os.environ.get('KOKORO_DIR', '.')
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = int(os.environ.get('THREADS', '2'))
    sess = ort.InferenceSession(os.path.join(d, 'kokoro-v1.0.int8.onnx'), opts, providers=['CPUExecutionProvider'])
    k = Kokoro.from_session(sess, os.path.join(d, 'voices-v1.0.bin'))
    lines = [l for l in json.load(open(lines_file, encoding='utf-8')) if l.strip() and not SKIP.search(l)]
    os.makedirs(os.path.join(OUT, voice), exist_ok=True)
    todo = [l for l in lines if not os.path.exists(os.path.join(OUT, voice, clip_id(l) + '.mp3'))]
    print(f'{voice}: {len(lines)} lines, {len(todo)} to record', flush=True)
    for i, line in enumerate(todo):
        path = os.path.join(OUT, voice, clip_id(line) + '.mp3')
        try:
            audio, sr = k.create(spoken(line), voice=VOICES[voice], speed=SPEED, lang='en-us')
        except Exception as e:  # keep going; the phone voice reads any line without a clip
            print('skip', repr(line[:60]), e, flush=True)
            continue
        pad = np.zeros(int(sr * 0.08), dtype=np.float32)
        pcm = np.concatenate([pad, audio.astype(np.float32), pad])
        tmp = path + '.part'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-',
                        '-codec:a', 'libmp3lame', '-b:a', '32k', '-ar', '24000', '-f', 'mp3', tmp],
                       input=pcm.tobytes(), check=True)
        os.replace(tmp, path)
        if i % 100 == 0:
            print(f'{voice}: {i}/{len(todo)}', flush=True)
    print(f'{voice}: done', flush=True)


def manifest():
    m = {}
    for v in VOICES:
        p = os.path.join(OUT, v)
        m[v] = sorted(f[:-4] for f in os.listdir(p) if f.endswith('.mp3')) if os.path.isdir(p) else []
    json.dump(m, open(os.path.join(OUT, 'manifest.json'), 'w'), separators=(',', ':'))
    print({v: len(ids) for v, ids in m.items()})


if __name__ == '__main__':
    if sys.argv[1:2] == ['--manifest']:
        manifest()
    else:
        record(sys.argv[1], sys.argv[2])
