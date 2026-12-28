
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";
import ProjectDetailPage from "./project-detail-page";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = projects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailPage project={project} />;
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="project-loading">
          Loading project...
        </div>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}
