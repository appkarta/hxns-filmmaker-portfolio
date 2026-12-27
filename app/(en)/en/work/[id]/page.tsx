import { notFound } from "next/navigation";
import ProjectPage from "@/components/ProjectPage";
import { projects } from "@/data/projects";
import { projectMetadata } from "@/lib/document";
import { projectById } from "@/lib/routes";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: Props) {
  const project = projectById((await params).id);
  return project ? projectMetadata(project, "en") : {};
}

export default async function Page({ params }: Props) {
  const project = projectById((await params).id);
  if (!project) notFound();
  return <ProjectPage project={project} locale="en" />;
}
