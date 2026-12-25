import type { SkillItem } from "@/types/portfolio";

export const marqueeSkills: SkillItem[] = [
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Python", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "Supabase", category: "Database" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "Machine Learning", category: "AI / ML" },
  { name: "UI/UX Design", category: "Design" },
];

export const bentoTechGroups = {
  frontend: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "GSAP", "Motion"],
  backend: ["Python", "FastAPI", "Next.js API Routes", "REST APIs", "Zod Validation", "Resend"],
  aiMl: ["Machine Learning", "Image Classification", "Forecasting Pipelines", "Agent Orchestration"],
  tools: ["Git", "GitHub", "VS Code", "HTML5 Canvas API", "Vercel", "Supabase"],
};
