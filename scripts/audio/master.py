"""Build the delivery mix from the three Wave 1 stems without re-synthesizing.

Run from the project root with the Wave 1 Python environment (NumPy, SciPy,
SoundFile and imageio-ffmpeg). The 30 fps preview and release use the same WAV.
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.ndimage import maximum_filter1d, uniform_filter1d

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "src" / "data"
AUDIO = ROOT / "public" / "audio"
SCRATCH = ROOT / ".local" / "master-check"
RATE = 48_000
SAMPLES = 160 * RATE
DROPS = ((97, 98), (127, 128))
ATTACK_GUARD = RATE // 100


def at(seconds: float) -> int:
    return round(seconds * RATE)


def read_stem(name: str) -> np.ndarray:
    with sf.SoundFile(AUDIO / f"{name}.wav") as source:
        assert (source.samplerate, source.channels, source.frames, source.subtype) == (RATE, 2, SAMPLES, "PCM_16")
        return source.read(dtype="float32")


def retime_effects(effects: np.ndarray, events: list[dict], cues: dict[str, float]) -> None:
    """Place the four misplaced S11–S12 effects under their narration."""
    spans = {"icebreak": 1.5, "bell": 2.2, "boom": 1.6, "snow": 1.1}
    clips = {}
    for event in events:
        if event["id"] in cues:
            start = at(event["timeSeconds"])
            span = slice(start, start + at(spans[event["kind"]]))
            clips[event["kind"]] = (effects[span].copy(), span, at(cues[event["id"]]))

    # The bell and strike overlap by 300 ms in the source. Recover both using
    # the inverse of Wave 1's two distinct stereo pans, preserving their tails.
    bell, bell_span, _ = clips["bell"]
    strike, strike_span, _ = clips["boom"]
    overlap = bell_span.stop - strike_span.start
    pans = np.sqrt(np.array([[0.38, 0.62], [0.62, 0.38]], dtype=np.float32))
    mono = strike[:overlap] @ np.linalg.inv(pans)
    bell[-overlap:] = mono[:, :1] * pans[0]
    strike[:overlap] = mono[:, 1:] * pans[1]

    for _, span, _ in clips.values():
        effects[span] = 0
    for clip, _, target in clips.values():
        # Keep the full ice transient on the first frame, clear of AAC pre-echo.
        if target == at(98):
            target += ATTACK_GUARD
        effects[target:target + len(clip)] += clip


def fade(length: int) -> np.ndarray:
    return np.sin(np.linspace(0, np.pi / 2, length, dtype=np.float32)) ** 2


def balance(beats: dict) -> np.ndarray:
    events = beats["sfx"]["events"]
    cues = json.loads((DATA / "master-cues.json").read_text("utf-8"))
    effects = read_stem("sfx")
    retime_effects(effects, events, cues)

    # The air and debris layers are about 14 dB softer than the attack hits.
    # These clips do not overlap and already include smooth amplitude tails.
    air = {"whoosh": 1.4, "shower": 1.7, "snow": 1.1}
    for event in events:
        if event["kind"] in air:
            start = at(cues.get(event["id"], event["timeSeconds"]))
            effects[start:start + at(air[event["kind"]])] *= 3.6

    music = read_stem("music")
    # Briefly bring the score down under each line. Wave 1 TTS clips include
    # 750 ms of trailing room, so restore the bed before the next pause.
    bed = np.ones(SAMPLES, dtype=np.float32)
    for scene in beats["scenes"]:
        for line in scene["lineTimestamps"]:
            a, b = at(line["startSeconds"]), at(line["endSeconds"] - 0.55)
            level = 0.54
            if scene["id"] == "S14" and line["line"] == 1:
                # Leave the first two frames of the brass hit exposed, then
                # make space for the short, quiet answer at 128.12 seconds.
                a += at(0.115)
                level = 0.19
                effects[at(128):b] *= 0.52
                effects[b:b + at(0.22)] *= (0.52 + 0.48 * fade(at(0.22)))[:, None]
            attack = at(0.065)
            release = at(0.36)
            bed[a - attack:a] = 1 - (1 - level) * fade(attack)
            bed[a:b] = level
            bed[b:b + release] = level + (1 - level) * fade(release)

    mix = read_stem("voice")
    mix += music * bed[:, None]
    mix += effects * 0.9
    for start, end in DROPS:
        i, j = at(start), at(end)
        # A sub-frame guard on each side absorbs AAC's overlapping windows.
        # Neither guard contains speech. Keep the clock aligned sample for sample.
        i -= at(0.025)
        mix[i - at(0.1):i] *= fade(at(0.1))[::-1, None]
        mix[i:j + ATTACK_GUARD] = 0
        if end == 128:
            mix[j + ATTACK_GUARD:j + ATTACK_GUARD + at(0.002)] *= fade(at(0.002))[:, None]
    return mix


def measure(path: Path) -> tuple[float, float]:
    executable = shutil.which("ffmpeg")
    if not executable:
        import imageio_ffmpeg
        executable = imageio_ffmpeg.get_ffmpeg_exe()
    result = subprocess.run(
        [executable, "-nostdin", "-hide_banner", "-nostats", "-i", str(path),
         "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    match = re.search(r'\{\s*"input_i"[^}]+\}', result.stderr)
    if not match:
        raise RuntimeError(result.stderr)
    stats = json.loads(match[0])
    return float(stats["input_i"]), float(stats["input_tp"])


def main() -> None:
    SCRATCH.mkdir(parents=True, exist_ok=True)
    beats = json.loads((DATA / "beats.json").read_text("utf-8"))
    mix = balance(beats)
    stage = SCRATCH / "mix.wav"
    sf.write(stage, mix, RATE, subtype="FLOAT")
    loudness, _ = measure(stage)
    # The linked limiter below costs about 0.3 LU on this film.
    mix *= 10 ** ((-15.7 - loudness) / 20)

    # Linked stereo peak control with 10 ms lookahead and a short smoothed
    # release. Filtering only the gain keeps every waveform sample in sync.
    peak = np.max(np.abs(mix), axis=1)
    envelope = maximum_filter1d(peak, at(0.06), origin=at(0.02))
    gain = 10 ** (-2.1 / 20) / np.maximum(envelope, 1e-6)
    gain = uniform_filter1d(np.minimum(gain, 1.0), at(0.015))
    master = np.rint(mix * gain[:, None] * 32767).astype(np.int16)
    for start, end in DROPS:
        assert not master[at(start):at(end)].any()
        assert np.max(np.abs(master[at(end):at(end) + RATE // 30])) > 4000

    output = AUDIO / "master.wav"
    sf.write(output, master, RATE, subtype="PCM_16")
    lufs, true_peak = measure(output)
    assert abs(lufs + 16) < 0.4 and true_peak < -1.3
    print(f"{output.name} at {lufs:.2f} LUFS, {true_peak:.2f} dBTP. Verified 97-98 s and 127-128 s drops.")


if __name__ == "__main__":
    main()
