import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Phone } from "lucide-react";

import {
  questionsOnZakatHero,
  zakatQuestions,
} from "@/lib/data/questions-on-zakat";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

const referencedCount = zakatQuestions.filter((q) => Boolean(q.reference)).length;

export function QuestionsHero() {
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

      <div className="container-page relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
        <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-brand" />
            {questionsOnZakatHero.eyebrow}
          </span>

          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Questions on <span className="text-brand">Zakat</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {questionsOnZakatHero.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button size="lg" asChild className="shadow-glow">
              <a href="#qa-library">
                Browse {zakatQuestions.length} Q&amp;As <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/explore/zakat-calculator">
                <Calculator className="h-4 w-4" /> Zakat Calculator
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Scholarly Reference Guide
            </p>

            <div className="mt-4 grid grid-cols-3 gap-3 border-b border-white/10 pb-5 text-center">
              <div className="rounded-2xl bg-white/[0.05] px-2 py-3">
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  {zakatQuestions.length}
                </p>
                <p className="mt-0.5 text-[11px] text-white/70">Curated Q&amp;As</p>
              </div>
              <div className="rounded-2xl bg-white/[0.05] px-2 py-3">
                <p className="text-2xl font-bold text-brand sm:text-3xl">
                  {referencedCount}
                </p>
                <p className="mt-0.5 text-[11px] text-white/70">Cited Rulings</p>
              </div>
              <div className="rounded-2xl bg-white/[0.05] px-2 py-3">
                <p className="text-2xl font-bold text-emerald-300 sm:text-3xl">5</p>
                <p className="mt-0.5 text-[11px] text-white/70">Topic Areas</p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/75 sm:text-sm">
              Includes authentic fatwas and references from{" "}
              <span className="font-semibold text-white">Darul Ifta Deoband</span>,{" "}
              <span className="font-semibold text-white">Darul Uloom Nadwatul Ulama</span>,{" "}
              <span className="font-semibold text-white">IslamQA</span>, and established Zakat
              guides.
            </p>

            <div className="mt-4 pt-3 border-t border-white/10">
              <Link
                href="/explore/ulema-helpline"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 transition-colors hover:text-white sm:text-sm"
              >
                <Phone className="h-3.5 w-3.5" />
                Need personal scholarly advice? Visit Ulema Zakat Helpline
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
