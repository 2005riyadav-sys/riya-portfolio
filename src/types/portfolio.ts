export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'tools'
  | 'concepts';

export interface SkillItem {
  name: string;
  iconKey: string;
  tag?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  techStackPlaceholder?: boolean;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  previewImage: string;
  previewAlt: string;
  category: string;
  statusLabel: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  type: 'Leadership' | 'Internship' | 'Experience';
  highlights: string[];
  isEditablePlaceholder?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  description: string;
  dateOrContext: string;
  iconKey: 'trophy' | 'code' | 'users';
  isEditable?: boolean;
}

export interface CodingProfileStat {
  label: string;
  value: string;
  isPlaceholder: boolean;
}

export interface CodingProfileItem {
  id: 'github' | 'leetcode';
  platform: string;
  handle: string;
  profileUrl: string | null;
  summary: string;
  stats: CodingProfileStat[];
  isUrlPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  location: string;
  cgpa: string;
  isCgpaPlaceholder: boolean;
  highlights: string[];
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
}
