import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { howItWorksSteps } from "@/lib/data/site-content";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function HowItWorksPreview() {
  const steps = howItWorksSteps.slice(0, 4);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Very simple process" title="How IndiaZakat works" />

        <div className="relative mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-border lg:block" />
          {steps.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.08} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand bg-card text-sm font-bold text-brand-hover shadow-soft">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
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