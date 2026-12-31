import { Compass, ExternalLink, Sparkles } from "lucide-react";

import { conferenceInfo } from "@/lib/data/zakat-conference";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function ConferenceHero() {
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand" />
              {conferenceInfo.eyebrow}
            </span>

            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              International <span className="text-brand">Zakat Conference 2026</span>
            </h1>

            <p className="mt-3 text-balance text-base font-semibold text-emerald-300 sm:text-lg">
              {conferenceInfo.subtitle}
            </p>

            <p className="mt-4 text-xs font-medium text-white/75 sm:text-sm">
              Organized by <span className="font-semibold text-white">{conferenceInfo.organizedBy}</span>
              {" · "}In Association with{" "}
              <span className="font-semibold text-white">{conferenceInfo.inAssociationWith}</span>
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button size="lg" asChild className="shadow-glow">
                <a
                  href={conferenceInfo.registrationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register Now <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/25 text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <a href="#sessions">View 6 Sessions</a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                <Compass className="h-4 w-4" />
                Conference Vision
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                {conferenceInfo.vision}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4 text-xs font-semibold text-emerald-300">
                <span className="rounded-full bg-white/10 px-3 py-1">6 Focused Sessions</span>
                <span className="rounded-full bg-white/10 px-3 py-1">AMU · AMP · IndiaZakat</span>
                <span className="rounded-full bg-white/10 px-3 py-1">National Action Roadmap</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-card py-12 sm:py-14">
        <div className="container-page max-w-4xl text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-success">
              Why This Conference Matters
            </p>
            <Separator className="mx-auto my-4 w-16 bg-brand" />
            <div className="space-y-4 text-left text-sm leading-relaxed text-muted-foreground sm:text-center sm:text-base">
              <p>{conferenceInfo.whyMatters[0]}</p>
              <p className="font-semibold text-foreground">{conferenceInfo.whyMatters[1]}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
