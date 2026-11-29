export type Language = 'pt' | 'en';
export type Theme = 'dark' | 'light';
export type SkillCategory = 'all' | 'backend' | 'frontend' | 'infra';
export type SectionId = 'inicio' | 'habilidades' | 'projetos' | 'experiencias' | 'contato';

export interface SkillItem {
  id: string;
  name: string;
  sub: Record<Language, string>;
  category: Exclude<SkillCategory, 'all'>;
}

export interface ProjectCaseStudy {
  summary: string;
  architecture: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface ProjectItem {
  id: 'datalake' | 'tresbancos' | 'pdi';
  title: string;
  typeKey: 'proj1Type' | 'proj2Type' | 'proj3Type';
  descKey: 'proj1Desc' | 'proj2Desc' | 'proj3Desc';
  tags: string[];
  repoUrl: string;
  caseStudy: Record<Language, ProjectCaseStudy>;
}

export interface ExperienceItem {
  id: string;
  side: 'left' | 'right';
  dateKey: 'expPwdevDate' | 'exp1Date' | 'exp2Date' | 'exp3Date';
  roleKey: 'expPwdevRole' | 'exp1Role' | 'exp2Role' | 'exp3Role';
  orgKey: 'expPwdevOrg' | 'exp1Org' | 'exp2Org' | 'exp3Org';
  descKey: 'expPwdevDesc' | 'exp1Desc' | 'exp2Desc' | 'exp3Desc';
  tags: Record<Language, string[]>;
}

export interface SocialLink {
  id: 'linkedin' | 'github' | 'instagram' | 'email';
  label: string;
  href: string;
  title: string;
  external?: boolean;
}
