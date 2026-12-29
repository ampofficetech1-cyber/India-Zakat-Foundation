import { Compass, ShieldCheck, Target } from "lucide-react";

import { whoWeAreMilestones, whoWeArePillars } from "@/lib/data/who-we-are";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pillarIcons = [Compass, Target, ShieldCheck];

export function PillarsAndJourney() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Who we are" title="Pillars of Purpose" />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {whoWeArePillars.map((pillar, i) => {
              const Icon = pillarIcons[i];
              return (
                <Reveal key={pillar.title} delay={i * 0.06}>
                  <Card className="h-full">
                    <CardHeader>
                      <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-success/10 text-success">
                        <Icon className="h-5 w-5" />
                      </span>
                      <CardTitle>{pillar.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {pillar.description}
                      </p>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Journey"
            title="Built on Trust Since 2007"
            description="A structured journey of institutional growth, transparency, and verified impact."
          />
          <div className="relative mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 right-0 top-4 hidden h-px bg-border lg:block"
            />
            {whoWeAreMilestones.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.08} className="relative flex flex-col">
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="h-8 px-3.5 text-sm font-bold tabular-nums shadow-soft"
                  >
                    {item.year}
                  </Badge>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="success">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
