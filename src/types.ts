export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  college: string;
  location: string;
  year: string;
  course: string;
  courseFull: string;
  expectedGraduation: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  githubUrl: string;
  githubDisplay: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  resumeUrl: string;
  portraitUrl: string;
  summary: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  field: string;
  period: string;
  detail?: string;
}

export interface SkillGroup {
  id: 'languages' | 'web' | 'tools' | 'core' | 'working-style';
  label: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  keyFeatures: string[];
  note?: string;
  image: string;
  imageAlt: string;
  imagePosition: 'top' | 'center';
  imageLinkUrl?: string;
  imageLinkAriaLabel?: string;
  githubUrl: string;
  liveUrl?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  recipient: string;
  image: string;
  description: string;
  topics: string[];
  verificationUrl?: string;
}
