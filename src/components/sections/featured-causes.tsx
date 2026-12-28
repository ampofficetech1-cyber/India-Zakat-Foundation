"use client";

import Link from "next/link";

import { getFeaturedCauses } from "@/lib/data/causes";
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

const featured = getFeaturedCauses();

export function FeaturedCauses() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <Carousel opts={{ align: "start", loop: false, dragFree: true }}>
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <SectionHeading
              align="left"
              eyebrow="Trending"
              title="Featured causes"
              description="Verified, high-impact causes that need your support right now."
              className="text-center sm:text-left"
            />
            <div className="flex gap-2">
              <CarouselPrevious className="static h-10 w-10 translate-y-0" />
              <CarouselNext className="static h-10 w-10 translate-y-0" />
            </div>
          </div>

          <CarouselContent className="-ml-6 mt-10">
            {featured.map((cause, i) => (
              <CarouselItem
                key={cause.id}
                className="basis-full pl-6 sm:basis-[46%] lg:basis-[31%]"
              >
                <Reveal delay={i * 0.08}>
                  <CauseCard cause={cause} />
                </Reveal>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-10 flex justify-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/causes?sort=featured">View all causes</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
