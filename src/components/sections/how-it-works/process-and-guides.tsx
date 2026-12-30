import { ExternalLink, FileText, PlayCircle } from "lucide-react";

import { guideResources } from "@/lib/data/how-it-works";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const raiseSteps = [
  {
    step: "01",
    title: "Create Your Account",
    description: 'Create your account by clicking on "Sign Up".',
  },
  {
    step: "02",
    title: "Activate & Log In",
    description:
      "You will receive an email through which you can activate your user account and then log in with your email ID and password.",
  },
  {
    step: "03",
    title: "Submit Cause & Documents",
    description:
      "Click the Raise a Cause button and enter all required details along with supporting documents.",
  },
  {
    step: "04",
    title: "Verification & Go Live",
    description:
      "A Cause Manager verifies your documents and applicant details. Once KYC and Shariah compliance are met, your cause is approved and made LIVE for donations.",
  },
];

export function ProcessAndGuides() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Step-by-Step"
            title="How Can I Raise a Cause?"
            description="It is quite simple. To raise a cause on IndiaZakat.com, follow these four steps."
          />

          <div className="relative mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-border lg:block"
            />
            {raiseSteps.map((item, i) => (
              <Reveal key={item.step} delay={i * 0.08} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-success bg-card text-sm font-bold text-success shadow-soft">
                  {item.step}
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-10 sm:py-12">
        <div className="container-page">
          <div className="mb-6 text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-success">
              Resources From the Guide
            </p>
            <h2 className="mt-1 text-xl font-bold text-foreground">
              Video Walkthroughs &amp; Official Guideline Documents
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {guideResources.map((item, i) => {
              const Icon = item.kind === "video" ? PlayCircle : FileText;
              return (
                <Reveal key={`${item.kind}-${item.title}`} delay={i * 0.05}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full items-center gap-3.5 rounded-2xl border border-border bg-background p-4 transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-soft"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">{item.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{item.subtitle}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-success" />
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
