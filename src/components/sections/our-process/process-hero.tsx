import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";

import { processHeroData } from "@/lib/data/our-process";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function ProcessHero() {
  return (
    <section className="relative overflow-hidden bg-secondary py-14 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-16 h-80 w-80 rounded-full bg-success/15 blur-3xl"
      />

      <div className="container-page relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
            <ClipboardCheck className="h-3.5 w-3.5 shrink-0 text-brand" />
            {processHeroData.eyebrow}
          </span>

          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            {processHeroData.titlePrefix}{" "}
            <span className="text-brand">{processHeroData.titleHighlight}</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            {processHeroData.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button size="lg" asChild className="shadow-glow">
              <Link href="/raise-cause">
                Raise a Cause <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href="#required-documents">Required Documents</a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Verification Standards at a Glance
            </p>
            <ul className="mt-4 divide-y divide-white/10">
              {processHeroData.highlights.map((item) => (
                <li key={item.title} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/75">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
