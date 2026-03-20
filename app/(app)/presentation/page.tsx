import { Card } from "@/components/ui/card";
import { PresentationSection } from "@/components/domain/system-components";

export default function PresentationPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Client Presentation</h1>
      <Card><h3 className="text-xl font-medium">Project Cover</h3><p className="text-sm text-slate-400">Bosphorus Residence Interior Direction • prepared by ArchVision Studio.</p></Card>
      <Card><h3 className="font-medium">Project summary</h3><p className="mt-2 text-sm text-slate-300">Selected concepts, material direction, and architect notes for client review.</p></Card>
      <PresentationSection title="Selected concept boards" />
      <PresentationSection title="Before / after visual section" />
      <Card><h3 className="font-medium">Client actions</h3><div className="mt-3 grid gap-2 md:grid-cols-2 text-sm">{["Like a concept", "Leave feedback", "Request revision", "Approve concept", "Download PDF if allowed"].map((a) => <div key={a} className="rounded-xl border border-border p-2">{a}</div>)}</div></Card>
      <Card><h3 className="font-medium">Presentation settings panel</h3><div className="mt-3 grid gap-2 md:grid-cols-2 text-sm">{["Share link toggle", "Password protection", "Expiry date", "Branding logo", "Custom intro note", "Allow comments toggle", "Allow PDF download toggle", "White label mode"].map((s) => <label key={s} className="rounded-xl border border-border p-2"><input type="checkbox" className="mr-2" />{s}</label>)}</div></Card>
    </div>
  );
}
