"use client";

import Link from "next/link";

import { getLatestCauses } from "@/lib/data/causes";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CauseCard } from "@/components/shared/cause-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const latest = getLatestCauses();

export function LatestCauses() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading
          eyebrow="Just added"
          title="Latest causes"
          description="Newly verified causes recently published and ready for your support."
        />

        <Carousel opts={{ align: "start", loop: false, dragFree: true }} className="mt-8">
          <div className="mb-4 flex justify-center gap-2 sm:justify-end">
            <CarouselPrevious className="static h-9 w-9 translate-y-0" />
            <CarouselNext className="static h-9 w-9 translate-y-0" />
          </div>

          <CarouselContent className="-ml-4 items-stretch">
            {latest.map((cause, i) => (
              <CarouselItem
                key={cause.id}
                className="flex basis-[85%] pl-4 sm:basis-1/2 lg:basis-1/4"
              >
                <Reveal delay={i * 0.06} className="h-full w-full">
                  <CauseCard cause={cause} />
                </Reveal>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-8 flex justify-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/causes?sort=newest">View all causes</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
