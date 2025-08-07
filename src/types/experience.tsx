export interface ExperienceDetail {
  pedId: number;
  name: string;
  description: string;
}

export interface Company {
  companyId: number;
  name: string;
  address: string;
  email: string;
  country: string;
  state: string;
  webpage: string;
  phoneNumber: string;
}


export interface Experience {
  peId: number;
  role: string;
  summary?: string;
  startDate: string | Date | null;
  endDate: string | Date | null;
  company: Company;
  details: ExperienceDetail[];
}
