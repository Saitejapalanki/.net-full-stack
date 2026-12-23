export interface Skill { name: string; level: string; }
export interface Project { title: string; technologies: string; description: string; githubUrl: string; }
export interface Application {
  personalInformation: { fullName: string; email: string; phone: string; dob: string; gender: string; address: string; city: string; pinCode: string };
  educationalInformation: { qualification: string; specialization: string; college: string; graduationYear: number | null; percentage: number | null };
  professionalInformation: { jobRole: string; experienceType: string; yearsOfExperience: number | null; previousCompany: string; expectedSalary: number | null; preferredLocation: string; noticePeriod: string };
  accountInformation: { username: string; terms: boolean };
  skills: Skill[];
  projects: Project[];
}
export interface StoredApplication extends Application { id: number; }
