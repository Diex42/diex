import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  return <main className="grid min-h-screen place-items-center p-6"><Card className="w-full max-w-lg"><h1 className="text-2xl font-semibold">Create your studio account</h1><form className="mt-6 grid gap-3"><input className="rounded-xl border border-border bg-background px-3 py-2" placeholder="Full name"/><input className="rounded-xl border border-border bg-background px-3 py-2" placeholder="Company name"/><input className="rounded-xl border border-border bg-background px-3 py-2" placeholder="Email"/><input type="password" className="rounded-xl border border-border bg-background px-3 py-2" placeholder="Password"/><select className="rounded-xl border border-border bg-background px-3 py-2"><option>Architect</option><option>Interior Designer</option><option>Studio</option><option>Agency</option></select><label className="text-sm text-slate-300"><input type="checkbox" className="mr-2"/>I accept terms</label><Button>Create account</Button></form></Card></main>;
}
