import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  PackageCheck,
} from "lucide-react";

import { ngoGuidelines, processDisclaimers } from "@/lib/data/our-process";
import { Callout } from "@/components/shared/Callout";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function NgoAndDisclaimers() {
  return (
    <>
      <section className="py-14 sm:py-18">
        <div className="container-page space-y-10">
          <SectionHeading
            eyebrow="Institutional Partners"
            title="NGO Cause Approval Guidelines"
            description="Partner NGOs must satisfy strict locality, registration, and post-disbursal accountability standards before raising causes on IndiaZakat.com."
          />

          <Reveal>
            <div className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-soft lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Eligibility Criteria</h3>
                    <p className="text-xs text-muted-foreground">
                      Mandatory baseline qualifications for partner NGOs
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {ngoGuidelines.eligibilityCriteria.map((criterion) => (
                    <li key={criterion} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span className="text-sm leading-relaxed text-foreground">{criterion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-foreground">
                    <PackageCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">For Ration Kit Causes</h3>
                    <p className="text-xs text-muted-foreground">
                      Pre-approval and post-disbursal documentation
                    </p>
                  </div>
                </div>

                <ul className="mt-6 divide-y divide-border/70">
                  {ngoGuidelines.rationKitDocuments.map((doc) => (
                    <li
                      key={doc.label}
                      className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="text-sm font-medium text-foreground">{doc.label}</span>
                      {doc.tag && (
                        <Badge
                          variant={
                            doc.tag === "Mandatory"
                              ? "success"
                              : doc.tag === "Preferred"
                                ? "warning"
                                : "secondary"
                          }
                        >
                          {doc.tag}
                        </Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <div id="disclaimers" className="scroll-mt-24">
            <Reveal>
              <Callout title="Disclaimers" tone="info" icon={AlertTriangle}>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-foreground/85">
                  {processDisclaimers.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Callout>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-secondary py-12 sm:py-14">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
        <div className="container-page relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Have Your Documents Ready?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
              Submit your cause online with complete KYC and Tasdeek Nama, or review our full
              step-by-step walkthrough first.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild className="shadow-glow">
              <Link href="/raise-cause">
                Raise a Cause <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/how-it-works">How It Works</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
