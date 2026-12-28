import { raiseACauseSteps } from "@/lib/data/site-content";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function RaiseACause() {
  return (
    <section id="raise-a-cause" className="scroll-mt-20 bg-muted/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="For seekers & NGOs"
          title="How to raise a cause"
          description="A transparent, step-by-step verification path from application to direct disbursement."
        />

        <div className="relative mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-border lg:block" />
          {raiseACauseSteps.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.08} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand bg-card text-sm font-bold text-brand-hover shadow-soft">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
