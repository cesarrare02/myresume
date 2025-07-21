export interface Subskill {
  name: string;
  years: number;
}

export interface Skill {
  id: string;
  name: string;
  years: number;
  subskills: Subskill[];
}
