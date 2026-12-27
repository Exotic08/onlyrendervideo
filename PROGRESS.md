# Đại Chiến Băng Vương · Class 11A1

## Release assembly

- `MainMovie11A1` plays S01–S16 at 1920 × 1080, 30 fps, for 4,800 frames. `src/scenes/Story.tsx` maps the story beats to the supplied art. S14 uses the aurora in `S16.png`, S15 uses the reunion and group photo, and S16 retains the photo and 37-name credits.
- The timeline uses only `public/audio/master.wav`. The silent pauses span 97–98 and 127–128 seconds. The four corrected master cues fall on frames 2940, 3035, 3182 and 3300. The original stem timings in `beats.json` remain available for audio production.
- All 38 Vietnamese captions follow the voice timestamps. S04, S06, S08 and S10 introduce the four squads. The two swapped cutout names are mapped by content in `Stage.tsx`.
- Local checks passed with `npm run build`, `npm run verify`, `npm run compositions`, `python scripts/release/film.py plan` and `node scripts/qa/check.mjs --out=.local/qa/release`. The safe-zone pass sampled 163 frames. A separate 170-frame check covered the caption boundaries, squad rosters, corrected impact frames and pauses.
- Review only compressed 2×2 JPEG contact sheets in a temporary QA folder. Check each file is strictly under 850,000 bytes before viewing it. Leave the original images untouched.
- The workflow dispatch creates a unique draft tag for each run and renders twenty contiguous 240-frame CPU segments. It publishes the MP4, verification report and SHA-256 checksums after the merge passes validation.

## Phase 1 · Audio and beat timeline

### Completed

- Recovered and cross-checked all 37 students, four squad memberships (10/9/9/9), and homeroom teacher Cô Mai from the workspace data and Git history.
- Bootstrapped a minimal Remotion project with a 1920 × 1080, 30 fps, 160-second composition and three separate named audio tracks.
- Preserved the GitHub Releases and FFmpeg handoff conventions from the repository's original render workflow and configured 20 contiguous parallel render jobs of 240 frames each.
- Wrote a 16-scene Vietnamese narration script (321 whitespace-delimited spoken words, including the four-word pronunciation of “11A1”), timed each line, and synthesized Vietnamese speech locally using the installed Windows Vietnamese TTS voice.
- Generated an original multi-mood score and 28 scene-synced synthesized sound effects.
- Created `src/data/beats.json` with 16 scene ranges, 38 narration-line timestamps, and all impact cues. The music is exactly silent from 127.000 through 127.999 seconds before the 128.000-second climax.
- Added `scripts/verify.mjs` to validate the roster, timing, PCM audio, silence window, impact map, and expected scene art.

## Audio durations

Each stem is stereo, 48 kHz, 16-bit PCM WAV and exactly 160.000 seconds, or 7,680,000 samples per channel.

| File | Duration | Peak |
| --- | ---: | ---: |
| `public/audio/voice.wav` | 160.000 s | −1.4 dBFS |
| `public/audio/music.wav` | 160.000 s | −7.0 dBFS |
| `public/audio/sfx.wav` | 160.000 s | −2.6 dBFS |

The independently generated stems have deliberate headroom for the final mixed master. No loudness standard measurement was made for the score. Its reported whole-file RMS estimate is −23.88 dBFS and includes the silent drop.

## Scene artwork filenames

Expected filenames for the 16 visual beats are listed below. PNGs with these names appeared in `public/scenes/` during the bootstrap and were left untouched.
- `public/scenes/S01.png`
- `public/scenes/S02.png`
- `public/scenes/S03.png`
- `public/scenes/S04.png`
- `public/scenes/S05.png`
- `public/scenes/S06.png`
- `public/scenes/S07.png`
- `public/scenes/S08.png`
- `public/scenes/S09.png`
- `public/scenes/S10.png`
- `public/scenes/S11.png`
- `public/scenes/S12.png`
- `public/scenes/S13.png`
- `public/scenes/S14.png`
- `public/scenes/S15.png`
- `public/scenes/S16.png`


## Cutouts already present

Transparent RGBA props are also present under `public/cutouts/` and remain unmodified.

- `public/cutouts/energy_shield.png`
- `public/cutouts/ice_shards.png`
- `public/cutouts/magic_circle.png`
- `public/cutouts/scarf.png`
