import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  const ink = dark ? "text-white" : "text-foreground";
  const sub = dark ? "text-white/90" : "text-foreground/85";

  return (
    <Link
      href="/"
      className={cn("group inline-flex flex-col items-start leading-none sm:items-center", className)}
      aria-label="IndiaZakat.com — Transforming Lives. Together."
    >
      <span className="flex items-center gap-1.5">
        <svg
          viewBox="0 0 36 36"
          className="h-7 w-7 shrink-0 transition-transform group-hover:scale-105 sm:h-8 sm:w-8"
          aria-hidden="true"
        >
          <circle cx="18" cy="18" r="18" className="fill-primary" />
          <path
            d="M11 10.5H25V13.8L15.6 22.3H25V25.5H10.8V22.2L20.1 13.7H11V10.5Z"
            className="fill-primary-foreground"
          />
        </svg>
        <span className="text-[18px] font-extrabold tracking-tight sm:text-[21px]">
          <span className={ink}>India</span>
          <span className="text-primary">Zakat</span>
          <span className={ink}>.com</span>
        </span>
      </span>

      <span className={cn("mt-1 text-[10px] font-medium tracking-tight sm:text-[10.5px]", sub)}>
        Transforming Lives. Together.
      </span>
      <span className={cn("mt-0.5 text-[10px] font-semibold tracking-tight sm:text-[11px]", sub)}>
        An Initiative of Association of Muslim Professionals
      </span>
    </Link>
  );
}
