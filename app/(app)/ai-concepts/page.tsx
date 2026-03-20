import { Card } from "@/components/ui/card";
import { ConceptCard, PremiumLoadingState } from "@/components/domain/system-components";

export default function ConceptsPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-[300px_1fr_320px]">
      <Card>
        <h2 className="font-semibold">Generation Controls</h2>
        <div className="mt-3 space-y-2 text-sm text-slate-300">
          {["Room type", "Style", "Prompt enhancement", "Material direction", "Color palette", "Mood", "Lighting", "Furniture amount", "Layout preservation", "Render realism"].map((i) => (
            <input key={i} className="w-full rounded-lg border border-border bg-background px-2 py-2" placeholder={i} />
          ))}
          <button className="w-full rounded-xl bg-accent px-3 py-2 text-background">Generate Concepts</button>
        </div>
      </Card>

      <div className="space-y-3">
        <Card><h3 className="font-semibold">Generation History</h3><p className="text-sm text-slate-400">V6 generated 6m ago • layout preserved • high-end realism on</p></Card>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{[1, 2, 3, 4, 5, 6].map((i) => <ConceptCard key={i} name={`Generated ${i}`} />)}</div>
        <PremiumLoadingState />
      </div>

      <Card>
        <h3 className="font-semibold">Metadata & Notes</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          <li>• warm luxury living room with travertine details</li>
          <li>• modern minimalist office with wood slat walls</li>
          <li>• elegant clinic reception with soft lighting</li>
          <li>• premium restaurant with dark bronze finishes</li>
        </ul>
        <textarea className="mt-3 w-full rounded-xl border border-border bg-background p-2 text-sm" rows={7} placeholder="Internal notes..." />
      </Card>
    </div>
  );
}
