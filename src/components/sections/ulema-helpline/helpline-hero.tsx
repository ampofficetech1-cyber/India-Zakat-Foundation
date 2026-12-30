import { Clock, Phone, Sparkles } from "lucide-react";

import { helplineInfo } from "@/lib/data/ulema-helpline";
import { HelplineCallActions } from "@/components/sections/ulema-helpline/helpline-actions";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";

export function HelplineHero() {
  return (
    <>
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

        <div className="container-page relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white/90 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              {helplineInfo.eyebrow}
            </span>

            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Ulema <span className="text-brand">Zakat Helpline</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]">
              {helplineInfo.subtitle}
            </p>

            <div className="mt-7 w-full lg:w-auto">
              <HelplineCallActions />
            </div>

            <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-emerald-300 sm:text-sm">
              <Clock className="h-4 w-4 shrink-0" />
              <span>Available between {helplineInfo.hours}</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-6 text-center backdrop-blur-sm sm:p-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/15 px-3 py-1 text-xs font-semibold text-brand">
                <Sparkles className="h-3.5 w-3.5" />
                {helplineInfo.ramzanLabel}
              </div>

              <a
                href={helplineInfo.telHref}
                className="mt-5 flex items-center justify-center gap-2.5 text-3xl font-bold tabular-nums tracking-tight text-white transition-colors hover:text-brand sm:text-4xl"
              >
                <Phone className="h-6 w-6 text-brand" />
                {helplineInfo.phoneFormatted}
              </a>

              <p className="mt-2 text-xs font-medium text-white/75 sm:text-sm">
                Available: {helplineInfo.hours} &bull; {helplineInfo.windowLabel}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-5">
                {helplineInfo.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-3"
                  >
                    <p className="text-lg font-bold text-brand sm:text-xl">{stat.value}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-white/75">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-card py-12 sm:py-16">
        <div className="container-page max-w-4xl text-center">
          <Reveal>
            <Badge variant="success" className="h-7 px-3.5 text-xs font-semibold uppercase tracking-wide">
              Ramzan Special Service &bull; Ramzan Mubarak
            </Badge>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Do you need guidance on Zakat?{" "}
              <span className="text-brand-hover">Call our FREE Ulema Helpline!</span>
            </h2>

            <div className="mt-6 space-y-4 text-left text-sm leading-relaxed text-muted-foreground sm:text-center sm:text-base">
              {helplineInfo.introParagraphs.map((paragraph, i) => (
                <p
                  key={paragraph}
                  className={i === helplineInfo.introParagraphs.length - 1 ? "font-medium text-foreground" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
