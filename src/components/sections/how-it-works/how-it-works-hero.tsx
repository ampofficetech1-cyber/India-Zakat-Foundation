import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function HowItWorksHero() {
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

      <div className="container-page relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 sm:text-[13px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            How IndiaZakat.com Works
          </span>

          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            What is <span className="text-brand">IndiaZakat.com?</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80">
            IndiaZakat.com is India&apos;s first Zakat-based crowdfunding platform. It seeks to bring
            Zakat Seekers &amp; Zakat Donors on one transparent platform and aims to liberate Indian
            Muslims from poverty &amp; illiteracy through collective Zakat across Education, Medical
            Treatment, Livelihood Assistance, Disaster Relief, and other needs.
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
            Launched by Association of Muslim Professionals (AMP) in April 2020, the platform
            charges 0% fee to Donors or Seekers — self-funded by AMP Members and backed by 200+ AMP
            Chapters.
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
              <Link href="/causes">Explore Verified Causes</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
              How IndiaZakat.com Works
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
              IndiaZakat.com connects Zakat Givers to verified Zakat Causes raised by beneficiaries
              individually or through NGOs. Zakat seekers raise a cause as per procedure, and once
              the cause meets IndiaZakat&apos;s legal as well as Shariah requirements, it is approved
              to go live on the platform for Zakat as well as non-Zakat donations.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
