import {normalPace, readingPace, type RollPace} from './movie/readingPace';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {teacher} from './movie/data';
import {
  AnimeInfoCard,
  FreezeCliffhangerOverlay,
  OpeningTitleCard,
  TeamBanner,
  TeacherFinaleCard,
} from './movie/components/HUD';
import {RollFonts, rollFont} from './movie/components/RollFonts';
import {CharacterRollBackdrop, StageVignette} from './movie/components/Stage';
import {resolveEntrance, teacherGoldenAuroraBloom as TeacherBloom} from './movie/entrances/registry';
import {RollAudioLayer} from './movie/audio/RollAudioLayer';
import {
  characterRollTimeline,
  OPENING_FRAMES,
  FREEZE_START_FRAME,
  TEACHER_START_FRAME,
} from './movie/rollTimeline';
import type {Team} from './movie/types';
export * from './movie/rollTimeline';

const Wipe = ({frame, team}: {frame: number; team: Team}) => {
  const t = (frame - 54) / 8;
  const x = -410 + 2630 * t * t * (3 - 2 * t);
  return (
    <AbsoluteFill style={{zIndex: 10, pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          width: 2600,
          top: 0,
          bottom: 0,
          left: x - 2600,
          transform: 'skewX(-17deg)',
          background: `linear-gradient(90deg,#0c224b,#102950 67%,${team.themeColor} 91%,${team.accentColor} 98%,#efffff)`,
          boxShadow: '24px 0 55px #b3edff',
        }}
      />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080">
        {Array.from({length: 14}, (_, i) => (
          <path
            key={i}
            d={`M${x - 167 - i * 20 - Math.cos(i) * 118} ${i * 91}l-600 50 600 -${45 - (i % 4) * 2}Z`}
            fill="#d5ffff"
            opacity=".7"
          />
        ))}
      </svg>
      <AbsoluteFill style={{backgroundColor: '#e4f8ff', opacity: 0.71 * t ** 4}} />
    </AbsoluteFill>
  );
};
const Roll = ({pace}: {pace: RollPace}) => {
  const outputFrame = useCurrentFrame(),
    {fps} = useVideoConfig();
  const frame = pace.sourceFrame(outputFrame);
  const visibleFrame = Math.min(FREEZE_START_FRAME - 1, frame);
  const beat = characterRollTimeline.find(
    (b) => visibleFrame >= b.from && visibleFrame < b.from + b.duration,
  );
  const f = visibleFrame - (beat?.from ?? TEACHER_START_FRAME);
  const Entrance = beat?.kind === 'student' ? resolveEntrance(beat.student.entranceAnimation.id) : null;
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#07183b', fontFamily: rollFont}}>
      <RollFonts>
        <CharacterRollBackdrop frame={visibleFrame} />
        <StageVignette />
        {frame < OPENING_FRAMES && <OpeningTitleCard frame={frame} />}
        {beat?.kind === 'banner' && <TeamBanner team={beat.team} frame={f} />}
        {beat?.kind === 'student' && Entrance && (
          <>
            <Entrance student={beat.student} team={beat.team} localFrame={f} fps={fps} />
            {f >= 18 && (
              <AnimeInfoCard student={beat.student} team={beat.team} globalIndex={beat.index} frame={f} />
            )}
            {f >= 54 && <Wipe frame={f} team={beat.team} />}
          </>
        )}
        {frame >= TEACHER_START_FRAME && (
          <>
            <TeacherBloom teacher={teacher} localFrame={f} />
            <TeacherFinaleCard teacher={teacher} frame={f} />
          </>
        )}
        {((beat?.kind === 'student' && f < 4) ||
          (frame >= TEACHER_START_FRAME && f < 4) ||
          (beat?.kind === 'banner' && beat.team.teamId > 1 && f < 4)) && (
          <AbsoluteFill style={{zIndex: 12, backgroundColor: '#d9f8ff', opacity: 0.42 * (1 - f / 4) ** 2}} />
        )}
        {frame >= FREEZE_START_FRAME && <FreezeCliffhangerOverlay frame={frame - FREEZE_START_FRAME} />}
      </RollFonts>
      <RollAudioLayer pace={pace} />
    </AbsoluteFill>
  );
};

export const CharacterRoll11A1 = () => <Roll pace={normalPace} />;
export const CharacterRoll11A1Cham = () => <Roll pace={readingPace} />;
