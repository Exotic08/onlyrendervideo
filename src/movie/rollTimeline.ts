import {project, students, teams} from './data';
import type {Student, Team} from './types';

const config = project.characterRollConfig;
const frames = (seconds: number) => Math.round(seconds * project.fps);
export const OPENING_FRAMES = frames(config.openingTitleSeconds);
export const TEACHER_FRAMES = frames(config.teacherCardSeconds);
export const CLIFF_FRAMES = frames(config.freezeTransitionSeconds);
type BaseBeat = {team: Team; from: number; duration: number};
export type RollBeat = BaseBeat & ({kind: 'banner'} | {kind: 'student'; student: Student; index: number});
export const characterRollTimeline: RollBeat[] = [];
let cursor = OPENING_FRAMES;
let index = 0;
for (const team of teams) {
  const banner = frames(config.teamBannerSeconds);
  characterRollTimeline.push({kind: 'banner', team, from: cursor, duration: banner});
  cursor += banner;
  for (const student of students.filter((s) => s.team === team.teamId)) {
    const duration = frames(config.perStudentSeconds);
    characterRollTimeline.push({kind: 'student', team, student, from: cursor, duration, index: ++index});
    cursor += duration;
  }
}
export const TEACHER_START_FRAME = cursor;
export const FREEZE_START_FRAME = cursor + TEACHER_FRAMES;
export const LAST_FRAME = FREEZE_START_FRAME + CLIFF_FRAMES;
if (
  index !== 37 ||
  OPENING_FRAMES !== 90 ||
  cursor !== 2661 ||
  FREEZE_START_FRAME !== 2751 ||
  LAST_FRAME !== 2790 ||
  characterRollTimeline.some((b) => b.duration !== (b.kind === 'student' ? 63 : 60))
)
  throw Error('Unexpected roll timing');
