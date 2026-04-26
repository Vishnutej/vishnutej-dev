export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  siteUrl: string;
  email: string;
  location: string;
  resumeUrl: string;
  social: {
    github: string;
    linkedin: string;
    twitter?: string;
  };
  nav: NavItem[];
}

export type TimelineEventType =
  | "work"
  | "education"
  | "certification"
  | "achievement"
  | "project";

export interface TimelineEvent {
  id: string;
  type: TimelineEventType;
  title: string;
  organization: string;
  organizationUrl?: string;
  startDate: string; // "YYYY-MM"
  endDate?: string;
  isCurrent?: boolean;
  location?: string;
  description: string;
  highlights?: string[];
  skills?: string[];
  logoUrl?: string;
  badgeUrl?: string;
}

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export interface Skill {
  name: string;
  level: SkillLevel;
  yearsOfExperience?: number;
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  skills: Skill[];
}

export type ProjectType = "work" | "open-source" | "side-project";

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  description: string;
  longDescription?: string;
  imageUrl?: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  year: number;
  status: "active" | "archived" | "in-progress";
}

export type AchievementCategory =
  | "certification"
  | "award"
  | "publication"
  | "speaking"
  | "milestone";

export interface Achievement {
  id: string;
  category: AchievementCategory;
  title: string;
  issuer: string;
  year: number;
  month?: number;
  url?: string;
  description?: string;
  iconName?: string;
}

export type ContactSubject =
  | "opportunity"
  | "collaboration"
  | "consulting"
  | "other";

export interface ContactFormData {
  name: string;
  email: string;
  subject: ContactSubject;
  message: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  published: boolean;
}
