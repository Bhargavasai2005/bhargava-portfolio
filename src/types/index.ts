export interface NavLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  highlights?: string[];
  techStack: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  cgpa?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  summary: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
