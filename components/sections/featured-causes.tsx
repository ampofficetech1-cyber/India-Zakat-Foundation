"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { getFeaturedCauses } from "@/lib/data/causes";
import { Button } from "@/components/ui/button";
import { CauseCard } from "@/components/shared/cause-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const featured = getFeaturedCauses();

export function FeaturedCauses() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false, dragFree: true });

  const scrollPrev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <SectionHeading
            align="left"
            eyebrow="Trending"
            title="Featured causes"
            description="Verified, high-impact causes that need your support right now."
          />
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={scrollPrev} aria-label="Previous">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={scrollNext} aria-label="Next">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="-ml-6 flex">
            {featured.map((cause, i) => (
              <div key={cause.id} className="min-w-0 flex-[0_0_88%] pl-6 sm:flex-[0_0_46%] lg:flex-[0_0_31%]">
                <Reveal delay={i * 0.08}>
                  <CauseCard cause={cause} />
                </Reveal>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/causes">View all causes</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
