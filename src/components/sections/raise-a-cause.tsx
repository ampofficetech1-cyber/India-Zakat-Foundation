"use client";

import * as React from "react";
import { ClipboardList, FileText, HeartHandshake, ShieldCheck, Users } from "lucide-react";

import { raiseACauseSteps } from "@/lib/data/site-content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { RaiseCausePhone } from "@/components/shared/raise-cause-phone";

const STEP_ICONS = [ClipboardList, HeartHandshake, Users, FileText, ShieldCheck];

export function RaiseACause() {
  const [activeStep, setActiveStep] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % raiseACauseSteps.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="raise-a-cause" className="scroll-mt-20 bg-muted/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="For seekers & NGOs"
          title="Raise a Cause in five simple steps"
          description="Follow our transparent 5-step application — save drafts anytime and submit for verification."
        />

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left: vertical stepped timeline matching the real 5-tab wizard */}
          <div className="flex flex-col">
            {raiseACauseSteps.map((step, i) => {
              const Icon = STEP_ICONS[i] ?? ClipboardList;
              const isActive = activeStep === i;
              const isLast = i === raiseACauseSteps.length - 1;

              return (
                <Reveal key={step.id} delay={i * 0.05}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(i)}
                    className="group flex w-full gap-5 text-left"
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300",
                          isActive
                            ? "border-success bg-success/10 text-success shadow-soft"
                            : "border-border bg-card text-muted-foreground group-hover:border-success/50 group-hover:text-success"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      {!isLast && (
                        <div className="my-1.5 flex flex-1 flex-col items-center">
                          <span className="min-h-[28px] w-px flex-1 border-l-2 border-dashed border-border" />
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full transition-colors",
                              isActive ? "bg-success" : "bg-border"
                            )}
                          />
                        </div>
                      )}
                    </div>

                    <div className={cn("pb-6 pt-0.5", isLast && "pb-0")}>
                      <h3
                        className={cn(
                          "text-base font-bold transition-colors sm:text-lg",
                          isActive ? "text-success" : "text-foreground group-hover:text-success"
                        )}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Right: animated mobile phone preview */}
          <Reveal delay={0.12} className="flex justify-center">
            <RaiseCausePhone activeStep={activeStep} onSelectStep={setActiveStep} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
