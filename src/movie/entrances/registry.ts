import {students, teacher} from '../data';
import {team1Entrances} from './team1';
import {team2Entrances} from './team2';
import {team3Entrances} from './team3';
import {team4Entrances, teacherGoldenAuroraBloom} from './team4AndTeacher';
import type {EntranceRendererProps} from '../types';

export const studentEntranceRegistry = {
  ...team1Entrances,
  ...team2Entrances,
  ...team3Entrances,
  ...team4Entrances,
} as const;

export function validateEntranceRegistry() {
  const expected = new Set(students.map((student) => student.entranceAnimation.id));
  const registered = new Set(Object.keys(studentEntranceRegistry));
  const missing = [...expected].filter((id) => !registered.has(id));
  const unexpected = [...registered].filter((id) => !expected.has(id));
  if (expected.size !== 37 || registered.size !== 37 || missing.length || unexpected.length) {
    throw new Error(`Entrance registry integrity failure. Expected 37 distinct IDs, received ${registered.size}. Missing: ${missing.join(', ') || 'none'}. Unexpected: ${unexpected.join(', ') || 'none'}.`);
  }
  if (teacher.entranceAnimation.id !== 'teacher_golden_aurora_bloom' || typeof teacherGoldenAuroraBloom !== 'function') {
    throw new Error('Teacher golden aurora entrance is not registered.');
  }
  return {students: expected.size, teacher: teacher.entranceAnimation.id};
}

export const registryIntegrity = validateEntranceRegistry();
export {teacherGoldenAuroraBloom};

export function resolveEntrance(id: string) {
  const renderer = (studentEntranceRegistry as Record<string, (props: EntranceRendererProps) => React.ReactElement>)[id];
  if (!renderer) throw new Error(`No dedicated entrance renderer for ${id}.`);
  return renderer;
}
