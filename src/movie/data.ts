import rawClassData from '../data/class11a1.json';
import type {ClassData, Student, Team} from './types';

const classData = rawClassData as unknown as ClassData;

function assertClassData(data: ClassData) {
  if (data.students.length !== 37 || data.project.totalStudents !== 37) {
    throw new Error(`Expected 37 students, received ${data.students.length}.`);
  }
  if (data.teams.length !== 4) throw new Error(`Expected 4 teams, received ${data.teams.length}.`);
  if (data.project.characterRollConfig.totalFrames !== 2790 || data.project.fps !== 30) {
    throw new Error('Character roll must remain 2790 frames at 30 fps.');
  }

  const numbers = new Set<number>();
  const ids = new Set<string>();
  const entranceIds = new Set<string>();
  const expectedCounts = [10, 9, 9, 9];
  const counts = [0, 0, 0, 0];
  let previousTeam = 1;

  for (const [index, student] of data.students.entries()) {
    if (!Number.isInteger(student.stt) || student.stt < 1 || student.stt > 37) {
      throw new Error(`Student at array index ${index} has invalid stt ${student.stt}.`);
    }
    if (numbers.has(student.stt)) throw new Error(`Duplicate student stt ${student.stt}.`);
    if (ids.has(student.id)) throw new Error(`Duplicate student id ${student.id}.`);
    if (entranceIds.has(student.entranceAnimation.id)) {
      throw new Error(`Duplicate entrance id ${student.entranceAnimation.id}.`);
    }
    if (!student.fullName || !student.genderLabel || !student.battleRole || !student.appearance) {
      throw new Error(`Student ${student.stt} is missing required display data.`);
    }
    if (student.team < previousTeam || student.team > 4) {
      throw new Error('Student array must remain in Team 1 through Team 4 order.');
    }
    previousTeam = student.team;
    numbers.add(student.stt);
    ids.add(student.id);
    entranceIds.add(student.entranceAnimation.id);
    counts[student.team - 1] += 1;
  }

  for (let n = 1; n <= 37; n += 1) {
    if (!numbers.has(n)) throw new Error(`Missing student stt ${n}.`);
  }
  for (let i = 0; i < 4; i += 1) {
    const team = data.teams[i];
    if (team.teamId !== i + 1 || team.memberCount !== expectedCounts[i] || counts[i] !== expectedCounts[i]) {
      throw new Error(`Team ${i + 1} must contain ${expectedCounts[i]} students in the source data.`);
    }
  }
  if (data.teacher.entranceAnimation.id !== 'teacher_golden_aurora_bloom') {
    throw new Error('Teacher finale entrance id does not match the requested animation.');
  }
}

assertClassData(classData);

export const students: Student[] = classData.students;
export const teams: Team[] = classData.teams;
export const teacher = classData.teacher;
export const project = classData.project;
export const teamById = (teamId: number) => {
  const found = teams.find((team) => team.teamId === teamId);
  if (!found) throw new Error(`Unknown team ${teamId}.`);
  return found;
};
