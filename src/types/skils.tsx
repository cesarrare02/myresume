export interface SkillDetail {
  skillDetailId: number;
  name: string;
  description: string;
}

export interface Skill {
  skillId: number;
  name: string;
  description: string;
  yearsOfExperience: number;
  skillDetails: SkillDetail[];
}
