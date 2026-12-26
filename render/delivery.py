"""Package a measured QA preview or verify and deliver a matrix render."""
import argparse
import io
import json
import os
from pathlib import Path
import subprocess as sp
import sys
from types import SimpleNamespace
import zipfile

from PIL import Image
from matrix import matrix
import range as v3
import studio

IMAGE_LIMIT = 850_000


def compress(path):
    """Enforce the image cap before any QA file is transferred."""
    if path.stat().st_size >= IMAGE_LIMIT:
        with Image.open(path) as src:
            image = src.convert("RGB")
        png = path.suffix.lower() == ".png"
        for choice in ([256, 128, 64, 32, 16, 8, 4] if png else [92, 88, 85, 80, 72, 60, 45, 35, 25, 15]):
            buf = io.BytesIO()
            if png:
                paletted = image.quantize(choice, dither=Image.Dither.NONE)
                bits = 2 if choice <= 4 else 4 if choice <= 16 else 8
                paletted.save(buf, "PNG", optimize=True, bits=bits)
            else:
                image.save(buf, "JPEG", quality=choice, optimize=True)
            if buf.tell() < IMAGE_LIMIT:
                path.write_bytes(buf.getvalue())
                break
    size = path.stat().st_size
    if not 0 < size < IMAGE_LIMIT:
        raise ValueError(f"{path.name} exceeds the transfer limit ({size} bytes)")
    with Image.open(path) as image:
        image.verify()
    print(f"{path.name}  {size} bytes")
    return size


def audio_report(path):
    """Measure the decoded AAC track with fourfold oversampling for true peak."""
    proc = sp.run([
        "ffmpeg", "-nostdin", "-i", path, "-vn", "-af",
        "loudnorm=I=-16:LRA=7:TP=-1.5:print_format=json", "-f", "null", "-"
    ], stderr=sp.PIPE, text=True, check=True)
    stats, _ = json.JSONDecoder().raw_decode(proc.stderr[proc.stderr.rindex("{"):])
    loudness, peak = float(stats["input_i"]), float(stats["input_tp"])
    if not -35 < loudness < -8 or not -30 < peak < 0:
        raise ValueError(f"Unexpected audio levels in {path.name}: {stats}")
    print(f"{path.name}  {loudness} LUFS  {peak} dBTP")


def sync_voice():
    p = studio.P
    studio.run(sys.executable, v3.KIT / "studio.py", "voice", p, "--voice-dir", p / "voice")
    if (p / "speech.py").is_file():
        studio.run(sys.executable, p / "speech.py")
    plan = json.loads((p / "timeline/timeline.json").read_text(encoding="utf8"))
    if plan["mode"] != "segments" or len(plan["lines"]) != len(studio.S["lines"]):
        raise ValueError("Missing per-line audio")
    for (a, b, text), (start, _, line) in zip(plan["lines"], studio.S["lines"]):
        if text != line or start != a or b <= a:
            raise ValueError(f"Voice mismatch at {a} s")
    print(f"Aligned {len(plan['lines'])} narration segments")


def qa(run, jobs, height):
    p, b, s = studio.P, studio.B, studio.S
    studio.run(sys.executable, v3.KIT / "studio.py", "sheet", p, "--all")
    sheets = sorted((b / "sheets").glob("sheet_*.jpg"))
    if len(sheets) < (len(s["shots"])+11)//12:
        raise ValueError("Incomplete contact sheets")
    images = {item.name: compress(item) for item in sheets}
    for folder in (b / "frames", studio.O):
        for item in folder.iterdir():
            if item.suffix in (".jpg", ".png"):
                compress(item)
    sync_voice()
    # Use the kit's unmodified mix and preview path on the selected absolute
    # interval. Trim the already mastered full audio, preserving the exact mix.
    count = s["frames"]
    lo = min(1540, max(0, count-75))
    hi = min(lo+75, count)
    clip = b / "motion-silent.mp4"
    v3.render(lo, hi, clip, height)
    mid = matrix(count, jobs)["include"][0]["end"]
    if count >= 4:
        v3.split_test(mid if 2 <= mid <= count-2 else (hi+lo)//2)
    studio.A = SimpleNamespace(action="preview")
    # studio.sound also muxes a clip starting from time zero. For the preview
    # make a temporary slate to route the full masters through that API.
    slate = b / "audio-clock.mp4"
    studio.ff("-f", "lavfi", "-i", "color=s=16x16:r=50", "-frames:v", str(count),
              "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p", slate)
    studio.sound(count, slate)
    audio_report(b / "voiced.m4a")
    video = b / "motion.mp4"
    studio.ff("-i", clip, "-ss", str(lo/50), "-i", b / "voiced.m4a", "-map", "0:v:0",
              "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-t",
              str((hi-lo)/50), "-movflags", "+faststart", video)
    studio.verify(video, hi-lo)
    manifest = dict(run=run, sha=os.getenv("GITHUB_SHA"), frames=count, fps=50, shots=len(s["shots"]),
                    preview_frames=[lo, hi], image_bytes=images)
    with zipfile.ZipFile(f"qa-{run}.zip", "w", zipfile.ZIP_STORED) as z:
        for path in [*sheets, video, b / "voiced.m4a", p / "timeline/subtitles.srt",
                     p / "timeline/transcript.txt"]:
            z.write(path, path.name)
        z.writestr("qa.json", json.dumps(manifest, indent=2))
    print(json.dumps(manifest), flush=True)


def merge(run, jobs, height):
    p, b, s, out = studio.P, studio.B, studio.S, studio.O
    parts = Path("parts").resolve()
    rows = matrix(s["frames"], jobs)["include"]
    paths = [parts / f"part-{run}-{row['part']}.mp4" for row in rows]
    if set(parts.iterdir()) != set(paths):
        raise ValueError(f"Expected exactly {jobs} parts for run {run}")
    for path, row in zip(paths, rows):
        v3.check(path, row["end"] - row["start"], height)
    v3.join(paths, b / "video_silent.mp4", s["frames"], height)
    sync_voice()
    studio.run(sys.executable, v3.KIT / "studio.py", "mix", p)
    for img in [out / "thumbnail.png", out / "thumbnail_1280.jpg"]:
        compress(img)
    slug = s["slug"]
    srt = out / (slug + ".srt")
    if srt.read_bytes() != (p / "timeline/subtitles.srt").read_bytes():
        raise ValueError("Released subtitles differ from the measured voice timeline")
    if not (out / (slug + ".mp4")).exists():
        raise FileNotFoundError("Missing Vietnamese narration")
    studio.run(sys.executable, v3.KIT / "audit.py", p)
    for filename in [slug + ".mp4", slug + "-khong-loi.mp4"]:
        if (out / filename).stat().st_size >= 2**31:
            raise ValueError(f"Release size violation {filename}")
        audio_report(out / filename)
    print(f"Verified {s['frames']} frames, 50 fps, {height}p, {jobs} parts, "
          f"run {run}, commit {os.getenv('GITHUB_SHA')}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("mode", choices=("qa", "merge"))
    ap.add_argument("project", type=Path)
    ap.add_argument("run", type=int)
    ap.add_argument("jobs", type=int, choices=range(1, 21))
    ap.add_argument("height", type=int, choices=(1080, 720))
    a = ap.parse_args()
    v3.load(a.project)
    (qa if a.mode == "qa" else merge)(a.run, a.jobs, a.height)
