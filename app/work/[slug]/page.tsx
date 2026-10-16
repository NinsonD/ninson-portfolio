import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';
import ProjectCase from '@/components/ProjectCase';

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return { title: project ? `${project.title} — Ninson Dobiyas` : 'Project not found', description: project?.description };
}
export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex(item => item.slug === slug);
  if (index < 0) notFound();
  return <ProjectCase project={projects[index]} next={projects[(index + 1) % projects.length]} />;
}