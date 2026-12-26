# Class 11A1 render guide

The H2VD V3 episode in `kit/projects/03-dai-chien-bang-vuong` runs for 180 seconds. Its 9,000 frames cover 36 shots at 50 fps. The Linux renderer uses Mesa EGL, Python 3.12, Node 24, FFmpeg, NumPy 2.5.5 and Pillow 13.0.0. Voice recordings are already included in the episode. Building either version requires no online TTS service.

## Prepare a reviewed snapshot

Use an isolated working copy. Leave the original local branch, index, and pre-existing deletions alone. Check the GitHub CLI account, repository, remote URL, current branch SHA, existing releases and queued runs. The only publication target is `https://github.com/Exotic08/onlyrendervideo.git`. The repository and releases are public. Use the approved tag and branch, and preserve pre-existing history and releases unless their replacement is explicitly authorized.

- Map `render/workflow.yml` to `.github/workflows/render-remotion.yml` in the snapshot. Include `render/matrix.py`, `render/range.py` and `render/delivery.py`.
- Include the kit scripts, `src`, fonts with licenses, requirements, package manifest and lockfile. Include the episode's code, data, 01–05 materials, audio notes, and all 36 numbered WAV files in `voice/`.
- Inspect the complete staged file list, sizes and contents. Exclude demo projects, `.env*`, secrets, credentials, caches, generated outputs, dependencies, local tools and unrelated history. Stop before pushing any file above 100 MB.
- Confirm that the same workflow filename is registered on the default branch before dispatching an approved branch ref. Use GitHub CLI for releases and workflow runs. Do not use Actions artifacts.

## Stage A · review

Run the following from an approved snapshot after verifying the destination and job count. Replace the ref, tag and number of workers with the approved values. The workflow accepts `noel-11a1-v3` and lowercase suffixes such as `noel-11a1-v3-qa2`.

```bash
REPO=Exotic08/onlyrendervideo
TAG=noel-11a1-v3
REF=$(git branch --show-current)
JOBS=12
gh workflow run render-remotion.yml --repo "$REPO" --ref "$REF" -f mode=qa -f jobs="$JOBS" -f height=1080 -f tag="$TAG"
gh run list --repo "$REPO" --workflow render-remotion.yml --branch "$REF" --limit 3
```

Identify the run with the dispatched SHA and workflow. Watch that ID through completion, then download its exact archive into a fresh directory.

```bash
gh run watch "$RUN" --repo "$REPO" --exit-status
gh release download "$TAG" --repo "$REPO" -p "qa-$RUN.zip" -D "out/qa-$RUN"
```

The QA job runs the kit doctor and `sheet --all`, renders 75 frames at 30.80–32.30 s, and compares four raw RGBA frames rendered both serially and across the first matrix split. It checks waveform alignment and reports decoded loudness and true peak. The archive includes `sheet_*.jpg`, `motion.mp4`, `voiced.m4a`, `subtitles.srt`, `transcript.txt` and `qa.json`. The manifest records the SHA, frame range and each sheet's exact size.

Check every image size again before viewing. The workflow enforces a strict 850,000-byte transfer ceiling. Review all 36 shots, motion at normal and quarter speed, voice sync and cue readability before dispatching the full run. The workflow rejects a release pointing at a different SHA. After a correction, use a fresh approved tag and repeat Stage A on the updated snapshot.

## Stage B · release

```bash
gh workflow run render-remotion.yml --repo "$REPO" --ref "$REF" -f mode=full -f jobs="$JOBS" -f height=1080 -f tag="$TAG"
```

The full job requires a QA zip on the same tagged SHA. Select 720 only for an approved fallback. Each of 1–20 workers receives a half-open frame range from `matrix.py`. Each span contains at most 120 absolute frames. The range adapter checks the camera, Mesa, compositor and encoder processes, then verifies every H.264 span and part. Verification checks frame count, 50 fps timestamps, dimensions, duration, yuv420p, stream layout and the 1/12800 time base.

The merge job downloads only this run's parts, rejects unexpected files, and concatenates in numeric order without video re-encoding. It runs the kit voice sync, per-cue PCM comparison, one continuous audio mix, and the kit audit on both versions. After confirming the release assets, it deletes only the temporary parts for this run. Use the full run ID for the following commands.

```bash
gh run watch "$RUN" --repo "$REPO" --exit-status
gh release download "$TAG" --repo "$REPO" -D "out/$RUN" -p 'dai-chien-bang-vuong*.mp4' -p '*.srt' -p 'thumbnail*' -p audit.txt -p SHA256SUMS
(cd "out/$RUN" && sha256sum --check SHA256SUMS)
```

Check the downloaded MP4s and subtitles against `audit.txt`. Verify the cover sizes again before viewing. If a run fails, capture `gh run view "$RUN" --repo "$REPO" --log-failed`, inspect on-release parts and the failing step, and record the cause in the project progress file before a targeted retry. Limit retries to three per failing command or workflow. Never treat a started run as a verified release.
