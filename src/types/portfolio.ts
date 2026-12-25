export type ProjectStatus =
  | "In Development"
  | "Deployed Live"
  | "Deployed Prototype"
  | "In Active Development"
  | "Prototype"
  | "Architecture & Mobile Prototype"
  | "Architecture & UI Complete"
  | "Concept & Architecture";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  configured: boolean;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  category: "Education" | "Learning" | "Project";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ProfileConfig {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  education: string;
  location: string;
  timezone: string;
  availability: string;
  isAvailable: boolean;
  email: string;
  githubUsername: string;
  avatarImage: string | null;
  portraitImage: string | null;
  resumePath: string | null;
  heroRotatingWords: Array<{
    word: string;
    rotation: number;
  }>;
  heroSupportingText: string;
  aboutIntro: string;
  aboutStory: string[];
  careerGoals: string;
  interests: string[];
  personalInterests: string[];
  spokenLanguages: Array<{
    name: string;
    proficiency: string;
  }>;
  currentlyLearning: string[];
  socials: {
    github: SocialLink;
    linkedin: SocialLink;
    email: SocialLink;
  };
  timeline: TimelineEntry[];
  process: ProcessStep[];
  footerRotatingWords: string[];
}

export interface SkillItem {
  name: string;
  category: "Frontend" | "Backend" | "AI / ML" | "Database" | "Tools" | "Design";
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  iconName:
    | "layout"
    | "layers"
    | "smartphone"
    | "pen-tool"
    | "sparkles"
    | "plug"
    | "wand"
    | "database";
  tags: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: "Client" | "API" | "Intelligence" | "Data" | "Auth" | "External";
  summary: string;
  technologies: string[];
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  protocol: string;
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
  device: "desktop" | "mobile";
  layout?: "full" | "side" | "overlap" | "comparison";
}

export interface ProjectFeatureItem {
  number: string;
  title: string;
  description: string;
  tech: string[];
  screenshotSrc?: string;
  screenshotAlt?: string;
  implemented: boolean;
}

export interface ProjectMilestone {
  number: string;
  title: string;
  state: "Completed" | "In Progress" | "Planned" | "Unverified";
  summary: string;
  deliverables: string[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  number: string;
  name: string;
  tagline: string;
  category: string;
  status: ProjectStatus;
  hasAuthenticScreenshots: boolean;
  isConcept?: boolean;
  year: string;
  role: string;
  theme: {
    bgPrimary: string;
    bgSecondary: string;
    accent: string;
    darkSurface: boolean;
    urlLabel: string;
  };
  shortDescription: string;
  mockupType: "atmos" | "flora" | "grossfit" | "agentos";
  techStack: string[];
  proposedStackGroups?: Array<{
    layer: string;
    items: string[];
  }>;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  screenshots: {
    cover?: string;
    desktop?: string;
    mobile?: string;
    gallery: ProjectScreenshot[];
  };
  features: ProjectFeatureItem[];
  implementedFeatures: string[];
  plannedFeatures: string[];
  roadmap?: ProjectMilestone[];
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  targetUsers: string[];
  architecture: {
    summary: string;
    isProposed?: boolean;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
    frontend: string[];
    backend: string[];
    database: string[];
    apiWorkflow: string[];
  };
  journey: {
    planning: string;
    uiDecisions: string;
    frontendImpl: string;
    backendIntegration: string;
    testingAndDeployment: string;
  };
  challenges: string[];
  solutionsImplemented: string[];
  lessonsLearned: string[];
  futureImprovements: string[];
}
