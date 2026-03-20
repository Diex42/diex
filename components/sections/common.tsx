import { Card } from "@/components/ui/card";

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return <div className="mb-6"><h2 className="text-2xl font-semibold">{title}</h2>{subtitle && <p className="mt-2 text-sm text-slate-400">{subtitle}</p>}</div>;
}

export function StatsCard({ title, value }: { title: string; value: string }) {
  return <Card><p className="text-xs uppercase tracking-wide text-slate-400">{title}</p><p className="mt-2 text-2xl font-semibold">{value}</p></Card>;
}
