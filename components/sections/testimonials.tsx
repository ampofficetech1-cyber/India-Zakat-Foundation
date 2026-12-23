"use client";

import { testimonials } from "@/lib/data/site-content";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { SectionHeading } from "@/components/shared/section-heading";
import { TestimonialCard } from "@/components/shared/testimonial-card";
import { Reveal } from "@/components/shared/reveal";

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Donor voices" title="Trusted by thousands of givers" />

        <Carousel opts={{ align: "start", loop: true }} className="mt-12">
          <CarouselContent className="-ml-6">
            {testimonials.map((t, i) => (
              <CarouselItem
                key={t.id}
                className="basis-[88%] pl-6 sm:basis-1/2 lg:basis-1/3"
              >
                <Reveal delay={i * 0.06}>
                  <TestimonialCard testimonial={t} />
                </Reveal>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
