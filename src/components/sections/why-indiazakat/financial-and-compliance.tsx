import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Calculator,
  CheckCircle2,
  CreditCard,
  Lock,
  Server,
} from "lucide-react";

import {
  complianceCredentials,
  financialModel,
  securityFeatures,
  whyClosingCta,
} from "@/lib/data/why-indiazakat";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const securityIcons = [Lock, CreditCard, Server, Activity];

export function FinancialAndCompliance() {
  return (
    <>
      {/* Financial Model (dark navy 2-column band) */}
      <section className="bg-secondary py-12 sm:py-16">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Fee-sabilillah Model"
              title="Financial Model"
              className="[&_h2]:text-white [&_span]:border-white/20 [&_span]:bg-white/10 [&_span]:text-white"
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/80 sm:text-base">
              {financialModel.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                Our Zero-Deduction Commitment
              </p>
              <ul className="mt-5 divide-y divide-white/10">
                {financialModel.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-3.5 text-sm font-semibold text-white sm:text-base">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enterprise-Grade Security Infrastructure (4 open icon tiles) */}
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Platform Security"
            title="Enterprise-Grade Security Infrastructure"
            description={securityFeatures.description}
          />

          <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {securityFeatures.items.map((item, i) => {
              const Icon = securityIcons[i];
              return (
                <Reveal key={item} delay={i * 0.06} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10 text-success">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-foreground sm:text-base">
                    {item}
                  </h3>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Registered & Compliant (compact 3x2 checklist strip) */}
      <section className="bg-muted/40 py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Legal Standing" title="Registered & Compliant" />

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {complianceCredentials.map((item, i) => (
              <Reveal key={item} delay={i * 0.04}>
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 shadow-soft">
                  <BadgeCheck className="h-5 w-5 shrink-0 text-success" />
                  <span className="text-sm font-semibold text-foreground">{item}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-secondary px-8 py-12 text-center text-white sm:px-16 sm:py-14">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
              <h2 className="relative mx-auto max-w-2xl text-balance text-3xl font-bold text-white sm:text-4xl">
                {whyClosingCta.headingLine1}{" "}
                <span className="text-brand">{whyClosingCta.headingLine2}</span>
              </h2>
              <p className="relative mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed text-white/80 sm:text-base">
                {whyClosingCta.description}
              </p>
              <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                {/* shortcut: no /zakat-calculator route yet; swap href once calculator page is added */}
                <Button size="lg" asChild>
                  <Link href={whyClosingCta.primaryCta.href}>
                    <Calculator className="h-4 w-4" /> {whyClosingCta.primaryCta.label}
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href={whyClosingCta.secondaryCta.href}>
                    {whyClosingCta.secondaryCta.label} <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
