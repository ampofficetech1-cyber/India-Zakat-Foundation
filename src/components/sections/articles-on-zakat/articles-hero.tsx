import Link from "next/link";
import { ArrowRight, BookOpenText, HelpCircle } from "lucide-react";

import {
  articlesOnZakatHero,
  zakatArticles,
} from "@/lib/data/articles-on-zakat";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

const linkedCount = zakatArticles.filter((a) => Boolean(a.url)).length;

export function ArticlesHero() {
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
            <BookOpenText className="h-3.5 w-3.5 shrink-0 text-brand" />
            {articlesOnZakatHero.eyebrow}
          </span>

          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Articles on <span className="text-brand">Zakat</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {articlesOnZakatHero.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button size="lg" asChild className="shadow-glow">
              <a href="#articles-library">
                Explore Articles <ArrowRight className="h-4 w-4" />
              </a>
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
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              {articlesOnZakatHero.sectionTitle}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-3 border-b border-white/10 pb-5 text-center">
              <div className="rounded-2xl bg-white/[0.05] px-2 py-3">
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  {zakatArticles.length}
                </p>
                <p className="mt-0.5 text-[11px] text-white/70">Curated Papers</p>
              </div>
              <div className="rounded-2xl bg-white/[0.05] px-2 py-3">
                <p className="text-2xl font-bold text-brand sm:text-3xl">
                  {linkedCount}
                </p>
                <p className="mt-0.5 text-[11px] text-white/70">Direct Links</p>
              </div>
              <div className="rounded-2xl bg-white/[0.05] px-2 py-3">
                <p className="text-2xl font-bold text-emerald-300 sm:text-3xl">5</p>
                <p className="mt-0.5 text-[11px] text-white/70">Research Themes</p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-white/75 sm:text-sm">
              Peer-reviewed journal studies, policy analyses, and global essays covering{" "}
              <span className="font-semibold text-white">India, Malaysia, Indonesia</span>,
              poverty alleviation, governance, and Islamic fintech.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
