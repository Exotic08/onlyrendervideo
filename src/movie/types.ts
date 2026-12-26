export type Gender = 'male' | 'female';

export type EntranceAnimation = {
  id: string;
  name: string;
  description: string;
};

export type StudentAppearance = {
  heightScale: number;
  glasses: boolean;
  mask: boolean;
  hairStyle: string;
  coatColor: string;
  scarfColor: string;
  prop: string;
};

export type Student = {
  stt: number;
  id: string;
  fullName: string;
  shortName: string;
  gender: Gender;
  genderLabel: 'Nam' | 'Nữ';
  team: number;
  unitGroup: string;
  trait: string;
  battleRole: string;
  signatureMove: string;
  cutInTag: string;
  partnerId?: string;
  entranceAnimation: EntranceAnimation;
  appearance: StudentAppearance;
};

export type Team = {
  teamId: number;
  name: string;
  codeName: string;
  mission: string;
  themeColor: string;
  accentColor: string;
  memberCount: number;
};

export type TeacherAppearance = {
  hairStyle: string;
  hairColor: string;
  glasses: boolean;
  outfitColor: string;
  scarfColor: string;
  heightScale: number;
};

export type Teacher = {
  id: string;
  name: string;
  displayName: string;
  gender: Gender;
  role: string;
  battleRole: string;
  cutInTag: string;
  entranceAnimation: EntranceAnimation;
  appearance: TeacherAppearance;
};

export type ClassData = {
  project: {
    title: string;
    className: string;
    totalStudents: number;
    resolution: {width: number; height: number};
    fps: number;
    characterRollConfig: {
      compositionId: string;
      openingTitleSeconds: number;
      teamBannerSeconds: number;
      perStudentSeconds: number;
      teacherCardSeconds: number;
      freezeTransitionSeconds: number;
      totalFrames: number;
    };
  };
  teacher: Teacher;
  teams: Team[];
  students: Student[];
};

export type EntranceRendererProps = {
  student: Student;
  localFrame: number;
  fps: number;
  team: Team;
};
