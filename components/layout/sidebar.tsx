import Link from "next/link";

const links = [
  ["Overview", "/dashboard"], ["Projects", "/projects"], ["New Project", "/projects/new"], ["AI Concepts", "/ai-concepts"], ["3D Walkthrough", "/walkthrough"], ["Revisions", "/revisions"], ["Client Presentation", "/presentation"], ["Style Library", "/styles"], ["Upload Manager", "/uploads"], ["Team Members", "/team"], ["Billing", "/billing"], ["Settings", "/settings"], ["Admin Panel", "/admin"]
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border/60 bg-[#0b0f15] p-4">
      <Link href="/" className="mb-6 block text-xl font-semibold tracking-tight"><span className="gradient-text">ArchVision AI</span></Link>
      <nav className="space-y-1">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="block rounded-xl px-3 py-2 text-sm text-slate-300 transition hover:bg-card hover:text-white">{label}</Link>
        ))}
      </nav>
    </aside>
  );
}
