import Link from "next/link";
import { ArrowRight, Calculator, HelpCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ArticlesCta() {
  return (
    <section className="relative overflow-hidden bg-secondary py-12 sm:py-14">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
      <div className="container-page relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Ready to Put Zakat Knowledge into Action?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
            Explore our 108 Shariah Q&amp;As on Zakat or calculate your 2.5% annual obligation
            using the IndiaZakat Calculator.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" asChild className="shadow-glow">
            <Link href="/explore/zakat-calculator">
              <Calculator className="h-4 w-4" /> Zakat Calculator{" "}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/25 text-white hover:bg-white/10 hover:text-white"
            asChild
          >
            <Link href="/explore/questions-on-zakat">
              <HelpCircle className="h-4 w-4" /> Questions on Zakat
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
