export type Visibility = 'public' | 'hidden';

export type ProjectCategory = 'Software' | 'Research' | 'Hardware';

export type ItemStatus =
  | 'Deployed in a classroom'
  | 'Completed prototype'
  | 'Implemented'
  | 'Submitted, awaiting decision'
  | 'In progress'
  | 'Hackathon project';

export type SkillCluster =
  | 'AI/ML'
  | 'Backend'
  | 'Data'
  | 'Systems and tools'
  | 'Hardware and IoT';

export interface ProjectLink {
  label: string;
  url: string;
  kind?: 'repo' | 'paper' | 'external';
}

export interface ArchitectureLayer {
  id: string;
  label: string;
  role: string;
  group?: 'monolith' | 'external' | 'flow';
}

export interface ArchitectureDiagram {
  label: string;
  isPlanned?: boolean;
  caption: string;
  layers: ArchitectureLayer[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  status: ItemStatus;
  timeframe?: string;
  targetRelease?: string;
  visibility: Visibility;
  cluster: SkillCluster;
  summary: string;
  problem: string;
  built: string[];
  outcome: string;
  stack: string[];
  details: string[];
  links: ProjectLink[];
  architecture?: ArchitectureDiagram;
  isInProgressDesign?: boolean;
  researchId?: string;
}

export interface CvBarResult {
  model: string;
  meanPrAuc: number;
  note?: string;
}

export interface ResearchItem {
  id: string;
  projectId: string;
  title: string;
  shortTitle: string;
  venueContext: string;
  roleNote: string;
  status: 'Submitted, awaiting decision';
  visibility: Visibility;
  kind: 'Empirical conference paper' | 'Literature review book chapter';
  researchQuestion?: string;
  summary: string;
  methodology?: string[];
  features?: string[];
  cvResults?: {
    metricLabel: string;
    datasetSplitNote?: string;
    heldOutBaselineNote?: string;
    honestFinding: string;
    datasetOverview?: string;
    limitations?: string[];
    bars?: CvBarResult[];
  };
  gaps?: string[];
  futureDirections?: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  cluster: SkillCluster;
  categoryGroup: string;
  inProgressOnly?: boolean;
}

export type JourneyIconKey =
  | 'education'
  | 'hackathon'
  | 'shortlist'
  | 'classroom'
  | 'analytics'
  | 'research'
  | 'ledger'
  | 'benchmark'
  | 'leadership'
  | 'cloud'
  | 'future';

export interface JourneyItem {
  id: string;
  number: string;
  category: 'Education' | 'Builds' | 'Research' | 'Achievements' | 'Leadership' | 'Certification' | 'Next';
  title: string;
  period?: string;
  stage: string;
  icon: JourneyIconKey;
  detail: string;
  isDashed?: boolean;
  visibility: Visibility;
}
