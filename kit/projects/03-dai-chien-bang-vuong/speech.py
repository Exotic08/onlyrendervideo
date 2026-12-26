"""Optional local voice recording pass. The render uses the resulting WAV files.

Usage: python speech.py path/to/vi_VN-vais1000-medium.onnx [--only 6 8 ...]
Dependencies: piper-tts 1.9.2, numpy and FFmpeg. See audio-notes.md.
"""
import argparse
import hashlib
import json
import re
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np


ROOT = Path(__file__).resolve().parent
RATE = 48000


def spoken(line):
    """Change typography and pronounce abbreviations without altering subtitles."""
    line = re.sub(r"\b11\s*[aA]\s*1\b", "mười một A một", line)
    line = re.sub(r"\bAI\b", "ây ai", line)
    line = line.replace("…", ", ").replace("...", ", ").replace("—", ", ")
    line = re.sub(r'[“”"«»]', "", line)
    line = re.sub(r"\s+,", ",", line)
    return " ".join(line.split())


def trim(x, rate):
    # Preserve the consonants at the boundaries. Do not remove internal pauses.
    active = np.flatnonzero(abs(x) > .004 * np.max(abs(x)))
    if not len(active):
        raise ValueError("Empty synthesis")
    lo = max(active[0] - int(.025 * rate), 0)
    hi = min(active[-1] + int(.08 * rate), len(x))
    return x[lo:hi]


def record(voice, text, length_scale, gap):
    from piper_tts import SynthesisConfig
    src = voice.config.sample_rate
    cfg = SynthesisConfig(length_scale=length_scale, noise_scale=.48,
                          noise_w_scale=.30, normalize_audio=True)
    takes = []
    for chunk in voice.synthesize(text, cfg):
        if takes:
            takes.append(np.zeros(round(gap * src), dtype=np.float32))
        takes.append(trim(chunk.audio_float_array, src))
    return np.concatenate(takes)


def master(x, src, factor):
    # Airy but soft top end. Use a very small time correction only at tight cuts.
    filters = ["highpass=f=84", "equalizer=f=260:t=q:w=1.2:g=1.0",
               "equalizer=f=7200:t=q:w=1.1:g=-2.3",
               "acompressor=threshold=0.110:ratio=2.0:attack=4:release=105:knee=4"]
    if factor > 1:
        filters.append(f"atempo={factor:.6f}")
    args = ["ffmpeg", "-v", "error", "-nostdin", "-f", "f32le", "-ac", "1",
            "-ar", str(src), "-i", "pipe:0", "-af", ",".join(filters),
            "-ar", str(RATE), "-ac", "1", "-f", "f32le", "pipe:1"]
    data = subprocess.check_output(args, input=x.astype("<f4").tobytes())
    x = np.frombuffer(data, "<f4").astype(np.float64)
    # Trim the resampler's tiny tail. Five millisecond fades prevent edge clicks.
    x = trim(x, RATE)
    ramp = np.sin(np.linspace(0, np.pi / 2, RATE // 200)) ** 2
    x[:len(ramp)] *= ramp
    x[-len(ramp):] *= ramp[::-1]
    x *= min(.73 / np.max(abs(x)), .124 / np.sqrt(np.mean(x**2)))
    return np.round(x * 32767).astype("<i2")


def create(voice, i, start, end, line):
    text = spoken(line)
    window = end - start
    # Let the quiet scenes and the final exchange breathe.
    slow = start < 10 or 125 <= start < 155 or start >= 165
    pace = 1.17 if slow else 1.06
    if line.endswith("!"):
        pace -= .04
    gap = .23 if slow else .17
    # Bring the turn, question and reply up to their onscreen cues. Rehearse
    # the short exchanges more slowly and leave space between speakers.
    pace, gap = {
        2:(1.19,.36), 4:(1.19,.49), 6:(1.1,.37), 9:(1.11,.32), 12:(1.11,.38),
        14:(1.17,.36), 19:(1.09,.21), 20:(1.20,.35), 22:(1.14,.31),
        23:(1.10,.23), 24:(1.15,.38), 25:(1.26,.63), 26:(1.29,.50),
        27:(1.11,.19), 28:(1.24,.41), 29:(1.20,.42), 30:(1.36,.62),
        31:(1.32,.45), 32:(1.16,.37), 33:(1.18,.36), 34:(1.22,.29),
        35:(1.18,.33), 36:(1.29,.43),
    }.get(i, (pace, gap))
    raw = record(voice, text, pace, gap)
    src = voice.config.sample_rate
    if len(raw) > src * (window - .025):
        # Re-record long lines slightly faster in the model before time fitting.
        pace = max(.88, pace * (window - .08) / (len(raw) / src))
        raw = record(voice, text, pace, gap)
    factor = max(1., len(raw) / src / (window - .04))
    if factor > 1.13:
        raise ValueError(f"Shorten line {i} or increase its {window:.3f}s window")
    x = master(raw, src, factor)
    if len(x) > round(window * RATE):
        raise ValueError(f"Line {i} exceeds {window:.3f}s")
    path = ROOT / "voice" / f"{i:03d}.wav"
    with wave.open(str(path), "wb") as f:
        f.setparams((1, 2, RATE, 0, "NONE", "NONE"))
        f.writeframes(x.tobytes())
    print(f"{i:03d}  {start:.2f}  {len(x)/RATE:5.3f}s / {window:.2f}s"
          f"  pace {pace:.2f}  fit {factor:.3f}  {text}", flush=True)


def verify(lines):
    # Compare the exact PCM at every cue, including the gaps between recordings.
    def read(path):
        with wave.open(str(path), "rb") as f:
            assert f.getparams()[:3] == (1, 2, RATE)
            return np.frombuffer(f.readframes(f.getnframes()), "<i2")
    master_track = read(ROOT / "timeline/voice.wav")
    meta = json.loads((ROOT / "timeline/timeline.json").read_text(encoding="utf8"))
    assert meta["mode"] == "segments" and len(meta["lines"]) == len(lines)
    last, total, rows = 0, 0, []
    assert len(master_track) == json.loads((ROOT / "story.json").read_text(encoding="utf-8-sig"))["frames"] * 960
    for i, ((start, end, text), (a, b, actual)) in enumerate(zip(lines, meta["lines"]), 1):
        path = ROOT / "voice" / f"{i:03d}.wav"
        clip = read(path)
        lo, hi = round(a * RATE), round(b * RATE)
        assert start == a and text == actual and hi <= round(end * RATE)
        assert last <= lo < hi and not master_track[last:lo].any()
        assert np.array_equal(clip, master_track[lo:hi])
        signal = clip.astype(float) / 32768
        peak = np.max(abs(signal))
        rms = np.sqrt(np.mean(signal**2))
        assert .03 < rms < .18 and .1 < peak < .8
        rows.append(dict(id=i, sha256=hashlib.sha256(path.read_bytes()).hexdigest(),
                         start=a, end=b, seconds=(hi - lo)/RATE,
                         peak_db=round(20*np.log10(peak), 2), rms_db=round(20*np.log10(rms), 2)))
        last = hi
        total += len(clip)
    assert not master_track[last:].any()
    (ROOT / "build/audio-voice.json").write_text(json.dumps(rows, indent=2), encoding="utf8")
    print(f"Aligned {len(rows)} WAVs, {total/RATE:.3f}s total, including exact PCM and silence checks.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", type=Path, nargs="?")
    parser.add_argument("--only", type=int, nargs="+")
    args = parser.parse_args()
    lines = json.loads((ROOT / "story.json").read_text(encoding="utf-8-sig"))["lines"]
    if args.model:
        from piper_tts import PiperVoice
        model = PiperVoice.load(args.model)
        (ROOT / "voice").mkdir(exist_ok=True)
        for idx, row in enumerate(lines, 1):
            if not args.only or idx in args.only:
                create(model, idx, *row)
        subprocess.run([sys.executable, ROOT.parents[1] / "studio.py", "voice",
                        ROOT, "--voice-dir", ROOT / "voice"], check=True, cwd=ROOT.parents[1])
    verify(lines)
