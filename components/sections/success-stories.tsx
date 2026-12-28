"use client";

import Image from "next/image";
import Link from "next/link";

import { causes } from "@/lib/data/causes";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const stories = causes.filter((c) => c.raised / c.goal > 0.7).slice(0, 5);

export function SuccessStories() {
  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading title="Success Stories" />

        <Reveal className="mx-auto mt-12 max-w-6xl md:px-14">
          <Carousel opts={{ align: "start", loop: true }}>
            <CarouselContent>
              {stories.map((story) => (
                <CarouselItem key={story.id}>
                  <Card className="overflow-hidden border-border/70 shadow-lift">
                    <div className="grid grid-cols-1 md:grid-cols-[44%_56%]">
                      <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:min-h-[360px]">
                        <Image
                          src={story.coverImage}
                          alt={story.title}
                          fill
                          sizes="(min-width: 768px) 520px, 100vw"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
                        <h3 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                          {story.title}
                        </h3>
                        <p className="mt-4 line-clamp-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          “{story.story[0] ?? story.summary}” — {story.beneficiary}
                        </p>
                        <Link
                          href={`/causes/${story.slug}`}
                          className="mt-6 inline-block text-sm font-semibold text-success hover:underline"
                        >
                          Read more
                        </Link>
                      </div>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious
              variant="ghost"
              className="hidden h-10 w-10 text-success hover:bg-success/10 hover:text-success md:inline-flex"
            />
            <CarouselNext
              variant="ghost"
              className="hidden h-10 w-10 text-success hover:bg-success/10 hover:text-success md:inline-flex"
            />

            <div className="mt-5 flex justify-center gap-2 md:hidden">
              <CarouselPrevious className="static h-9 w-9 translate-y-0 text-success" />
              <CarouselNext className="static h-9 w-9 translate-y-0 text-success" />
            </div>
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
