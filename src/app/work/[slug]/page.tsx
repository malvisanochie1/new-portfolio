import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findProject, projectAfter, projects } from '@/content/projects';
import { CaseStudy } from '@/features/case-study/CaseStudy';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: {
      title: `${project.name}: ${project.tagline}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      images: [{ url: `/projects/${project.slug}/share.jpg`, width: 1200, height: 750 }],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  return <CaseStudy project={project} next={projectAfter(project.slug)} />;
}
