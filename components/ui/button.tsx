import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn("rounded-xl px-4 py-2 text-sm font-medium transition hover:opacity-90 disabled:opacity-50 bg-accent text-background", className)} {...props} />;
}
