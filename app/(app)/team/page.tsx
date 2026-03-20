import { Card } from "@/components/ui/card";

export default function TeamPage() {
  return <div className="space-y-4"><h1 className="text-3xl font-semibold">Team Members</h1><div className="grid gap-3 md:grid-cols-5">{["Owner","Admin","Architect","Designer","Viewer"].map(r=><Card key={r}>{r}</Card>)}</div><Card><p>Invite team member • assign projects • permissions • activity feed • collaborative notes</p></Card></div>;
}
