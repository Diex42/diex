import { Card } from "@/components/ui/card";
import { ConceptCard, CompareDrawer, UploadCard, RevisionCard } from "@/components/domain/system-components";

export default function ProjectDetailPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Bosphorus Residence Interior Concept</h1>
      <div className="flex flex-wrap gap-2">{["Overview", "Uploads", "AI Concepts", "Revisions", "Client Presentation", "Activity", "Settings"].map((t) => <button key={t} className="rounded-xl border border-border px-3 py-1 text-sm">{t}</button>)}</div>

      <Card>
        <h3 className="font-semibold">Overview</h3>
        <p className="mt-2 text-sm text-slate-400">Client: Selin Yalçın • Status: In Review • Styles: Luxury Modern, Warm Natural • Concept count: 12</p>
        <div className="mt-3 grid gap-3 md:grid-cols-3"><div className="aspect-video rounded-xl bg-slate-800" /><div className="aspect-video rounded-xl bg-slate-800" /><div className="aspect-video rounded-xl bg-slate-800" /></div>
      </Card>

      <Card><h3 className="mb-2 font-semibold">Uploads</h3><div className="grid gap-3 md:grid-cols-3">{["level-1-plan.pdf", "existing-photo-01.jpg", "material-reference.png"].map((i) => <UploadCard key={i} name={i} />)}</div></Card>
      <CompareDrawer />
      <Card><h3 className="mb-2 font-semibold">AI Concepts</h3><div className="grid gap-3 md:grid-cols-3">{[1, 2, 3, 4, 5, 6].map((i) => <ConceptCard key={i} name={`Concept V${i}`} />)}</div></Card>
      <RevisionCard />
    </div>
  );
}
