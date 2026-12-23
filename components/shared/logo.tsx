import Link from "next/link";
import { HandHeart } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5 group", className)} aria-label="IndiaZakat home">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-soft transition-transform group-hover:scale-105">
        <HandHeart className="h-5 w-5" strokeWidth={2.25} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-0.5">
          <span
            className={cn(
              "rounded-md bg-brand px-1.5 py-0.5 text-[15px] font-bold tracking-tight text-brand-foreground"
            )}
          >
            IndiaZakat
          </span>
          <span className={cn("text-[15px] font-medium", dark ? "text-white/70" : "text-muted-foreground")}>
            .com
          </span>
        </span>
        <span className={cn("mt-0.5 text-[10px] font-medium tracking-wide", dark ? "text-white/50" : "text-muted-foreground")}>
          On the path of self-sustenance
        </span>
      </span>
    </Link>
  );
}
