"use client";

import * as React from "react";
import Image from "next/image";

import { successStories } from "@/lib/data/site-content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function SuccessStories() {
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section className="bg-muted/40 py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading title="Success Stories" />

        <Reveal className="mx-auto mt-8 max-w-6xl lg:px-14">
          <Carousel opts={{ align: "start", loop: true }}>
            <CarouselContent>
              {successStories.map((story) => {
                const isExpanded = Boolean(expanded[story.id]);
                const [lead, ...rest] = story.paragraphs;

                return (
                  <CarouselItem key={story.id}>
                    <Card className="overflow-hidden border-border/70 shadow-lift">
                      <div className="grid grid-cols-1 lg:grid-cols-[42%_58%]">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted lg:aspect-auto lg:min-h-[420px]">
                          <Image
                            src={story.image}
                            alt={story.title}
                            fill
                            sizes="(min-width: 1024px) 520px, 100vw"
                            className="object-cover object-top"
                          />
                        </div>

                        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12">
                          <Badge variant="success" className="mb-3 h-6 px-3 text-xs font-semibold">
                            Raised {story.amountRaised}
                          </Badge>
                          <h3 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                            {story.title}
                          </h3>
                          <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                            <p>{lead}</p>
                            <div
                              className={cn(
                                "space-y-2.5",
                                isExpanded ? "block" : "hidden lg:block"
                              )}
                            >
                              {rest.map((p) => (
                                <p key={p}>{p}</p>
                              ))}
                              <p className="pt-1 font-semibold text-foreground">{story.closing}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => toggle(story.id)}
                            className="mt-3 self-start text-sm font-semibold text-success hover:underline lg:hidden"
                          >
                            {isExpanded ? "Show less" : "Read more"}
                          </button>
                        </div>
                      </div>
                    </Card>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

            <CarouselPrevious
              variant="ghost"
              className="hidden h-10 w-10 text-success hover:bg-success/10 hover:text-success lg:inline-flex"
            />
            <CarouselNext
              variant="ghost"
              className="hidden h-10 w-10 text-success hover:bg-success/10 hover:text-success lg:inline-flex"
            />

            <div className="mt-5 flex justify-center gap-2 lg:hidden">
              <CarouselPrevious className="static h-9 w-9 translate-y-0 text-success" />
              <CarouselNext className="static h-9 w-9 translate-y-0 text-success" />
            </div>
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
