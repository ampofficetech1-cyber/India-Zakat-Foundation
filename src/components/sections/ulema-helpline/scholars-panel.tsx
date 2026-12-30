import Image from "next/image";
import { GraduationCap, MapPin, Phone } from "lucide-react";

import { helplineInfo, ulemaScholars } from "@/lib/data/ulema-helpline";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function ScholarsPanel() {
  return (
    <section className="bg-muted/40 py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our Scholars"
          title="Meet Our Panel of Ulema"
          description="Respected scholars available to answer your Zakat queries with authenticity and care."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ulemaScholars.map((scholar, i) => (
            <Reveal key={scholar.ext} delay={i * 0.04}>
              <Card className="flex h-full flex-col overflow-hidden">
                <div className="flex flex-1 items-start gap-4 p-5">
                  <div
                    className={cn(
                      "relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl border border-border sm:h-28 sm:w-24",
                      scholar.isSilhouette ? "bg-white" : "bg-muted"
                    )}
                  >
                    <Image
                      src={scholar.image}
                      alt={scholar.name}
                      fill
                      sizes="96px"
                      className={cn(
                        scholar.isSilhouette
                          ? "object-contain p-1.5"
                          : "object-cover object-top"
                      )}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <Badge variant="secondary" className="mb-2 h-6 px-2.5 text-xs font-bold">
                      Ext – {scholar.ext}
                    </Badge>
                    <h3 className="text-sm font-bold leading-snug text-foreground sm:text-base">
                      {scholar.name}
                    </h3>
                    <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-muted-foreground">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                      <span>{scholar.location}</span>
                    </p>
                    <p className="mt-1 flex items-start gap-1.5 text-xs text-muted-foreground">
                      <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                      <span>{scholar.institution}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border bg-muted/40 px-5 py-2.5 text-xs">
                  <span className="font-medium text-muted-foreground">Dial extension</span>
                  <a
                    href={helplineInfo.telHref}
                    className="inline-flex items-center gap-1.5 font-bold text-foreground hover:text-success"
                  >
                    <Phone className="h-3.5 w-3.5 text-success" />
                    Ext – {scholar.ext}
                  </a>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 text-center">
          <p className="text-sm text-muted-foreground">
            All scholars are available via our Zakat Helpline. Dial{" "}
            <a
              href={helplineInfo.telHref}
              className="font-bold text-foreground hover:text-success hover:underline"
            >
              {helplineInfo.phoneFormatted}
            </a>{" "}
            and enter the extension to reach your preferred scholar.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
