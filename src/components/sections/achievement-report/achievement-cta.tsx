import Link from "next/link";
import { ArrowRight, FileCheck2, HeartHandshake } from "lucide-react";

import { Button } from "@/components/ui/button";

export function AchievementCta() {
  return (
    <section className="relative overflow-hidden bg-secondary py-12 sm:py-14">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
      <div className="container-page relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Be Part of Our Next Chapter of Impact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
            Support a verified cause directly with 0% platform fees, or inspect our independently
            audited annual financial statements.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" asChild className="shadow-glow">
            <Link href="/causes">
              <HeartHandshake className="h-4 w-4" /> Donate Now{" "}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/25 text-white hover:bg-white/10 hover:text-white"
            asChild
          >
            <Link href="/about/audit-reports">
              <FileCheck2 className="h-4 w-4" /> Audit Reports
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
