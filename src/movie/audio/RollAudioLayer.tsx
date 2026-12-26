import {Html5Audio, Sequence, staticFile} from 'remotion';
import {students} from '../data';
import {CLIFF_FRAMES} from '../rollTimeline';
import {normalPace, readingPace, WIPE_FRAMES, type RollPace} from '../readingPace';
import {buildRollAudioMap} from './rollAudioMap';

export const rollAudioMap = buildRollAudioMap(students);
const cue = (name: string, from: number, frames: number, gain: number, rate = 1) => (
  <Sequence key={`${name}-${from}`} from={from} durationInFrames={frames} layout="none">
    <Html5Audio src={staticFile(`sfx/${name}.wav`)} volume={gain} playbackRate={rate} />
  </Sequence>
);

// All audio stays on the output clock. Only cue positions change.
function audioFor(pace: RollPace) {
  const {beats, teacherStart, freezeStart} = pace;
  const hits = beats.flatMap((b) => {
    if (b.kind === 'banner')
      return [
        cue('whoosh', b.from, 50, 0.27, 1.04 + b.team.teamId * 0.05),
        cue('christmas_bell', b.from + 6, 43, 0.28),
      ];
    const hit = rollAudioMap[b.student.entranceAnimation.id];
    if (!hit) throw Error('Missing entrance audio for ' + b.student.id);
    const at = b.from + hit.offset;
    const wipe = b.from + b.duration - WIPE_FRAMES;
    return [
      cue(hit.primary, at, Math.min(50, b.from + 62 - at), hit.gain, hit.rate),
      hit.secondary
        ? cue(hit.secondary, at + 2, Math.min(44, b.from + 60 - at), hit.gain * 0.56, hit.rate * 0.97)
        : null,
      cue('roll/rush', wipe, WIPE_FRAMES, 0.093 + (b.index % 3) * 0.01, 1.79 + 0.035 * (b.index % 5)),
    ];
  });
  const loop = 210;
  return (
    <>
      {Array.from({length: Math.ceil(freezeStart / loop)}, (_, i) => {
        const from = loop * i;
        return (
          <Sequence
            key={from}
            from={from}
            durationInFrames={Math.min(loop, freezeStart - from)}
            layout="none"
          >
            <Html5Audio
              src={staticFile('sfx/winter_box.wav')}
              volume={(f) => 0.15 - 0.084 * Math.min(1, Math.max(0, (from + f - teacherStart) / 10))}
            />
          </Sequence>
        );
      })}
      {cue('christmas_bell', 0, 44, 0.22)}
      {cue('whoosh', 5, 50, 0.18, 1.14)}
      {hits}
      {cue('star_sparkle_2', teacherStart + 5, 41, 0.28, 0.86)}
      {cue('christmas_bell', teacherStart + 19, 57, 0.19, 0.79)}
      {cue('roll/ice_freeze_shatter', freezeStart, CLIFF_FRAMES, 0.86)}
      {cue('blizzard', freezeStart, CLIFF_FRAMES, 0.29, 1.35)}
    </>
  );
}

const normalAudio = audioFor(normalPace);
const readingAudio = audioFor(readingPace);
export const RollAudioLayer = ({pace = normalPace}: {pace?: RollPace}) =>
  pace === readingPace ? readingAudio : normalAudio;
