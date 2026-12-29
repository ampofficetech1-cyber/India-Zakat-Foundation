import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { homeHowItWorksSteps } from "@/lib/data/site-content";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function HowItWorksPreview() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading eyebrow="Very simple process" title="How IndiaZakat works" />

        <div className="relative mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-border sm:block" />
          {homeHowItWorksSteps.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.08} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-success bg-card text-sm font-bold text-success shadow-soft">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              {step.linkHref && step.linkLabel && (
                step.external ? (
                  <a
                    href={step.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-sm font-semibold text-success hover:underline"
                  >
                    {step.linkLabel} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={step.linkHref}
                    className="mt-2.5 inline-flex items-center gap-1 text-sm font-semibold text-success hover:underline"
                  >
                    {step.linkLabel} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )
              )}
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button variant="outline" asChild>
            <Link href="/how-it-works">
              See the full process <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}