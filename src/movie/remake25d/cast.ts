import data from '../../data/class11a1.json';
import type {Student} from '../types';

export type Person = {
  id:string;
  name:string;
  role:string;
  number:number;
  gender:'male'|'female';
  height:number;
  coat:string;
  scarf:string;
  hair:string;
  glasses:boolean;
  mask:boolean;
  teacher?:boolean;
};
const person=(s:Student):Person=>({
  id:s.id,name:s.fullName,role:s.battleRole,number:s.stt,gender:s.gender,height:s.appearance.heightScale,
  coat:s.appearance.coatColor,scarf:s.appearance.scarfColor,hair:s.appearance.hairStyle,
  glasses:s.appearance.glasses,mask:s.appearance.mask,
});
export const roster = (data.students as Student[]).map(person);
export const byNumber = Object.fromEntries(roster.map(p=>[p.number,p])) as Record<number,Person>;
export const teacher:Person={
  id:data.teacher.id,name:data.teacher.name,role:data.teacher.battleRole,number:0,gender:'female',
  coat:data.teacher.appearance.outfitColor,scarf:data.teacher.appearance.scarfColor,
  hair:data.teacher.appearance.hairStyle,height:data.teacher.appearance.heightScale,glasses:false,mask:false,teacher:true,
};
export const teams=data.teams;
export const kingData=data.boss;
export const teamMembers=(n:number)=>data.students.filter(s=>s.team===n).map(s=>byNumber[s.stt]);
export const PHOTO_ROWS = [
  [8,13,28,19,31,30,33,18,35,36,27,22,9],
  [3,21,34,2,15,0,20,10,29,4,16,32],
  [6,23,11,17,5,37,24,12,1,25,14,26,7],
] as const;
export const BUILDINGS = ['plaza','gate','bridge','rift','tower','eclipse','reunion'] as const;

