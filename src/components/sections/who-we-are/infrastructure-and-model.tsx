import { CheckCircle2, EyeOff, Globe, Network, Scale, UserX } from "lucide-react";

import { whoWeAreChallenges, whoWeAreDistributionSteps } from "@/lib/data/who-we-are";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const challengeIcons = [Network, UserX, Scale, EyeOff, Globe];

export function InfrastructureAndModel() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Need"
            title="Why Does India Need Structured Zakat Infrastructure?"
          />

          <Reveal className="mx-auto mt-10 max-w-3xl">
            <Accordion
              type="single"
              collapsible
              defaultValue={whoWeAreChallenges[0].title}
              className="space-y-3"
            >
              {whoWeAreChallenges.map((item, i) => {
                const Icon = challengeIcons[i];
                return (
                  <AccordionItem key={item.title} value={item.title}>
                    <AccordionTrigger className="text-base">
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-foreground">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span>{item.title}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pl-12">{item.description}</AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted/40 py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Distribution Model"
            title="A Transparent, Verification-Based Distribution Model"
            description="Every rupee accounted for. Every beneficiary verified. Zero commission."
          />

          <div className="relative mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-border lg:block"
            />
            {whoWeAreDistributionSteps.map((item, i) => (
              <Reveal key={item.step} delay={i * 0.08} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-success bg-card text-sm font-bold text-success shadow-soft">
                  {item.step}
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
