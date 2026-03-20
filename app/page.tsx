import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { pricingPlans } from "@/lib/data";

const steps = [
  "Upload your plan or space photos",
  "Choose room type and design style",
  "Generate AI concept variations",
  "Review, revise, and share with clients"
];

const features = [
  "Plan Upload",
  "AI Style Generation",
  "Multiple Concept Variations",
  "Revision Tracking",
  "Client Presentation Links",
  "PDF Presentation Export",
  "Team Collaboration",
  "White Label Presentation"
];

export default function Home() {
  return (
    <div>
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <h1 className="text-xl font-semibold gradient-text">ArchVision AI</h1>
        <nav className="flex gap-5 text-sm text-slate-300">
          {["Features", "Solutions", "Pricing", "Demo Project", "About", "Contact", "Login", "Register"].map((i) => (
            <Link key={i} href={i === "Login" || i === "Register" ? `/${i.toLowerCase()}` : `/${i.toLowerCase().replace(" ", "-")}`}>
              {i}
            </Link>
          ))}
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-14 pt-10 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Premium architectural AI workspace</p>
          <h2 className="mt-4 text-5xl font-semibold leading-tight">Turn Floor Plans Into Client-Ready Architectural Presentations</h2>
          <p className="mt-5 text-slate-300">Upload plans, generate AI-powered concept variations, organize revisions, and present projects beautifully to clients.</p>
          <div className="mt-8 flex gap-3"><Button>Start Free Trial</Button><Button className="border border-border bg-card text-foreground">View Demo Project</Button></div>
        </div>
        <Card className="space-y-3 p-4">
          <div className="rounded-xl bg-slate-800 p-4">Uploaded floor plan: Bosphorus Residence / Level 01</div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="aspect-video rounded-lg bg-gradient-to-br from-slate-700 to-slate-900" />)}
          </div>
          <div className="rounded-xl bg-slate-900 p-4 text-sm">Presentation preview • style: Luxury Modern • client link ready</div>
        </Card>
      </section>

      <main className="mx-auto max-w-7xl space-y-12 px-6 pb-20">
        <section className="rounded-2xl border border-border/70 p-5 text-center text-sm text-slate-400">Trusted by architecture studios, interior design teams, fit-out firms, and visualization departments.</section>
        <section><h3 className="mb-4 text-2xl font-semibold">How it works</h3><div className="grid gap-3 md:grid-cols-4">{steps.map((s, i) => <Card key={s}><p className="text-xs text-accent">Step {i + 1}</p><p className="mt-2 text-sm">{s}</p></Card>)}</div></section>
        <section><h3 className="mb-4 text-2xl font-semibold">Core features</h3><div className="grid gap-3 md:grid-cols-4">{features.map((f) => <Card key={f} className="text-sm">{f}</Card>)}</div></section>
        <section><h3 className="mb-4 text-2xl font-semibold">Before / after concept showcase</h3><div className="grid gap-3 md:grid-cols-2"><Card><div className="aspect-video rounded-xl bg-slate-800"/><p className="mt-3 text-sm">Before: Existing shell and circulation constraints</p></Card><Card><div className="aspect-video rounded-xl bg-gradient-to-br from-slate-700 to-slate-900"/><p className="mt-3 text-sm">After: Dark Elegant concept with warm layered lighting</p></Card></div></section>
        <section><h3 className="mb-4 text-2xl font-semibold">Use cases by industry</h3><div className="grid gap-3 md:grid-cols-3">{["Residential Interiors", "Offices & Workspaces", "Restaurants & Cafes", "Clinics & Healthcare Spaces", "Retail Stores", "Hospitality Projects"].map((u) => <Card key={u}>{u}</Card>)}</div></section>
        <section className="grid gap-3 md:grid-cols-2"><Card><h3 className="text-xl font-semibold">Workflow for architects</h3><p className="mt-2 text-sm text-slate-400">Upload -> style direction -> generate -> internal review -> client presentation -> revision management -> approval.</p></Card><Card><h3 className="text-xl font-semibold">Client collaboration</h3><p className="mt-2 text-sm text-slate-400">Share secure links, collect feedback, request revisions, and approve concepts in one refined presentation space.</p></Card></section>
        <section><h3 className="mb-4 text-2xl font-semibold">Pricing plans</h3><div className="grid gap-3 md:grid-cols-3">{pricingPlans.map((p) => <Card key={p.name}><h4 className="text-xl font-semibold">{p.name}</h4><p className="text-sm text-slate-400">{p.description}</p><p className="mt-3 text-3xl font-semibold">{p.price}<span className="text-sm text-slate-400">/mo</span></p><ul className="mt-3 space-y-1 text-sm text-slate-300">{p.features.map((f) => <li key={f}>• {f}</li>)}</ul></Card>)}</div></section>
        <section><h3 className="mb-4 text-2xl font-semibold">Testimonials</h3><div className="grid gap-3 md:grid-cols-3">{["Reduced concept turnaround from 5 days to same-day.", "Client approvals became significantly faster.", "Presentation quality now matches our studio brand."].map((t,i) => <Card key={i} className="text-sm text-slate-300">“{t}”</Card>)}</div></section>
        <section><h3 className="mb-4 text-2xl font-semibold">FAQ</h3><div className="grid gap-3 md:grid-cols-2">{["Can we preserve original layout?", "Can clients request revisions?", "Does it support team collaboration?", "Can we export branded PDFs?"].map((q) => <Card key={q} className="text-sm">{q}</Card>)}</div></section>
        <section><Card className="text-center"><h3 className="text-2xl font-semibold">Prepare your next architectural presentation with confidence.</h3><p className="mt-3 text-slate-400">Generate concepts. Compare variations. Share premium client experiences.</p><div className="mt-5"><Button>Start Free Trial</Button></div></Card></section>
      </main>

      <footer className="border-t border-border/60 py-10 text-center text-sm text-slate-500">© 2026 ArchVision AI • Precision tools for architects and interior designers.</footer>
    </div>
  );
}
