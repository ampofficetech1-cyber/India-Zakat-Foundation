import Link from "next/link";
import { ArrowRight, HandCoins, Heart, MapPin, Users } from "lucide-react";

import { whoWeAreHero, whoWeAreMetrics, whoWeAreVerse } from "@/lib/data/who-we-are";
import { Reveal } from "@/components/shared/reveal";
import { StatCard } from "@/components/shared/StatCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const metricIcons = [Users, Heart, MapPin, HandCoins];

export function WhoWeAreHero() {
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white/90 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              {whoWeAreHero.eyebrow}
            </span>

            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              India&apos;s 1st{" "}
              <span className="text-brand">Zakat-based Crowdfunding</span> Platform
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-[17px]">
              IndiaZakat is India&apos;s 1st Zakat-based crowdfunding platform started by{" "}
              <span className="font-medium text-white">
                Association of Muslim Professionals (AMP)
              </span>
              , with a view to bringing the Zakat Seekers and Zakat Givers on a single digital
              platform. It mobilizes Zakat, Sadaqah, Fitrah, and other charitable contributions
              collectively and transparently, channelizing them effectively to support the poor and
              underprivileged.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button size="lg" asChild className="shadow-glow">
                <Link href={whoWeAreHero.ctaHref}>
                  {whoWeAreHero.ctaLabel} <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6">
              <div className="mb-4 flex items-center justify-center gap-2 border-b border-white/10 pb-3.5 lg:justify-start">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
                  {whoWeAreHero.trustBadge}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {whoWeAreMetrics.map((metric, i) => (
                  <StatCard
                    key={metric.label}
                    label={metric.label}
                    value={metric.value}
                    icon={metricIcons[i]}
                    tone={metric.tone}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-card py-12 sm:py-14">
        <div className="container-page max-w-3xl text-center">
          <Reveal>
            <p
              dir="rtl"
              lang="ar"
              className="text-2xl font-semibold leading-loose text-foreground sm:text-3xl sm:leading-loose"
            >
              {whoWeAreVerse.arabic}
            </p>
            <Separator className="mx-auto my-5 w-16 bg-brand" />
            <blockquote className="text-balance text-base italic leading-relaxed text-muted-foreground sm:text-lg">
              &ldquo;{whoWeAreVerse.translation}&rdquo;
            </blockquote>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-success">
              &mdash; {whoWeAreVerse.reference}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
