import {
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Landmark,
  MapPin,
  MessageSquare,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import {
  governanceFramework,
  transparencyPillars,
  verificationSteps,
} from "@/lib/data/why-indiazakat";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const governanceIcons = [FileSearch, PhoneCall, MapPin, Landmark];
const transparencyIcons = [ClipboardCheck, RefreshCw, MessageSquare, ShieldCheck];

export function GovernanceAndVerification() {
  return (
    <>
      {/* Donor Trust & Governance (2x2 Cards) */}
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Donor Trust & Governance"
            title="Zakat Governance Framework"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {governanceFramework.map((item, i) => {
              const Icon = governanceIcons[i];
              return (
                <Reveal key={item.title} delay={i * 0.06}>
                  <Card className="h-full">
                    <CardHeader className="flex-row items-center gap-3.5 space-y-0">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                        <Icon className="h-5 w-5" />
                      </span>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm leading-relaxed text-foreground/90">{item.primary}</p>
                      <Separator />
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.secondary}
                      </p>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparency & Management (single unified 2x2 architectural panel) */}
      <section className="bg-muted/40 py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Following a Structured Framework"
            title="Transparency & Management"
          />

          <Reveal className="mx-auto mt-10 max-w-5xl">
            <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card shadow-soft md:grid-cols-2">
              {transparencyPillars.map((pillar, i) => {
                const Icon = transparencyIcons[i];
                const isTop = i < 2;
                const isLeft = i % 2 === 0;
                return (
                  <div
                    key={pillar.title}
                    className={[
                      "flex items-start gap-4 p-6 sm:p-8",
                      isTop ? "border-b border-border" : "border-b border-border md:border-b-0",
                      i === transparencyPillars.length - 1 ? "border-b-0" : "",
                      isLeft ? "md:border-r md:border-border" : "",
                    ].join(" ")}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-foreground">{pillar.title}</h3>
                      <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted-foreground">
                        {pillar.points.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How Every Cause is Verified (open 4-step timeline, no cards) */}
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Verification Process" title="How Every Cause is Verified" />

          <div className="relative mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-border lg:block"
            />
            {verificationSteps.map((item, i) => (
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
    </>
  );
}
