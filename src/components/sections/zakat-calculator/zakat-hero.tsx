import { Calculator, ShieldCheck, Sparkles } from "lucide-react";

import { zakatCalculatorIntro } from "@/lib/data/zakat-calculator";
import { Reveal } from "@/components/shared/reveal";

export function ZakatHero() {
  return (
    <section className="relative overflow-hidden bg-secondary py-14 text-center sm:py-16">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-16 h-80 w-80 rounded-full bg-success/15 blur-3xl"
      />

      <div className="container-page relative max-w-3xl">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 sm:text-[13px]">
            <Calculator className="h-3.5 w-3.5 text-brand" />
            {zakatCalculatorIntro.eyebrow}
          </span>

          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Calculate Your Annual <span className="text-brand">Zakat Obligation</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-balance text-base leading-relaxed text-white/80">
            {zakatCalculatorIntro.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-emerald-300 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" /> 2.5% Standard Rate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" /> Gold (87.48g) &amp; Silver (612.36g) Nisab
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
