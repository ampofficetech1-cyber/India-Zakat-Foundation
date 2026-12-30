import { Phone } from "lucide-react";

import { helplineInfo, helplineIntent, helplineSteps } from "@/lib/data/ulema-helpline";
import { HelplineCallActions } from "@/components/sections/ulema-helpline/helpline-actions";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function HowToReachAndCta() {
  return (
    <>
      {/* 3-step open process flow (no cards) */}
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Simple Process"
            title="How to Reach the Scholars"
            description="Three simple steps to speak directly with a learned Mufti or Maulana."
          />

          <div className="relative mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-border sm:block"
            />
            {helplineSteps.map((item, i) => (
              <Reveal key={item.step} delay={i * 0.08} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-success bg-card text-sm font-bold text-success shadow-soft">
                  {item.step}
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <Badge variant="success" className="mt-3">
                  {item.highlight}
                </Badge>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Intent editorial band */}
      <section className="border-y border-border bg-card py-12 sm:py-14">
        <div className="container-page max-w-3xl text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-success">
              Our Intent
            </p>
            <p className="mt-4 text-balance text-base italic leading-relaxed text-foreground sm:text-lg">
              {helplineIntent.teamNote}
            </p>
            <p className="mt-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              &mdash; {helplineIntent.teamAttribution}
            </p>

            <Separator className="mx-auto my-6 w-16 bg-brand" />

            <blockquote className="text-balance text-sm italic leading-relaxed text-muted-foreground sm:text-base">
              &ldquo;{helplineIntent.quote}&rdquo;
            </blockquote>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-hover">
              {helplineIntent.quoteSource}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Free Consultation Bottom CTA */}
      <section className="py-12 sm:py-16">
        <div className="container-page max-w-5xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-secondary px-8 py-12 text-center text-white sm:px-14 sm:py-14">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />

              <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                Free Consultation
              </p>
              <h2 className="relative mt-3 text-balance text-3xl font-bold text-white sm:text-4xl">
                Have a Question on Zakat?
              </h2>
              <p className="relative mx-auto mt-3 max-w-xl text-balance text-sm text-white/80 sm:text-base">
                Our panel of learned scholars is now available this Ramzan to answer your questions
                free of charge, always.
              </p>

              <p className="relative mt-5 text-2xl font-bold tabular-nums tracking-wide text-brand sm:text-3xl">
                {helplineInfo.phoneRaw}
              </p>

              <div className="relative mt-7 flex justify-center">
                <HelplineCallActions showWhatsapp />
              </div>

              <p className="relative mt-4 text-xs text-white/70">Share with family &amp; friends</p>

              <Separator className="relative mx-auto my-6 max-w-md bg-white/10" />

              <p className="relative text-xs font-medium tracking-wide text-white/65">
                2026 Ulema Zakat Helpline &ndash; Powered by IndiaZakat &bull;{" "}
                <span className="text-brand">Ramzan Kareem</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Floating Call Helpline pill (clears MobileDonateBar below md) */}
      <a
        href={helplineInfo.telHref}
        aria-label={`Call Ulema Zakat Helpline at ${helplineInfo.phoneFormatted}`}
        className="fixed bottom-20 right-4 z-40 flex items-center gap-3 rounded-full border-2 border-brand bg-secondary py-2 pl-2.5 pr-4 text-white shadow-lift transition-transform hover:-translate-y-0.5 hover:shadow-glow md:bottom-6 md:right-6"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
          <Phone className="h-4 w-4" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/75">
            Call Helpline
          </span>
          <span className="text-sm font-bold tabular-nums tracking-tight text-white">
            {helplineInfo.phoneFormatted}
          </span>
        </span>
      </a>
    </>
  );
}
