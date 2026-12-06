export interface SlideDefinition {
  id: string;
  number: string;
  label: string;
  title: string;
}

export interface SocialLink {
  id: "linkedin" | "github" | "leetcode";
  label: string;
  url: string | null;
}

export interface ProfileData {
  name: string;
  shortName: string;
  initials: string;
  roleTitle: string;
  summary: string;
  institutionShort: string;
  email: string;
  phone: string;
  profileImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /** Set to "/resume/Mohammed_Imraan_resume_3.pdf" once the PDF file is added to public/resume/ */
  resumePdfUrl: string | null;
  resumeFileName: string;
  quickProof: {
    label: string;
    value: string;
  }[];
  socials: SocialLink[];
}

export interface FocusPillar {
  title: string;
  description: string;
  highlights: string[];
}

export interface SecondaryEducationItem {
  level: string;
  institution: string;
  period: string;
  result: string;
}

export interface EducationData {
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  cgpa: string;
  coursework: string[];
  schooling: SecondaryEducationItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  projectTitle: string;
  bullets: string[];
  technologies: string[];
  githubUrl?: string | null;
  liveDemoUrl?: string | null;
}

export type ProjectCategory = "Full Stack" | "Frontend" | "Backend" | "AI";

export interface ProjectCaseStudy {
  architectureSummary: string;
  implementationHighlights: string[];
  engineeringDecisions: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: ProjectCategory[];
  technologies: string[];
  contributions: string[];
  results: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  badge?: string;
  caseStudy: ProjectCaseStudy;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LeadershipData {
  role: string;
  organization: string;
  period: string;
  metrics: {
    value: string;
    label: string;
  }[];
  highlights: string[];
  events: string[];
}

export interface CertificationGroup {
  provider: string;
  credentials: string[];
  verificationUrl: string | null;
}

export interface AchievementsData {
  leetcode: {
    problemsSolved: string;
    contestRating: string;
    language: string;
    summary: string;
    topics: string[];
  };
  certifications: CertificationGroup[];
}
