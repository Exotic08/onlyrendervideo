"""Render absolute, half-open frame intervals with the project's V3 pipeline."""
import argparse
import json
from pathlib import Path
import subprocess
import sys
from time import monotonic

ROOT = Path(__file__).resolve().parents[1]
KIT = ROOT / "kit"
sys.path.insert(0, str(KIT))
import studio
from compile import compile_scene


def load(project):
    p = Path(project).resolve()
    story = json.loads((p / "story.json").read_text(encoding="utf-8-sig"))
    studio.P, studio.S, studio.demo = p, story, False
    studio.B, studio.O = p / "build", p / "out"
    studio.validate()
    studio.B.mkdir(exist_ok=True)
    studio.O.mkdir(exist_ok=True)
    return story


def check(path, count, height):
    """Require the same H.264 format on both sides of every concat."""
    if not 0 < path.stat().st_size < 2**31:
        raise ValueError(f"Invalid release asset size {path}")
    dimensions = (height * 16 // 9, height)
    if studio.verify(path, count, sound=False) != dimensions:
        raise ValueError(f"Expected {dimensions} in {path}")
    tracks = studio.probe(path)
    if len(tracks) != 1 or tracks[0]["pix_fmt"] != "yuv420p" or tracks[0]["time_base"] != "1/12800":
        raise ValueError(f"Invalid silent stream layout {path}")
    data = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "packet=pts",
        "-of", "csv=p=0", str(path)
    ], text=True)
    if sorted(map(int, data.split())) != list(range(0, count * 256, 256)):
        raise ValueError(f"Non-contiguous 50 fps timestamps {path}")


def join(parts, output, count, height):
    files = parts[0].parent / "concat.txt"
    files.write_text("".join(f"file {f.name}\n" for f in parts), encoding="utf8")
    studio.ff("-f", "concat", "-safe", "1", "-i", files, "-map", "0:v", "-c", "copy",
              "-video_track_timescale", "12800", "-movflags", "+faststart", output)
    check(output, count, height)


def pipeline(lo, hi, encoder):
    b = studio.B
    commands = [
        ["node", b / "film.js", "cams"], [sys.executable, b / "town.py"],
        ["node", b / "film.js", "render"],
        ["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba",
         "-s", "1920x1080", "-r", "50", "-i", "pipe:0", "-an", *encoder],
    ]
    studio.pipeline(commands, dict(studio.ENV, ST=str(lo), END=str(hi)), 1200)


def split_test(mid):
    """Compare original uncompressed frames to the same frames across a split."""
    def hashes(lo, hi):
        path = studio.B / f"check-{lo}-{hi}.txt"
        pipeline(lo, hi, ["-threads", "1", "-f", "framemd5", path])
        data = [line.split(",")[-1].strip() for line in path.read_text().splitlines()
                if line and not line.startswith("#")]
        if len(data) != hi-lo:
            raise ValueError(f"Missing QA frames in {path}")
        return data

    if hashes(mid-2, mid+2) != hashes(mid-2, mid) + hashes(mid, mid+2):
        raise ValueError(f"Serial and worker frames differ at {mid}")
    print(f"Serial and split RGBA frames [{mid-2}, {mid+2}) match", flush=True)


def render(start, end, output, height=1080):
    if not 0 <= start < end <= studio.S["frames"]:
        raise ValueError(f"Out-of-bounds range [{start}, {end})")
    compile_scene(KIT, studio.P, studio.B)
    spans = studio.B / "spans"
    spans.mkdir(exist_ok=True)
    parts = []
    clock = monotonic()
    for lo in range(start, end, 120):
        hi = min(lo + 120, end)
        path = spans / f"span-{lo}-{hi}.mp4"
        scale = ["-vf", "scale=1280:720:flags=lanczos"] if height == 720 else []
        pipeline(lo, hi, [
            *scale, "-c:v", "libx264", "-threads", "2", "-preset", "veryfast",
            "-g", "50", "-crf", "15", "-pix_fmt", "yuv420p", "-video_track_timescale",
            "12800", "-movflags", "+faststart", path,
        ])
        check(path, hi-lo, height)
        parts.append(path)
        print(f"Rendered [{start}, {hi}) of [{start}, {end}) "
              f"at {(hi-start)/(monotonic()-clock):.2f} fps", flush=True)
    join(parts, output, end - start, height)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=Path)
    parser.add_argument("start", type=int)
    parser.add_argument("end", type=int)
    parser.add_argument("output", type=Path)
    parser.add_argument("--height", type=int, choices=(720, 1080), default=1080)
    args = parser.parse_args()
    load(args.project)
    render(args.start, args.end, args.output.resolve(), args.height)
