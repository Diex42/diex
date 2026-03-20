import { CommentThread, RevisionCard } from "@/components/domain/system-components";
import { Card } from "@/components/ui/card";

export default function RevisionsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Revisions</h1>
      <div className="grid gap-3 md:grid-cols-4 text-sm">
        {["Open", "In Progress", "Resolved", "Rejected"].map((s) => <Card key={s}>{s}</Card>)}
      </div>
      <div className="grid gap-3 md:grid-cols-2"><RevisionCard /><RevisionCard /></div>
      <Card><h3 className="font-semibold">Threaded comments</h3><CommentThread /></Card>
    </div>
  );
}
