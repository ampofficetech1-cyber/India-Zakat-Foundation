import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

import { zakatCalculatorIntro, zakatGuidelines } from "@/lib/data/zakat-calculator";
import { Callout } from "@/components/shared/Callout";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function ZakatGuidelines() {
  return (
    <section className="bg-muted/40 py-12 sm:py-16">
      <div className="container-page max-w-4xl">
        <SectionHeading
          eyebrow="Important Note"
          title="Zakat Calculation Guidelines"
          description="Please read the summary below for detailed Shariah rules across every asset category."
        />

        <Reveal className="mt-10">
          <Accordion
            type="single"
            collapsible
            defaultValue={zakatGuidelines[0].id}
            className="space-y-3"
          >
            {zakatGuidelines.map((guide) => (
              <AccordionItem key={guide.id} value={guide.id}>
                <AccordionTrigger className="text-sm sm:text-base">{guide.title}</AccordionTrigger>
                <AccordionContent className="space-y-3">
                  {guide.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <Callout tone="info" icon={Info} title="Need Further Clarification?">
            <p>{zakatCalculatorIntro.clarificationNote}</p>
            <Link
              href="/explore/ulema-helpline"
              className="mt-2 inline-flex items-center gap-1.5 font-semibold text-success hover:underline"
            >
              Speak with our panel of Ulema (Free Helpline) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Callout>
        </Reveal>
      </div>
    </section>
  );
}
