export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  year: string;
};

export type PortfolioData = {
  name: string;
  role: string;
  location: string;
  email: string;
  website: string;
  bio: string;
  availability: string;
  github: string;
  linkedin: string;
  instagram: string;
  skills: string[];
  projects: Project[];
  accent: string;
  scene: 'torus' | 'orb' | 'rings';
};

export type EditorTab = 'profile' | 'skills' | 'projects' | 'style';
