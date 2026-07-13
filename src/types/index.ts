// Types for the portfolio website

export interface Project {
  slug: string;
  title: string;
  title_id?: string;
  description: string;
  description_id?: string;
  shortDescription: string;
  shortDescription_id?: string;
  category: "fullstack" | "design" | "illustration";
  thumbnail: string;
  images: string[];
  techStack: string[];
  designTools?: string[];
  role: string;
  role_id?: string;
  duration: string;
  duration_id?: string;
  client: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  // For Code/Design toggle
  codeDetails?: {
    architecture: string;
    architecture_id?: string;
    snippets: { language: string; code: string; label: string }[];
    folderStructure?: string;
  };
  designDetails?: {
    colorPalette: string[];
    typography: string;
    process: string[];
    mockups: string[];
  };
}

export interface Experiment {
  slug: string;
  title: string;
  title_id?: string;
  description: string;
  description_id?: string;
  category: "css-art" | "micro-interaction" | "webgl" | "mini-game";
  thumbnail: string;
  demoUrl?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  title_id?: string;
  description: string;
  description_id?: string;
  type: "education" | "career" | "milestone";
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: "development" | "design" | "other";
  icon?: string;
}

export interface NavLink {
  label: string;
  href: string;
}
