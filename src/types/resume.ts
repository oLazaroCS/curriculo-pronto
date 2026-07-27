export const RESUME_SECTIONS = [
  "profile",
  "experience",
  "education",
  "technicalSkills",
  "softSkills",
  "courses",
  "certifications",
  "languages",
  "projects",
  "volunteerWork",
  "awards",
  "publications",
  "additionalInformation",
] as const;

export type ResumeSection = (typeof RESUME_SECTIONS)[number];

export const FONT_FAMILIES = [
  "Arial",
  "Calibri",
  "Times New Roman",
  "Georgia",
  "Verdana",
  "Helvetica",
] as const;

export type FontFamily = (typeof FONT_FAMILIES)[number];
export type ProfileMode = "summary" | "objective" | "none";
export type SkillCategory = "technical" | "soft";

export interface PhotoData {
  dataUrl: string;
  fileName: string;
  mimeType: "image/jpeg" | "image/png" | "image/webp";
  size: number;
  positionX: number;
  positionY: number;
  zoom: number;
}

export interface ProfessionalLink {
  id: string;
  label: string;
  url: string;
}

export interface PersonalInfo {
  fullName: string;
  professionalTitle: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  website: string;
  otherLinks: ProfessionalLink[];
  photo: PhotoData | null;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  achievements: string;
}

export interface Education {
  id: string;
  course: string;
  institution: string;
  location: string;
  degreeLevel: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
}

export interface Course {
  id: string;
  name: string;
  institution: string;
  completionDate: string;
  workload: string;
  description: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialUrl: string;
  description: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: string;
}

export interface Project {
  id: string;
  name: string;
  role: string;
  url: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface VolunteerWork {
  id: string;
  role: string;
  organization: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface Publication {
  id: string;
  title: string;
  publisher: string;
  date: string;
  url: string;
  description: string;
}

export interface ResumeCustomization {
  fontFamily: FontFamily;
  colorId: string;
  enabledSections: ResumeSection[];
}

export interface ResumeData {
  templateId: string;
  personalInfo: PersonalInfo;
  profileMode: ProfileMode;
  summary: string;
  objective: string;
  experiences: Experience[];
  education: Education[];
  technicalSkills: Skill[];
  softSkills: Skill[];
  courses: Course[];
  certifications: Certification[];
  languages: Language[];
  projects: Project[];
  volunteerWork: VolunteerWork[];
  awards: Award[];
  publications: Publication[];
  additionalInformation: string;
  sectionOrder: ResumeSection[];
  customization: ResumeCustomization;
  updatedAt: string;
}

export type RepeatableResumeItem =
  | Experience
  | Education
  | Skill
  | Course
  | Certification
  | Language
  | Project
  | VolunteerWork
  | Award
  | Publication;
