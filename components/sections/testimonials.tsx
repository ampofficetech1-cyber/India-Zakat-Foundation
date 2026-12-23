"use client";

import useEmblaCarousel from "embla-carousel-react";

import { testimonials } from "@/lib/data/site-content";
import { SectionHeading } from "@/components/shared/section-heading";
import { TestimonialCard } from "@/components/shared/testimonial-card";
import { Reveal } from "@/components/shared/reveal";

export function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ align: "start", loop: true }, []);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Donor voices" title="Trusted by thousands of givers" />

        <div className="mt-12 overflow-hidden" ref={emblaRef}>
          <div className="-ml-6 flex">
            {testimonials.map((t, i) => (
              <div key={t.id} className="min-w-0 flex-[0_0_88%] pl-6 sm:flex-[0_0_50%] lg:flex-[0_0_33%]">
                <Reveal delay={i * 0.06}>
                  <TestimonialCard testimonial={t} />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
