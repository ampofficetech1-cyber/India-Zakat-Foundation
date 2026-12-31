import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Globe,
  GraduationCap,
  Handshake,
  Layers,
  Mail,
  Network,
  Phone,
  TrendingUp,
} from "lucide-react";

import {
  conferenceInfo,
  conferenceOutcomes,
  conferencePartnerBenefits,
  conferenceUniqueness,
} from "@/lib/data/zakat-conference";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const uniqueIcons = [GraduationCap, Layers, Network, Award, TrendingUp];

export function ImpactAndCta() {
  return (
    <>
      {/* What Makes This Conference Unique (dark navy band) */}
      <section className="bg-secondary py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Key Differentiators"
            title="What Makes This Conference Unique"
            className="[&_h2]:text-white [&_p]:text-white/80 [&_span]:border-white/20 [&_span]:bg-white/10 [&_span]:text-white"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {conferenceUniqueness.map((item, i) => {
              const Icon = uniqueIcons[i];
              return (
                <Reveal key={item.title} delay={i * 0.06} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/20 text-emerald-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-white sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/75">{item.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expected Outcomes + Why Partner With Us */}
      <section className="bg-muted/40 py-12 sm:py-16">
        <div className="container-page max-w-5xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal>
              <Card className="h-full">
                <CardHeader>
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
                    <TrendingUp className="h-5 w-5" />
                  </span>
                  <CardTitle>Expected Outcomes</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                    {conferenceOutcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.08}>
              <Card className="h-full">
                <CardHeader>
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-brand/20 text-foreground">
                    <Handshake className="h-5 w-5" />
                  </span>
                  <CardTitle>Why Partner With Us</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    For sponsors and partners, this conference offers:
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                    {conferencePartnerBenefits.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Join the Movement Closing CTA */}
      <section className="py-12 sm:py-16">
        <div className="container-page max-w-5xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-secondary px-8 py-12 text-center text-white sm:px-14 sm:py-14">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />

              <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                Join the Movement
              </p>
              <h2 className="relative mx-auto mt-3 max-w-2xl text-balance text-3xl font-bold text-white sm:text-4xl">
                This is Not Just a Conference.{" "}
                <span className="text-brand">It is a Collective Call to Action.</span>
              </h2>
              <p className="relative mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed text-white/80 sm:text-base">
                Let us come together to restore Zakat to its rightful place — as a system of
                dignity, empowerment, and justice.
              </p>

              <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button size="lg" asChild className="shadow-glow">
                  <a
                    href={conferenceInfo.registrationHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Register for Conference <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/contact">
                    Partner · Speak · Support <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-white/80 sm:text-sm">
                <a
                  href="mailto:Info@IndiaZakat.com"
                  className="inline-flex items-center gap-1.5 hover:text-brand"
                >
                  <Mail className="h-4 w-4 text-emerald-300" /> Info@IndiaZakat.com
                </a>
                <a
                  href="tel:+918657506906"
                  className="inline-flex items-center gap-1.5 hover:text-brand"
                >
                  <Phone className="h-4 w-4 text-emerald-300" /> +91 86575 06906
                </a>
                <Link href="/" className="inline-flex items-center gap-1.5 hover:text-brand">
                  <Globe className="h-4 w-4 text-emerald-300" /> IndiaZakat.com
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
