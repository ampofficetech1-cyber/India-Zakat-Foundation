import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  FileCheck2,
  HandCoins,
  Landmark,
  Receipt,
  ScrollText,
  ShieldCheck,
} from "lucide-react";

import { whoWeAreFocusAreas, whoWeAreGovernance } from "@/lib/data/who-we-are";
import { Callout } from "@/components/shared/Callout";
import { CategoryCard } from "@/components/shared/category-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const governanceIcons = [ScrollText, HandCoins, BadgeCheck, FileCheck2, Receipt, Landmark];

export function GovernanceAndFocus() {
  return (
    <>
      <section className="bg-secondary py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Compliance & Oversight"
            title="Built on Governance, Not Assumptions"
            className="[&_h2]:text-white [&_p]:text-white/80 [&_span]:border-white/20 [&_span]:bg-white/10 [&_span]:text-white"
          />
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {whoWeAreGovernance.items.map((title, i) => {
              const Icon = governanceIcons[i];
              return (
                <Reveal key={title} delay={i * 0.05} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/20 text-emerald-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-white sm:text-base">{title}</h3>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="container-page max-w-4xl">
          <Reveal>
            <Callout
              tone="info"
              icon={ShieldCheck}
              title="Digital Infrastructure, Not Just a Campaign"
            >
              {whoWeAreGovernance.statement}
            </Callout>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted/40 py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Where Your Zakat Goes"
            title="Zakat Collected & Distributed as per the Mission and Vision"
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whoWeAreFocusAreas.map((category, i) => (
              <Reveal key={category.slug} delay={i * 0.05} className="h-full">
                <CategoryCard category={category} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-8 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              Eligibility is documented. Distribution is verified. Reporting is structured.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-secondary px-8 py-12 text-center text-white sm:px-16 sm:py-14">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
              <h2 className="relative mx-auto max-w-2xl text-balance text-3xl font-bold text-white sm:text-4xl">
                Fulfill Your Obligation Through Structured Governance
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-balance text-sm font-medium text-emerald-300 sm:text-base">
                Secure. Shariah-Compliant. Zero Commission.
              </p>
              <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                {/* shortcut: no /zakat-calculator route yet; swap href once calculator page is added */}
                <Button size="lg" asChild>
                  <Link href="/login">
                    <Calculator className="h-4 w-4" /> Calculate your Zakat
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/how-it-works">
                    Learn How it Works <ArrowRight className="h-4 w-4" />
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
