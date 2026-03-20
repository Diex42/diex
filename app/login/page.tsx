import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return <main className="grid min-h-screen place-items-center p-6"><Card className="w-full max-w-md"><h1 className="text-2xl font-semibold">Welcome back</h1><p className="mt-2 text-sm text-slate-400">Sign in to ArchVision AI</p><form className="mt-6 space-y-3"><input className="w-full rounded-xl border border-border bg-background px-3 py-2" placeholder="Email"/><input type="password" className="w-full rounded-xl border border-border bg-background px-3 py-2" placeholder="Password"/><label className="flex items-center gap-2 text-sm text-slate-300"><input type="checkbox"/> Remember me</label><Button className="w-full">Login</Button></form><div className="mt-4 text-sm text-slate-400"><Link href="/register">Create account</Link> • <Link href="#">Forgot password</Link></div></Card></main>;
}
