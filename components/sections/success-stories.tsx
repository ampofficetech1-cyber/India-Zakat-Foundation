import Image from "next/image";

import { causes } from "@/lib/data/causes";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { formatINR } from "@/lib/utils";

const stories = causes.filter((c) => c.raised / c.goal > 0.7).slice(0, 3);

export function SuccessStories() {
  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Real outcomes"
          title="Success stories"
          description="A glimpse at causes nearing completion, made possible by donors like you."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stories.map((story, i) => (
            <Reveal key={story.id} delay={i * 0.08}>
              <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={story.coverImage}
                    alt={story.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <Badge variant="success">
                      {Math.round((story.raised / story.goal) * 100)}% funded
                    </Badge>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="line-clamp-2 text-sm font-semibold text-foreground">{story.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground">{story.location}</p>
                  <p className="mt-3 text-sm font-semibold text-brand-hover">
                    {formatINR(story.raised, true)} raised together
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
