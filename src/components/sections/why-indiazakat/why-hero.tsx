import Link from "next/link";
import { ArrowRight, Building2, FileCheck2, HandCoins, ShieldCheck } from "lucide-react";

import { whyHero, whyTrustSnapshot, whyVerse } from "@/lib/data/why-indiazakat";
import { Reveal } from "@/components/shared/reveal";
import { StatCard } from "@/components/shared/StatCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const snapshotIcons = [HandCoins, Building2, ShieldCheck, FileCheck2];

export function WhyHero() {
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

        <div className="container-page relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 sm:text-[13px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              {whyHero.eyebrow}
            </span>

            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Faith. <span className="text-brand">Governance.</span> Transparency.
            </h1>

            <p className="mt-3 text-balance text-base font-semibold text-emerald-300 sm:text-lg">
              {whyHero.subtitle}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
              {whyHero.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button size="lg" asChild className="shadow-glow">
                <Link href={whyHero.primaryCta.href}>
                  {whyHero.primaryCta.label} <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/25 text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href={whyHero.secondaryCta.href}>{whyHero.secondaryCta.label}</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6">
              <div className="mb-4 flex items-center justify-center gap-2 border-b border-white/10 pb-3.5 lg:justify-start">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
                  {whyHero.snapshotTitle}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {whyTrustSnapshot.map((metric, i) => (
                  <StatCard
                    key={metric.label}
                    label={metric.label}
                    value={metric.value}
                    icon={snapshotIcons[i]}
                    tone={metric.tone}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-card py-12 sm:py-14">
        <div className="container-page max-w-4xl text-center">
          <Reveal>
            <p
              dir="rtl"
              lang="ar"
              className="text-xl font-semibold leading-loose text-foreground sm:text-2xl sm:leading-loose"
            >
              {whyVerse.arabic}
            </p>
            <Separator className="mx-auto my-5 w-16 bg-brand" />
            <blockquote className="mx-auto max-w-3xl text-balance text-base italic leading-relaxed text-muted-foreground">
              &ldquo;{whyVerse.translation}&rdquo;
            </blockquote>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-success">
              &mdash; {whyVerse.reference}
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-relaxed text-foreground">
              {whyVerse.footnote}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
