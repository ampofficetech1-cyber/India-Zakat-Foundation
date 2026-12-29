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
    <section className="py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading eyebrow="Donor voices" title="Trusted by thousands of givers" />

        <Reveal className="mt-8">
          <Carousel opts={{ align: "start", loop: true }}>
            <CarouselContent className="-ml-6">
              {testimonials.map((t) => (
                <CarouselItem
                  key={t.id}
                  className="basis-[88%] pl-6 sm:basis-1/2 lg:basis-1/3"
                >
                  <TestimonialCard testimonial={t} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
