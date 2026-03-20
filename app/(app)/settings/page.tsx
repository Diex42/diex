import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Settings</h1>
      <div className="flex flex-wrap gap-2">{["Profile", "Company", "Branding", "Notifications", "Security", "Integrations"].map((t) => <button key={t} className="rounded-xl border border-border px-3 py-1 text-sm">{t}</button>)}</div>
      <Card><h3 className="font-semibold">Branding</h3><div className="mt-3 grid gap-3 md:grid-cols-2"><input className="rounded-xl border border-border bg-background px-3 py-2" placeholder="Company logo URL" /><input className="rounded-xl border border-border bg-background px-3 py-2" placeholder="Accent color" /><input className="rounded-xl border border-border bg-background px-3 py-2" placeholder="Presentation footer text" /><label className="rounded-xl border border-border p-2 text-sm"><input type="checkbox" className="mr-2" />Enable white-label preferences</label></div></Card>
    </div>
  );
}
