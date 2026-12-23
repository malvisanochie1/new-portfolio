export interface ProjectLink {
  label: string;
  href: string;
}

export interface TitledText {
  title: string;
  body: string;
}

export interface Decision {
  chose: string;
  over: string;
  why: string;
}

export interface StackItem {
  name: string;
  role: string;
  why: string;
}

export interface Challenge {
  title: string;
  problem: string;
  cause: string;
  fix: string;
  /** What the person using the product saw or got, before and after the fix. */
  before?: string;
  after?: string;
}

export interface Answer {
  question: string;
  answer: string;
}

export interface Screen {
  file: string;
  alt: string;
  caption: string;
  frame: 'phone' | 'desktop' | 'plain';
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  /** One line for the walk and the project list. */
  summary: string;
  kind: string;
  year: string;
  status: string;
  role: string;
  platforms: string;
  accent: string;
  /** The screen shown on the 3D device. */
  device: string;
  links: ProjectLink[];
  /** The whole project in three sentences, for a reader in a hurry. */
  brief: string;
  problem: string[];
  overview: string[];
  features: TitledText[];
  flow: TitledText[];
  decisions: Decision[];
  stack: StackItem[];
  challenges: Challenge[];
  answers: Answer[];
  standing: string;
  screens: Screen[];
  filmCaption: string;
}
