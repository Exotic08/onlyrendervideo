"""Offline GitHub matrix for custom H2VD episodes. END is exclusive."""
import argparse
import json
from pathlib import Path


def matrix(frames, jobs):
    if type(frames) is not int or frames < 1:
        raise ValueError("story.json needs a positive integer frame count")
    if type(jobs) is not int or not 1 <= jobs <= min(20, frames):
        raise ValueError("choose 1 to 20 jobs, at most one per frame")
    width, extra = divmod(frames, jobs)
    rows = []
    start = 0
    for i in range(jobs):
        end = start + width + int(i < extra)
        rows.append({"part": i + 1, "start": start, "end": end})
        start = end
    return {"include": rows}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("project", type=Path)
    parser.add_argument("jobs", type=int)
    args = parser.parse_args()
    story = json.loads((args.project / "story.json").read_text(encoding="utf-8-sig"))
    print(json.dumps(matrix(story["frames"], args.jobs), separators=(",", ":")))
