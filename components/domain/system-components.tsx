import { Card } from "@/components/ui/card";
import { Project, projects } from "@/lib/data";

export const ProjectCard = ({ project = projects[0] }: { project?: Project }) => (
  <Card className="space-y-3">
    <div className="flex items-center justify-between">
      <p className="text-xs uppercase tracking-wide text-slate-400">{project.type}</p>
      <span className="rounded-full border border-border px-2 py-0.5 text-xs">{project.status}</span>
    </div>
    <h3 className="text-lg font-semibold leading-snug">{project.name}</h3>
    <p className="text-sm text-slate-300">{project.client}</p>
    <div className="flex items-center justify-between text-xs text-slate-400">
      <span>{project.concepts} concepts</span>
      <span>{project.presentation}</span>
    </div>
  </Card>
);

export const UploadCard = ({ name = "Ground-floor-plan.pdf", category = "Floor plan PDF" }) => (
  <Card>
    <p className="text-sm font-medium">{name}</p>
    <p className="mt-1 text-xs text-slate-400">{category} • 12.4MB • uploaded 2h ago</p>
  </Card>
);

export const StyleCard = ({ name = "Luxury Modern" }) => (
  <Card className="space-y-2">
    <div className="aspect-video rounded-xl bg-gradient-to-br from-[#1f2937] to-[#0f172a]" />
    <h3 className="font-medium">{name}</h3>
    <p className="text-xs text-slate-400">Dominant materials: stone, walnut, brushed bronze</p>
  </Card>
);

export const ConceptCard = ({ name = "Concept V4" }) => (
  <Card className="space-y-3">
    <div className="aspect-video rounded-xl bg-gradient-to-br from-slate-700 to-slate-900" />
    <div className="flex items-center justify-between">
      <h4 className="font-medium">{name}</h4>
      <button className="text-xs text-accent">Send to presentation</button>
    </div>
    <p className="text-xs text-slate-400">Dark Elegant • Living Room • Version 4 • 2026-03-20</p>
    <div className="flex gap-2 text-xs">
      <button className="rounded-lg border border-border px-2 py-1">Favorite</button>
      <button className="rounded-lg border border-border px-2 py-1">Compare</button>
      <button className="rounded-lg border border-border px-2 py-1">Approve</button>
    </div>
  </Card>
);

export const CompareDrawer = () => <Card className="text-sm text-slate-300">Compare mode: select up to 3 concepts and inspect style, materials, lighting, and realism metadata side-by-side.</Card>;
export const RevisionCard = () => <Card><p className="text-sm">Client requested warmer lighting near reception desk and lower furniture density around circulation path.</p><p className="mt-2 text-xs text-slate-400">Open • High Priority • Requested by Client</p></Card>;
export const CommentThread = () => <Card><p className="text-sm">Client: Can we test travertine on the feature wall?</p><p className="mt-2 text-sm">Architect (Internal): produce 2 alternatives with soft-copper fixtures.</p></Card>;
export const PresentationSection = ({ title = "Selected Concept Boards" }) => <Card><h3 className="font-semibold">{title}</h3><div className="mt-3 grid gap-3 md:grid-cols-2"><div className="aspect-video rounded-xl bg-slate-800"/><div className="aspect-video rounded-xl bg-slate-800"/></div></Card>;
export const BillingCard = ({ tier = "Pro" }) => <Card><p className="text-xs text-slate-400">Plan</p><p className="text-xl font-semibold">{tier}</p><p className="mt-1 text-sm text-slate-400">Architectural workflow credits included.</p></Card>;
export const EmptyState = ({ label = "No data yet" }) => <Card className="py-10 text-center text-slate-400">{label}</Card>;
export const PremiumLoadingState = () => <Card><div className="h-5 w-1/2 animate-pulse rounded bg-slate-700" /><div className="mt-3 h-20 animate-pulse rounded bg-slate-800"/></Card>;
export const FileUploader = () => <Card><p className="text-sm font-medium">Drag and drop files here</p><p className="text-xs text-slate-400">Floor plan images/PDFs, space photos, reference and material inspiration files supported.</p><div className="mt-3 rounded-xl border border-dashed border-border p-6 text-center text-sm text-slate-400">Drop files or browse</div></Card>;
export const FilterBar = () => <Card className="flex flex-wrap items-center justify-between gap-2 text-sm"><span>Search • filter by project type/status • sort by updated date</span><button className="rounded-lg border border-border px-3 py-1">Grid / Table</button></Card>;
export const DataTable = () => <Card><table className="w-full text-sm"><thead><tr className="text-left text-slate-400"><th className="py-2">Name</th><th>Status</th><th>Concepts</th><th>Updated</th></tr></thead><tbody><tr className="border-t border-border/60"><td className="py-3">Atelier Office</td><td>In Review</td><td>12</td><td>2026-03-20</td></tr></tbody></table></Card>;
export const ModalSheet = () => <Card>Modal/Sheet pattern placeholder for project actions.</Card>;
export const ConfirmDialog = () => <Card>Confirm dialog pattern placeholder for destructive actions.</Card>;
