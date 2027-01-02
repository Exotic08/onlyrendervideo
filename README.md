# Nhớ mãi trường THPT Đình Lập

**Nắng còn ở lại** — an original 1920×1080 school-memory music film, 30fps, 8,518 frames, approximately 4:44.

Built from the user's actual school walkthrough and matching MP3. The film opens a school memory album into living campus architecture, cyanotype photographic exposures and sunlit paper. It includes 21 authored scenes, 32 extracted photographs, eight clean footage extracts, a locally hosted Vietnamese type system and caption-grounded lyric timing.

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run typecheck
npm run lint
npm run dev
npm run render
```

Composition ID: `THPTDINHLAP`. Main entry: `src/index.ts`. Timeline: `src/timeline.ts`. Shared visual rules: `src/core/DesignContract.ts`.

## Sources and editorial treatment

The source MP4 and MP3 in `scr/` are preserved untouched and are excluded from Git. Only cropped, muted footage and extracted stills are used for picture. Source black bars and burned karaoke are removed by a clean 1916×700 crop. Source audio receives a separate, uniform -1.5dB gain render copy to provide true-peak headroom; there is no new music, remix, time stretch or added sound effect.

Lyric text comes exclusively from captions in the supplied video, checked against the supplied audio. Free ASR text was rejected. Word timing uses known-text cross-attention DTW, documented onset calibration and 30fps monotonic bounds; it is not a promise of phoneme-level manual alignment. Nonlexical vocalises are deliberately left without invented words. All scene transitions use absolute frame anchors.

Fonts: Cormorant Garamond and Be Vietnam Pro under the SIL Open Font License, fully self-hosted with Vietnamese glyph verification. Paper/light/grain textures are original deterministic procedural assets. School images are authentic supplied footage, without generated school photographs or unrelated stock campuses. Full asset provenance and hashes: `public/assets/MANIFEST.json`.

The school founding and 50-year dates (1976–2026) were verified against its [official anniversary article](https://thptdinhlap.langson.edu.vn/bai-viet/thpt-inh-lap-50-nam-hoi-ngo-tu-hao-va-tiep-noi).

## Render and QA

The GitHub workflow renders 15 contiguous frame ranges, transfers chunks through GitHub Releases, concatenates H264 losslessly and muxes the master into stereo AAC 320kbps. It verifies 8,518 frames, 1920×1080/yuv420p, stereo AAC at 48kHz and emits SHA-256.

Local production checkpoints, evidence, limitations and exact resumption steps are maintained in `PROGRESS.md`. Rendered deliverables are in `out/`. The original input media remains in `scr/`.
