import { BillingCard } from "@/components/domain/system-components";
import { Card } from "@/components/ui/card";

export default function BillingPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Billing</h1>
      <div className="grid gap-3 md:grid-cols-3"><BillingCard tier="Starter" /><BillingCard tier="Pro" /><BillingCard tier="Studio" /></div>
      <Card><h3 className="font-semibold">Current plan and usage</h3><p className="mt-2 text-sm text-slate-300">Projects: 18/25 • Concepts: 246/300 • Storage: 68%</p></Card>
      <Card><h3 className="font-semibold">Invoice history</h3><p className="mt-2 text-sm text-slate-300">INV-2026-03-001 • Paid • $129</p></Card>
      <Card><h3 className="font-semibold">Payment method</h3><p className="mt-2 text-sm text-slate-300">Visa ending 4408 • Next renewal 2026-04-01</p></Card>
    </div>
  );
}
