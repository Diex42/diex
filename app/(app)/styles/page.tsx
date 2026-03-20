import { StyleCard } from "@/components/domain/system-components";
import { Card } from "@/components/ui/card";
import { styles } from "@/lib/data";

export default function StylesPage() {
  return <div className="space-y-4"><h1 className="text-3xl font-semibold">Style Library</h1><div className="grid gap-3 md:grid-cols-3 xl:grid-cols-4">{styles.map(s=><StyleCard key={s} name={s} />)}</div><Card><h3 className="font-semibold">Custom Style Builder</h3><div className="mt-3 grid gap-3 md:grid-cols-2">{["Style name","Mood","Material keywords","Color palette","Lighting character","Furniture characteristics"].map(i=><input key={i} className="rounded-xl border border-border bg-background px-3 py-2" placeholder={i}/> )}</div></Card></div>;
}
