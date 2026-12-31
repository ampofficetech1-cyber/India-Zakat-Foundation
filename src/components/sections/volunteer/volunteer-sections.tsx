import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FilePlus2,
  GraduationCap,
  Share2,
  UserCheck,
} from "lucide-react";

import { volunteerContent } from "@/lib/data/volunteer";
import { Callout } from "@/components/shared/Callout";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const roleIcons = [FilePlus2, UserCheck, Share2];

export function VolunteerHero() {
  return (
    <section className="relative overflow-hidden bg-secondary py-14 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-16 h-80 w-80 rounded-full bg-success/15 blur-3xl"
      />

      <div className="container-page relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 sm:text-[13px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            {volunteerContent.eyebrow}
          </span>

          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Join Our Team of <span className="text-brand">Volunteers</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80">
            {volunteerContent.intro}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button size="lg" asChild className="shadow-glow">
              <a
                href={volunteerContent.registerHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {volunteerContent.registerCta} <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href="#internship">{volunteerContent.internship.title}</a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
              <Clock className="h-4 w-4" />
              Make an Impact Daily
            </div>
            <p className="mt-3 text-lg font-bold leading-snug text-brand sm:text-xl">
              {volunteerContent.commitment}
            </p>

            <dl className="mt-5 divide-y divide-white/10 border-t border-white/10">
              {volunteerContent.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-4 py-3 text-sm"
                >
                  <dt className="flex items-center gap-2 text-white/70">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                    {item.label}
                  </dt>
                  <dd className="text-right font-semibold text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function VolunteerRoles() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading
          eyebrow="How You Can Help"
          title="Ways Volunteers Support IndiaZakat"
          description="Our volunteers power ground-level verification, cause raising, and community outreach across India."
        />

        <div className="relative mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-border sm:block"
          />
          {volunteerContent.roles.map((role, i) => {
            const Icon = roleIcons[i];
            return (
              <Reveal key={role.title} delay={i * 0.08} className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-success bg-card text-success shadow-soft">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">{role.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {role.description}
                </p>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
          <Callout tone="success" icon={Clock} title="Come and Join Our Team!">
            <p>{volunteerContent.commitment}</p>
            <a
              href={volunteerContent.registerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 font-semibold text-success hover:underline"
            >
              Click here to register as a volunteer <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Callout>
        </Reveal>
      </div>
    </section>
  );
}

export function InternshipBanner() {
  const { internship } = volunteerContent;

  return (
    <section id="internship" className="scroll-mt-24 bg-muted/40 py-12 sm:py-16">
      <div className="container-page max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-secondary p-8 text-white sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                  <GraduationCap className="h-4 w-4" />
                  {internship.eyebrow}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {internship.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                  {internship.description}
                </p>
              </div>

              <div className="flex flex-col items-start border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  Student Leaders
                </p>
                <p className="mt-2 text-sm text-white/80">
                  Ready to contribute to positive change in the community through IndiaZakat.com?
                </p>
                <Button size="lg" asChild className="mt-5 shadow-glow">
                  <a href={internship.ctaHref} target="_blank" rel="noopener noreferrer">
                    {internship.ctaLabel} <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
