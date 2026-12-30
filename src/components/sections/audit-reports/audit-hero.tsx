import { CheckCircle2, Info } from "lucide-react";

import { auditIntro } from "@/lib/data/audit-reports";
import { Callout } from "@/components/shared/Callout";
import { Reveal } from "@/components/shared/reveal";

export function AuditHero() {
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
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 sm:text-[13px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              {auditIntro.eyebrow}
            </span>

            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Financial <span className="text-brand">Transparency</span> &amp; Audited Reports
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75">
              {auditIntro.heroDescription}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
                Institutional Accountability
              </p>
              <dl className="mt-4 divide-y divide-white/10">
                {auditIntro.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-start justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="flex items-center gap-2 text-white/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                      {fact.label}
                    </dt>
                    <dd className="text-right font-semibold text-white">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-card py-10 sm:py-12">
        <div className="container-page max-w-4xl space-y-4">
          <Reveal className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {auditIntro.overviewParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="pt-2">
            <Callout tone="info" icon={Info} title="FY 2023–24 Update">
              {auditIntro.extractNotice}
            </Callout>
          </Reveal>
        </div>
      </section>
    </>
  );
}
