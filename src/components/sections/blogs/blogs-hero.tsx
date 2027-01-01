import Link from "next/link";
import { ArrowRight, BookOpen, PenSquare } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function BlogsHero() {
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

      <div className="container-page relative max-w-3xl text-center">
        <Reveal className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-brand" />
            Stories, Guides &amp; Community Insights
          </span>

          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            IndiaZakat <span className="text-brand">Blogs</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Practical Zakat guides, real-world impact stories, financial literacy for families and
            professionals, and reflections on faith-inspired giving.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild className="shadow-glow">
              <a href="#blog-posts">
                Explore Blogs <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/my-blogs/new">
                <PenSquare className="h-4 w-4" /> Write a Blog
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
