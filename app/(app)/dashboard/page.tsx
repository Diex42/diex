import { SectionTitle, StatsCard } from "@/components/sections/common";
import { Card } from "@/components/ui/card";
import { projects } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <SectionTitle title="Welcome back, Arda" subtitle="Your studio dashboard for concept production, revision flow, and client approvals." />
      <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
        {[
          ["Projects created this month", "18"],
          ["Concepts generated", "246"],
          ["Client approval rate", "78%"],
          ["Active presentations", "9"],
          ["Storage usage", "68%"],
          ["Subscription status", "Studio"]
        ].map(([t, v]) => <StatsCard key={t} title={t} value={v} />)}
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="mb-3 font-semibold">Recent projects</h3>
          <div className="space-y-2 text-sm">
            {projects.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center justify-between border-b border-border/50 py-2">
                <div><p>{p.name}</p><p className="text-xs text-slate-400">{p.client} • {p.type}</p></div>
                <span className="text-slate-400">{p.status}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="mb-3 font-semibold">Team activity</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>Ece generated 4 concepts for Nova Clinic.</li>
            <li>Onur shared presentation link for Bosphorus Residence.</li>
            <li>Client requested revision on lighting mood.</li>
          </ul>
        </Card>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        {["New Project", "Upload Floor Plan", "Generate AI Concepts", "Create Client Presentation", "Invite Team Member"].map((q) => <Card key={q} className="text-sm">{q}</Card>)}
      </div>
    </div>
  );
}
