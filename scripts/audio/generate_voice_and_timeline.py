"""Synthesize the approved script and write sample-accurate 30 fps beat metadata."""

from __future__ import annotations

import asyncio
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfiltfilt

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "src" / "data"
AUDIO = ROOT / "public" / "audio"
FPS = 30
RATE = 48_000
SCENE_STARTS = [0, 10, 20, 28, 40, 48, 58, 66, 76, 86, 98, 106, 118, 128, 138, 148, 160]
VOICE = "Microsoft An (vi-VN, Windows System.Speech)"
SFX_EVENTS = [
    ("impact_01_christmas_bell", "S01", 0.00, "bell", "A distant Christmas bell rings over the frozen schoolyard."),
    ("impact_02_frost_lock", "S02", 10.10, "crack", "The ice cage locks with a crystal click."),
    ("impact_03_ice_king_reveal", "S02", 18.95, "whoosh", "A dark cold swell announces the Ice King."),
    ("impact_04_flag_rally", "S03", 20.15, "whoosh", "Hoàng Trang's flag snaps into the wind."),
    ("impact_05_gate_breach", "S04", 28.05, "boom", "The first squad strikes the fortress gate."),
    ("impact_06_punch_breaks_wall", "S05", 41.30, "icebreak", "Mạnh Quân's punch shatters the ice wall."),
    ("impact_07_hailfall", "S06", 48.05, "shower", "A sharp ice-spike volley falls onto the bridge."),
    ("impact_08_aegis_lock", "S06", 53.80, "shield", "The second squad's shield closes."),
    ("impact_09_mirror_return", "S07", 58.10, "shield", "Quỳnh Châu's mirror sends the volley back."),
    ("impact_10_bridge_shear", "S08", 66.00, "icebreak", "The bridge snaps and drops away."),
    ("impact_11_rise_to_cage", "S08", 72.45, "whoosh", "The third squad surges upward through the blizzard."),
    ("impact_12_chain_cut", "S09", 76.30, "slash", "The crystal chain is cut in a single stroke."),
    ("impact_13_four_light_strands", "S09", 82.90, "sparkle", "Four luminous strands appear beneath the cage."),
    ("impact_14_clockwork_unlock", "S10", 86.10, "gears", "The clock mechanism begins to turn."),
    ("impact_15_final_pillar", "S11", 94.10, "icebreak", "The last frozen pillar breaks."),
    ("impact_16_clock_bell_windup", "S11", 96.15, "bell", "The hour bell gathers its first overtones."),
    ("impact_17_ice_king_strike", "S12", 98.05, "boom", "The Ice King strikes the schoolyard."),
    ("impact_18_class_falls", "S12", 102.65, "snow", "The class falls into the snow."),
    ("impact_19_teacher_knock_01", "S13", 119.15, "knock", "Cô Mai taps the cage."),
    ("impact_20_teacher_knock_02", "S13", 120.35, "knock", "Cô Mai taps the cage again."),
    ("impact_21_teacher_knock_03", "S13", 121.55, "knock", "Cô Mai's final steady tap."),
    ("impact_22_shared_reply", "S14", 128.00, "aurora", "Thirty-seven voices answer as one."),
    ("impact_23_ice_king_breaks", "S14", 131.60, "icebreak", "The Ice King's armor splinters."),
    ("impact_24_ice_king_dissolves", "S14", 135.60, "shower", "The Ice King dissolves into snow."),
    ("impact_25_cage_shatters", "S15", 138.12, "icebreak", "The crystal cage bursts open."),
    ("impact_26_catch_cue", "S15", 144.30, "whoosh", "A soft rising catch as the class brings Cô Mai home."),
    ("impact_27_christmas_bells_return", "S16", 148.10, "bellbright", "Warm Christmas bells return over Đình Lập."),
    ("impact_28_roll_call_finale", "S16", 154.10, "warmchime", "A small golden chime answers the class's final roll call."),
]


def frames(seconds: float) -> int:
    return int(round(seconds * FPS))


def spoken_text(text: str) -> str:
    # Spell out the classroom code as its real spoken Vietnamese pronunciation.
    return re.sub(r"11A1", "Mười một A một", text)


def decode_mp3(path: Path) -> np.ndarray:
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        try:
            import imageio_ffmpeg

            ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
        except ImportError as exc:
            raise RuntimeError("Install imageio-ffmpeg for local MP3 decoding") from exc
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        wav_path = Path(tmp.name)
    try:
        subprocess.run(
            [ffmpeg, "-nostdin", "-v", "error", "-y", "-i", str(path), "-ac", "1", "-ar", str(RATE), "-c:a", "pcm_f32le", str(wav_path)],
            check=True,
        )
        audio, rate = sf.read(wav_path, dtype="float32", always_2d=False)
        if rate != RATE:
            raise RuntimeError(f"Unexpected decoded TTS rate {rate}")
        return audio
    finally:
        wav_path.unlink(missing_ok=True)


async def main() -> None:
    script = json.loads((DATA / "script.json").read_text(encoding="utf-8"))
    if len(script["scenes"]) != 16:
        raise ValueError("The script must contain exactly S01–S16")

    with tempfile.TemporaryDirectory(prefix="11a1-tts-") as temp_name:
        temp = Path(temp_name)
        line_jobs = []
        for scene in script["scenes"]:
            for line_index, line in enumerate(scene["lines"], 1):
                line_jobs.append((scene["id"], line_index, line, spoken_text(line)))

        clips: dict[tuple[str, int], np.ndarray] = {}
        clips_dir = temp / "clips"
        powershell = shutil.which("pwsh.exe") or shutil.which("pwsh") or shutil.which("powershell.exe") or shutil.which("powershell")
        if not powershell:
            raise RuntimeError("Windows PowerShell with System.Speech and the vi-VN voice is required to synthesize narration")
        script_path = Path(__file__).with_name("synthesize-lines.ps1")
        for sapi_rate in (0, 2, 4, 6):
            subprocess.run(
                [powershell, "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(script_path), "-ScriptFile", str(DATA / "script.json"), "-OutputDirectory", str(clips_dir), "-Rate", str(sapi_rate)],
                check=True,
            )
            for scene_id, line_no, _, _ in line_jobs:
                clip_file = clips_dir / f"{scene_id}-L{line_no}.wav"
                clip, source_rate = sf.read(clip_file, dtype="float32", always_2d=False)
                if clip.ndim != 1:
                    clip = clip.mean(axis=1)
                if source_rate != RATE:
                    from scipy.signal import resample_poly

                    clip = resample_poly(clip, RATE, source_rate).astype(np.float32)
                clips[(scene_id, line_no)] = clip
            fits = True
            for scene in script["scenes"]:
                i = int(scene["id"][1:]) - 1
                duration = SCENE_STARTS[i + 1] - SCENE_STARTS[i]
                ids = [(scene["id"], n) for n in range(1, len(scene["lines"]) + 1)]
                voice_len = sum(len(clips[k]) / RATE for k in ids) + 0.30 * (len(ids) - 1)
                room = duration - (0.40 if i == 13 else 0.70)
                if voice_len > room + 1e-3:
                    fits = False
            if fits:
                break
        else:
            raise RuntimeError("Could not fit Windows Speech narration into the scene windows after four pacing attempts")

        voice = np.zeros((160 * RATE, 2), dtype=np.float32)
        scene_meta = []
        total_line_seconds = 0.0
        current_line = {(sid, n): speech for sid, n, _, speech in line_jobs}
        for idx, scene in enumerate(script["scenes"]):
            scene_start, scene_end = SCENE_STARTS[idx : idx + 2]
            line_cursor = scene_start + (0.0 if scene["id"] == "S14" else (0.32 if scene["id"] == "S01" else 0.40))
            lines = []
            for line_no, original_line in enumerate(scene["lines"], 1):
                clip = clips[(scene["id"], line_no)]
                clip_len = len(clip) / RATE
                end = line_cursor + clip_len
                if end > scene_end - (1.05 if scene["id"] == "S13" else 0.24):
                    raise RuntimeError(f"Line {scene['id']}/{line_no} extends past its scene")
                start_frame = frames(line_cursor)
                end_frame = frames(end)
                # A subtle natural room tail keeps the clean voice legible without music.
                mono = np.concatenate((clip, np.zeros(int(RATE * 0.08), np.float32)))
                mono = sosfiltfilt(butter(2, [75, 12000], btype="bandpass", fs=RATE, output="sos"), mono).astype(np.float32)
                sample_start = int(round(line_cursor * RATE))
                sample_end = min(sample_start + len(mono), len(voice))
                mono = mono[: sample_end - sample_start]
                voice[sample_start:sample_end, 0] += mono * np.float32(0.97)
                voice[sample_start:sample_end, 1] += mono * np.float32(0.95)
                spoken = current_line[(scene["id"], line_no)]
                line_record = {
                    "line": line_no,
                    "text": original_line,
                    "spokenText": spoken,
                    "startSeconds": round(line_cursor, 3),
                    "endSeconds": round(end, 3),
                    "startFrame": start_frame,
                    "endFrameExclusive": end_frame,
                }
                lines.append(line_record)
                total_line_seconds += clip_len
                line_cursor = end + 0.30
            image_file = f"scenes/{scene['id']}.png"
            scene_meta.append(
                {
                    "id": scene["id"],
                    "title": scene["title"],
                    "startSeconds": scene_start,
                    "endSeconds": scene_end,
                    "startFrame": frames(scene_start),
                    "endFrameExclusive": frames(scene_end),
                    "image": image_file,
                    "lineTimestamps": lines,
                }
            )

        peak = float(np.max(np.abs(voice)))
        if peak > 0.98:
            voice *= np.float32(0.98 / peak)
        voice_peak = float(np.max(np.abs(voice)))
        AUDIO.mkdir(parents=True, exist_ok=True)
        sf.write(AUDIO / "voice.wav", voice, RATE, subtype="PCM_16")

    # Add a restrained stereo effect bed with bespoke, source-independent synthesised sounds.
    sfx = np.zeros((160 * RATE, 2), dtype=np.float32)
    rng = np.random.default_rng(20261226)
    sfx_records = []
    for event_id, scene_id, start, kind, label in SFX_EVENTS:
        if start >= 127.0 and start < 128.0:
            raise RuntimeError("The suspense interval must remain free of impacts")
        duration = {
            "knock": 0.45, "sparkle": 0.9, "slash": 0.75, "bell": 2.2,
            "bellbright": 3.3, "warmchime": 1.8, "whoosh": 1.4, "gears": 1.8,
            "shower": 1.7, "snow": 1.1, "boom": 1.6, "icebreak": 1.5,
            "shield": 0.8, "aurora": 3.0,
        }.get(kind, 1.0)
        count = int(round(duration * RATE))
        t = np.arange(count, dtype=np.float64) / RATE
        env = np.sin(np.pi * np.minimum(t / duration, 1.0)) ** 1.5
        env *= np.exp(-1.8 * t / duration)
        if kind in ("bell", "bellbright", "warmchime", "sparkle", "aurora"):
            base = 440.0 if kind == "warmchime" else 590.0
            if kind == "aurora":
                base = 523.25
            if kind == "bellbright":
                base = 784.0
            wave = np.zeros(count, np.float64)
            for partial, mult in enumerate((1.0, 2.76, 5.4, 8.95), 1):
                wave += np.sin(2 * np.pi * base * mult * t + partial * 0.39) * (0.65 / partial)
            wave *= env
            amp = 0.16 if kind == "bell" else 0.22
            if kind == "aurora":
                # A clear ascending major chord crowns the class' shared response.
                wave *= 0.45
                for f in (523.25, 659.25, 783.99, 1046.5):
                    wave += 0.20 * np.sin(2 * np.pi * f * t) * np.exp(-2.9 * t / duration)
                amp = 0.26
        elif kind == "knock":
            carrier = np.sin(2 * np.pi * (132 * t - 23 * t * t) + 0.2)
            wave = (carrier + 0.35 * rng.standard_normal(count)) * np.exp(-20 * t)
            amp = 0.37
        elif kind in ("boom", "icebreak", "shield"):
            f0 = 76 if kind != "shield" else 365
            sweep = f0 * np.exp(-t * (3.2 if kind != "shield" else 2.4))
            phase = 2 * np.pi * np.cumsum(sweep) / RATE
            transient = np.exp(-29 * t) * 0.70 * rng.standard_normal(count)
            crystal = 0.28 * np.sin(2 * np.pi * 1720 * t) * np.exp(-4.4 * t)
            wave = (np.sin(phase) * env + transient + crystal) * np.exp(-1.6 * t)
            amp = 0.39 if kind != "shield" else 0.30
        elif kind in ("whoosh", "shower", "snow", "slash"):
            noise = rng.standard_normal(count)
            low_sos = butter(2, 900, btype="lowpass", fs=RATE, output="sos")
            smooth_noise = sosfiltfilt(low_sos, noise)
            if kind == "slash":
                sweep = np.exp(-t * 2.7) * np.sin(2 * np.pi * (900 * t - 180 * t * t))
                wave = smooth_noise * env + sweep * np.exp(-3.4 * t)
                amp = 0.22
            else:
                wave = smooth_noise * env
                amp = 0.19 if kind == "snow" else 0.18
        else:
            # Mechanism clanks with a pitched gear undertone and dry ticking.
            gate = np.sin(2 * np.pi * (7.1 * t + 2.2 * t * t))
            wave = env * (0.45 * np.sin(2 * np.pi * 94 * t) + 0.19 * gate + 0.22 * rng.standard_normal(count))
            amp = 0.24

        wave = wave.astype(np.float32)
        if kind == "aurora":
            amp = 0.24
        left = max(0, int(round(start * RATE)))
        right = min(len(sfx), left + count)
        wave = wave[: right - left]
        # Gentle stereo movement alternates focus across the full-width frame.
        pan = 0.62 if int(scene_id[1:]) % 2 == 1 else 0.38
        sfx[left:right, 0] += wave * np.float32(amp * math.sqrt(1 - pan))
        sfx[left:right, 1] += wave * np.float32(amp * math.sqrt(pan))
        sfx_records.append(
            {"id": event_id, "sceneId": scene_id, "timeSeconds": start, "frame": frames(start), "kind": kind, "description": label}
        )

    sfx_peak = float(np.max(np.abs(sfx)))
    if sfx_peak > 0.90:
        sfx *= np.float32(0.90 / sfx_peak)
        sfx_peak = float(np.max(np.abs(sfx)))
    sf.write(AUDIO / "sfx.wav", sfx, RATE, subtype="PCM_16")

    word_count = sum(len(re.findall(r"\S+", line)) for s in script["scenes"] for line in s["lines"])
    word_count += 3  # 11A1 is spoken as four separate Vietnamese words.
    timeline = {
        "title": script["title"],
        "language": script["language"],
        "fps": FPS,
        "durationSeconds": 160,
        "durationInFrames": 160 * FPS,
        "scriptWordCount": word_count,
        "voice": {"file": "audio/voice.wav", "durationSeconds": 160, "sampleRateHz": RATE, "samples": 160 * RATE, "voice": VOICE, "spokenSceneSeconds": round(total_line_seconds, 3), "peakDbfs": round(20 * math.log10(max(voice_peak, 1e-8)), 2)},
        "music": {"file": "audio/music.wav", "durationSeconds": 160, "sampleRateHz": RATE, "samples": 160 * RATE, "silentWindows": [{"startSeconds": 127, "endSeconds": 128, "startSample": 127 * RATE, "endSampleExclusive": 128 * RATE}]},
        "sfx": {"file": "audio/sfx.wav", "durationSeconds": 160, "sampleRateHz": RATE, "samples": 160 * RATE, "peakDbfs": round(20 * math.log10(max(sfx_peak, 1e-8)), 2), "events": sfx_records},
        "scenes": scene_meta,
        "impactBeats": sfx_records,
    }
    (DATA / "beats.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"voice={VOICE} samples={len(voice)} rate={RATE} words={word_count} spoken={total_line_seconds:.1f}s peak={20 * math.log10(max(voice_peak, 1e-8)):.1f} dBFS")
    print(f"sfx samples={len(sfx)} events={len(sfx_records)} peak={20 * math.log10(max(sfx_peak, 1e-8)):.1f} dBFS")
    print(f"beats={DATA / 'beats.json'} silent_music_drop=127-128 seconds")


if __name__ == "__main__":
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())
    asyncio.run(main())
