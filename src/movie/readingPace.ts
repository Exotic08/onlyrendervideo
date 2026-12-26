import {
  characterRollTimeline,
  CLIFF_FRAMES,
  FREEZE_START_FRAME,
  LAST_FRAME,
  OPENING_FRAMES,
  TEACHER_FRAMES,
  TEACHER_START_FRAME,
  type RollBeat,
} from './rollTimeline';

export type RollPace = {
  beats: RollBeat[];
  teacherStart: number;
  freezeStart: number;
  duration: number;
  sourceFrame: (outputFrame: number) => number;
};

export const normalPace: RollPace = {
  beats: characterRollTimeline,
  teacherStart: TEACHER_START_FRAME,
  freezeStart: FREEZE_START_FRAME,
  duration: LAST_FRAME,
  sourceFrame: (frame) => frame,
};

export const WIPE_FRAMES = 9;

// Keep the original motion on each side of the reading window. Fractional source
// frames let the SVG rig, snow and props keep moving on every output frame.
function makeReadingPace(): RollPace {
  const source: number[] = [];
  const extend = (from: number, length: number, lead: number, tail: number, extra: number) => {
    const hold = length - lead - tail;
    if (hold <= 0) throw new Error('Empty reading interval');
    for (let i = 0; i < length + extra; i++) {
      const local =
        i < lead ? i : i >= length + extra - tail ? i - extra : lead + ((i - lead) * hold) / (hold + extra);
      source.push(from + local);
    }
  };

  const extraTitle = 9; // 0.3 seconds at 30 fps
  const extraStudent = 15; // 1.2 seconds of reading becomes 1.7
  extend(0, OPENING_FRAMES, 36, 12, extraTitle);
  const beats = characterRollTimeline.map((beat): RollBeat => {
    const from = source.length;
    if (beat.kind === 'student') {
      extend(beat.from, beat.duration, 18, WIPE_FRAMES, extraStudent);
    } else {
      extend(beat.from, beat.duration, 16, 8, extraTitle);
    }
    return {...beat, from, duration: source.length - from};
  });
  const teacherStart = source.length;
  extend(TEACHER_START_FRAME, TEACHER_FRAMES, 30, 20, extraTitle);
  const freezeStart = source.length;
  for (let i = 0; i < CLIFF_FRAMES; i++) source.push(FREEZE_START_FRAME + i);
  return {
    beats,
    teacherStart,
    freezeStart,
    duration: source.length,
    sourceFrame: (frame) => source[Math.min(source.length - 1, Math.max(0, Math.floor(frame)))],
  };
}

export const readingPace = makeReadingPace();
