import { Card } from "@/components/ui/card";
import { FileUploader, StyleCard } from "@/components/domain/system-components";
import { styles } from "@/lib/data";

export default function NewProjectPage() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-semibold">New Project Wizard</h1>
      <div className="grid gap-2 md:grid-cols-7">
        {["Basic Info", "Upload Files", "Project Type", "Room Types", "Style Selection", "AI Generation Preferences", "Review & Create"].map((s, i) => (
          <Card key={s} className="py-3 text-center text-xs">{i + 1}. {s}</Card>
        ))}
      </div>

      <Card>
        <h3 className="mb-3 font-semibold">Basic info</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {["Project name", "Client name", "Location", "Project category", "Total area (sqm)", "Notes"].map((f) => (
            <input key={f} className="rounded-xl border border-border bg-background px-3 py-2" placeholder={f} />
          ))}
          <textarea className="rounded-xl border border-border bg-background px-3 py-2 md:col-span-2" placeholder="Project description" />
        </div>
      </Card>

      <FileUploader />

      <Card>
        <h3 className="mb-3 font-semibold">Room types</h3>
        <div className="grid gap-2 md:grid-cols-4 text-sm">
          {["Living Room", "Bedroom", "Kitchen", "Bathroom", "Office", "Reception", "Waiting Area", "Restaurant Hall", "Retail Area", "Exterior", "Custom"].map((r) => (
            <label key={r} className="rounded-xl border border-border p-2"><input type="checkbox" className="mr-2" />{r}</label>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="mb-3 font-semibold">Style selection</h3>
        <div className="grid gap-3 md:grid-cols-4">{styles.map((s) => <StyleCard key={s} name={s} />)}</div>
      </Card>

      <Card>
        <h3 className="mb-3 font-semibold">AI generation preferences</h3>
        <div className="grid gap-3 md:grid-cols-2 text-sm">
          {["Number of concepts (2/4/6/8)", "Mood intensity", "Material richness", "Lighting mood", "Furniture density", "Color palette preference"].map((f) => <input key={f} className="rounded-xl border border-border bg-background px-3 py-2" placeholder={f} />)}
          <label className="rounded-xl border border-border p-2"><input type="checkbox" className="mr-2" />Keep original layout</label>
          <label className="rounded-xl border border-border p-2"><input type="checkbox" className="mr-2" />High-end realism</label>
        </div>
      </Card>
    </div>
  );
}
