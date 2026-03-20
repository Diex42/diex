import { FilterBar, ProjectCard, DataTable } from "@/components/domain/system-components";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Projects</h1>
        <button className="rounded-xl bg-accent px-4 py-2 text-sm text-background">Create New Project</button>
      </div>
      <FilterBar />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{projects.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
      <DataTable />
    </div>
  );
}
