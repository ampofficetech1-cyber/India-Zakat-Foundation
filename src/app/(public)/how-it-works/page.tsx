import { ArrowRight, GraduationCap, HandCoins, ScrollText, ShieldCheck, UserCheck, Wallet } from "lucide-react";
import Link from "next/link";

import { howItWorksSteps, faqs } from "@/lib/data/site-content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const stepIcons = [ScrollText, UserCheck, ShieldCheck, GraduationCap, Wallet, HandCoins];

export const metadata = { title: "How It Works" };

export default function HowItWorksPage() {
  return (
    <div>
      <section className="bg-secondary py-20 text-center sm:py-28">
        <div className="container-page">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/80">
              Very simple process
            </span>
            <h1 className="mx-auto mt-6 max-w-2xl text-balance text-4xl font-bold text-white sm:text-5xl">
              From Zakat calculation to real impact — fully transparent
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-balance text-white/60">
              Six checkpoints stand between every rupee you give and the person it reaches — nothing moves without verification.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="pointer-events-none absolute inset-0 hidden lg:block">
              <div className="absolute left-[16.5%] right-[16.5%] top-6 h-px bg-border" />
            </div>
            {howItWorksSteps.map((step, i) => {
              const Icon = stepIcons[i] ?? ScrollText;
              return (
                <Reveal key={step.id} delay={i * 0.08} className="relative">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-brand bg-card text-brand-hover shadow-soft">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                      Step {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-16 flex justify-center">
            <Button size="lg" asChild>
              <Link href="/causes">
                Explore verified causes <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="bg-muted/40 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Zakat FAQs" title="Everything about how it works" />
          <Reveal className="mx-auto mt-12 max-w-2xl">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
