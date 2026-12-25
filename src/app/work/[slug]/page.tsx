import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, projectsData } from "@/data/projects";
import { CaseStudyView } from "@/components/projects/CaseStudyView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — Case Study`,
    description: `${project.tagline}. ${project.shortDescription}`,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = projectsData.findIndex((p) => p.slug === slug);
  const nextProject = projectsData[(currentIdx + 1) % projectsData.length];

  return <CaseStudyView project={project} nextProject={nextProject} />;
}
