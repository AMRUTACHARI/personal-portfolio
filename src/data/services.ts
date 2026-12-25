import type { ServiceItem } from "@/types/portfolio";

export const servicesData: ServiceItem[] = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building fast, semantic, and maintainable web interfaces using React, Next.js, TypeScript, and modern CSS architecture.",
    iconName: "layout",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    number: "02",
    title: "Full Stack Development",
    description:
      "Connecting polished client experiences to structured server APIs, validation pipelines, and scalable persistence layers.",
    iconName: "layers",
    tags: ["App Router", "FastAPI", "REST"],
  },
  {
    number: "03",
    title: "Responsive Web Design",
    description:
      "Fluid grid systems and clamp-driven typography engineered to feel intentional from 320px phones to ultrawide monitors.",
    iconName: "smartphone",
    tags: ["Fluid Grids", "Mobile-First", "Accessibility"],
  },
  {
    number: "04",
    title: "UI/UX Design",
    description:
      "Translating complex workflows into calm editorial layouts, clear visual hierarchies, and intuitive user journeys.",
    iconName: "pen-tool",
    tags: ["Design Systems", "Wireframing", "Prototyping"],
  },
  {
    number: "05",
    title: "AI Integration",
    description:
      "Designing practical human-centered interfaces around predictive models, classification workflows, and intelligent automation.",
    iconName: "sparkles",
    tags: ["ML Interfaces", "Diagnostics", "Assistants"],
  },
  {
    number: "06",
    title: "API Integration",
    description:
      "Integrating third-party services, weather telemetry, email delivery, and custom endpoints with resilient error handling.",
    iconName: "plug",
    tags: ["Zod", "Resend", "Web APIs"],
  },
  {
    number: "07",
    title: "Creative Web Animations",
    description:
      "Purposeful 60fps motion using GSAP, ScrollTrigger, Lenis, Motion, and HTML5 Canvas without sacrificing accessibility.",
    iconName: "wand",
    tags: ["GSAP", "Motion", "HTML5 Canvas"],
  },
  {
    number: "08",
    title: "Database Integration",
    description:
      "Modeling relational and document schemas with Supabase PostgreSQL, Row Level Security, and MongoDB collections.",
    iconName: "database",
    tags: ["Supabase", "PostgreSQL", "MongoDB"],
  },
];
