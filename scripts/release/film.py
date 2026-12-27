"""Plan, merge and independently audit the 11A1 feature from the project root."""

import argparse
import hashlib
import io
import json
import os
import re
import shutil
import subprocess
import wave
from fractions import Fraction
from pathlib import Path


FILM = "Dai-Chien-Bang-Vuong-11A1.mp4"
MASTER = Path("public/audio/master.wav")
FPS, SECONDS, JOBS, RATE = 30, 160, 20, 48000
FRAMES = FPS * SECONDS
CHUNK = FRAMES // JOBS
DROP_START, HIT = 97, 98


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def plan():
    beats = json.loads(Path("src/data/beats.json").read_text(encoding="utf-8"))
    require(beats["fps"] == FPS and beats["durationInFrames"] == FRAMES, "Timeline changed")
    require(beats["scenes"][10]["startFrame"] == HIT * FPS, "Check the S11 cue")
    with wave.open(str(MASTER), "rb") as mix:
        require(mix.getparams()[:4] == (2, 2, RATE, SECONDS * RATE), "Master must be 160 s stereo PCM16 at 48 kHz")
        mix.setpos(DROP_START * RATE)
        require(mix.readframes(RATE) == bytes(4 * RATE), "Master needs one silent second before S11")
        require(any(mix.readframes(RATE // FPS)), "Missing S11 shockwave")
    require(FRAMES % JOBS == 0, "Recalculate the last chunk")
    return {"include": [
        {"part": f"part-{n + 1:02}.mp4", "frames": f"{n * CHUNK}-{(n + 1) * CHUNK - 1}"}
        for n in range(JOBS)
    ]}


def binary(name):
    # GitHub uses distro FFmpeg. On Windows support the project's existing tools.
    executable = os.environ.get(name.upper()) or shutil.which(name)
    if executable:
        return executable
    pattern = (".venv/Lib/site-packages/imageio_ffmpeg/binaries/ffmpeg*.exe"
               if name == "ffmpeg" else "node_modules/@remotion/compositor-win*/ffprobe.exe")
    match = next(Path().glob(pattern), None)
    if not match:
        raise FileNotFoundError(f"Install {name} or set {name.upper()}")
    return str(match)


def run(name, *args):
    result = subprocess.run([binary(name), *args], capture_output=True)
    if result.returncode:
        raise RuntimeError(f"{name} exited {result.returncode}\n{result.stderr.decode(errors='replace')}")
    return result


def probe(path, *args):
    return json.loads(run("ffprobe", "-v", "error", "-of", "json", *args, path).stdout)


def check_streams(path, *, full):
    streams = probe(path, "-show_streams")["streams"]
    require(len(streams) == (2 if full else 1), f"Unexpected stream count in {path}")
    v = streams[0]
    frames = FRAMES if full else CHUNK
    require(v["codec_name"] == "h264" and v["pix_fmt"] == "yuv420p"
            and (v["width"], v["height"]) == (1920, 1080), f"Unexpected video format in {path}")
    require(Fraction(v["avg_frame_rate"]) == FPS and int(v["nb_frames"]) == frames
            and int(v["start_pts"]) == 0 and int(v["duration_ts"]) * Fraction(v["time_base"]) == frames // FPS,
            f"Wrong frame rate, origin, length or frame count in {path}")
    if full:
        a = streams[1]
        require(a["codec_name"] == "aac" and a["channels"] == 2 and int(a["sample_rate"]) == RATE,
                "Expected stereo AAC at 48 kHz")
        require(int(a["start_pts"]) == 0 and int(a["duration_ts"]) * Fraction(a["time_base"]) == SECONDS,
                "Audio does not span the complete video")
    return Fraction(v["time_base"])


def check_timestamps(path, timebase):
    # H.264 B-frames can change decode order. Assess PTS in presentation order.
    packets = probe(path, "-select_streams", "v:0", "-show_packets",
                    "-show_entries", "packet=pts,dts,flags")["packets"]
    require(len(packets) == FRAMES, "Missing or duplicate video packets")
    require(all(int(a["dts"]) < int(b["dts"]) for a, b in zip(packets, packets[1:])),
            "Decode timestamps are not increasing")
    for i, packet in enumerate(sorted(packets, key=lambda p: int(p["pts"]))):
        require(int(packet["pts"]) * timebase * FPS == i, f"Timing gap or duplicate at frame {i}")
        if i % CHUNK == 0:
            require("K" in packet["flags"], f"Missing keyframe at part boundary {i}")


def check_drop(path):
    # Decode from the start so the AAC priming edit and exact sample offsets are respected.
    window = run("ffmpeg", "-v", "error", "-xerror", "-i", path, "-map", "0:a:0",
                 "-af", f"atrim=start_sample={RATE * DROP_START}:end_sample={RATE * HIT + RATE // FPS}",
                 "-c:a", "pcm_s16le", "-f", "wav", "-").stdout
    with wave.open(io.BytesIO(window), "rb") as decoded:
        silence = decoded.readframes(RATE)
        shock = decoded.readframes(RATE // FPS)
    require(len(silence) == 4 * RATE and len(shock) == 4 * RATE // FPS, "Truncated S11 window")
    # One AAC-LC packet can smear into each edge of an otherwise digital-zero drop.
    margin = 1024 * 4
    require(not any(silence[margin:-margin]), "Unexpected audio in the drop before S11")
    require(any(shock), "Shockwave is late")
    return {"startSecond": DROP_START, "endSecond": HIT, "exactPcm16Zero": not any(silence),
            "allowedAacEdgeSamples": margin // 4, "shockwaveFrame": HIT * FPS}


def digest(path):
    with path.open("rb") as data:
        return hashlib.file_digest(data, "sha256").hexdigest()


def verify(path):
    size = path.stat().st_size
    require(0 < size < 2_000_000_000, "Invalid GitHub Release asset size")
    check_timestamps(path, check_streams(path, full=True))
    # Fail on any video or audio decode error. The loudnorm filter is measurement only.
    decoded = run("ffmpeg", "-hide_banner", "-nostats", "-xerror", "-progress", "pipe:1",
                  "-i", path, "-map", "0:v:0", "-map", "0:a:0", "-af",
                  "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-")
    counts = re.findall(rb"^frame=(\d+)", decoded.stdout, re.MULTILINE)
    require(counts and int(counts[-1]) == FRAMES, "Could not decode all video frames")
    measurement = re.search(rb'\{\s*"input_i"[^}]+\}', decoded.stderr)
    require(measurement, "No loudness measurement")
    levels = json.loads(measurement[0])
    lufs, peak = float(levels["input_i"]), float(levels["input_tp"])
    require(abs(lufs + 16) <= 0.7 and peak < -1, f"AAC measured {lufs} LUFS, {peak} dBTP")
    return {"file": path.name, "bytes": size, "sha256": digest(path),
            "video": {"codec": "H.264", "width": 1920, "height": 1080, "fps": FPS,
                      "seconds": SECONDS, "decodedFrames": FRAMES, "verifiedJoins": JOBS - 1},
            "audio": {"codec": "AAC", "channels": 2, "sampleRate": RATE, "seconds": SECONDS,
                      "integratedLUFS": lufs, "truePeakDbTP": peak, "silence": check_drop(path)}}


def merge():
    parts = Path("parts")
    names = [p["part"] for p in plan()["include"]]
    require(sorted(p.name for p in parts.glob("*.mp4")) == names, "Check the twenty downloaded parts")
    for name in names:
        check_streams(parts / name, full=False)
    manifest = parts / "order.ffconcat"
    manifest.write_text("".join(f"file '{name}'\n" for name in names), encoding="ascii")
    out = Path("out")
    out.mkdir(exist_ok=True)
    movie = out / FILM
    run("ffmpeg", "-nostdin", "-n", "-v", "error", "-xerror", "-f", "concat", "-safe", "1",
        "-i", manifest, "-i", MASTER, "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "320k", "-metadata:s:a:0", "language=vie",
        "-movflags", "+faststart", movie)
    report = verify(movie)
    audit = out / "verification.json"
    audit.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    (out / "SHA256SUMS").write_text(
        f"{report['sha256']}  {movie.name}\n{digest(audit)}  {audit.name}\n", encoding="ascii")
    return report


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("mode", choices=["plan", "merge", "verify"])
    cli.add_argument("movie", nargs="?", type=Path, default=Path("out") / FILM)
    args = cli.parse_args()
    result = {"plan": plan, "merge": merge, "verify": lambda: verify(args.movie)}[args.mode]()
    print(json.dumps(result))
