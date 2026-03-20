import { Card } from "@/components/ui/card";

export default function WalkthroughPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">3D Walkthrough</h1>
      <Card className="aspect-[16/8]"><div className="flex h-full items-center justify-center text-slate-400">Main viewer area (future 3D integration placeholder)</div></Card>
      <div className="grid gap-3 md:grid-cols-5">{["Camera presets", "Lighting mode switch", "Material mode selector", "Fullscreen", "Room navigation"].map((i) => <Card key={i}>{i}</Card>)}</div>
      <Card><h3 className="font-semibold">Hotspots</h3><ul className="mt-2 text-sm text-slate-300"><li>Lobby entrance</li><li>Reception desk</li><li>Feature wall</li></ul></Card>
      <Card>Status options: walkthrough available • processing • coming soon</Card>
    </div>
  );
}
