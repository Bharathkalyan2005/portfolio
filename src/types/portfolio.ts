export type SectionId =
  | 'cortex'
  | 'memory'
  | 'synaptic'
  | 'constellation'
  | 'gallery'
  | 'trophy'
  | 'github'
  | 'transmission';

export interface SectionNode {
  id: SectionId;
  label: string;
  clusterTitle: string;
  subtitle: string;
  position: [number, number, number];
  color: string;
}

export interface SkillCategory {
  name: string;
  color: string;
  skills: { name: string; level: number; icon?: string; description?: string }[];
  position: [number, number, number];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  skillsUsed: string[];
  position: [number, number, number];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'All' | 'Web' | 'AI/ML' | 'Data';
  description: string;
  longDescription: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  metrics?: string;
  imagePlaceholder?: string;
  position: [number, number, number];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  badgeColor: string;
  position: [number, number, number];
}

export interface GitHubStats {
  totalCommits: number;
  streakDays: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  weeklyActivity: number[]; // 12 weeks of commit counts
}
