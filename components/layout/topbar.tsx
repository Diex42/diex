import { Bell, Search } from "lucide-react";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/50 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-2 text-sm text-slate-300">
          <Search className="h-4 w-4" /> Search projects, concepts, clients...
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-300">
          <Bell className="h-5 w-5" /> Arch Studio Team
        </div>
      </div>
    </header>
  );
}
