import { generalApprovalSteps } from "@/lib/data/our-process";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function ApprovalSteps() {
  return (
    <section className="py-14 sm:py-18">
      <div className="container-page">
        <SectionHeading
          eyebrow="Step-by-Step Workflow"
          title="General Cause Approval Process"
          description="Every cause submission goes through nine mandatory checks by our Cause Approvers before it is published and handed off for disbursement."
        />

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {generalApprovalSteps.map((step, index) => (
            <Reveal key={step.number} delay={Math.min(index * 0.04, 0.24)}>
              <div className="flex items-start gap-4 border-t border-border pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success/10 text-sm font-bold text-success">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
