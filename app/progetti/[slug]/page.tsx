import { notFound } from "next/navigation";
import AppShell from "../../components/AppShell";
import ProjectDetailView from "../../components/project/ProjectDetailView";
import { getProjectDetail } from "@/lib/db/queries";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectDetail(slug);

  if (!project) {
    notFound();
  }

  return (
    <AppShell active="progetti">
      <div className="page projectDetailPage">
        <ProjectDetailView project={project} />
      </div>
    </AppShell>
  );
}
