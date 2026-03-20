import { StatsCard } from "@/components/sections/common";
import { Card } from "@/components/ui/card";

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Admin Panel</h1>
      <div className="grid gap-3 md:grid-cols-3">{["User list", "Subscription overview", "Project statistics", "AI generation volume", "Storage usage", "Support requests", "Featured demo projects"].map((t, i) => <StatsCard key={t} title={t} value={String((i + 1) * 114)} />)}</div>
      <Card>Operations view for user lifecycle, usage metrics, and support monitoring.</Card>
    </div>
  );
}
