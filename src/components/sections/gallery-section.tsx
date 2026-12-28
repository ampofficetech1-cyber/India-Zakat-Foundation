"use client";

import * as React from "react";
import Image from "next/image";

import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const GALLERY_ITEMS = [
  { id: "g1", src: "https://picsum.photos/seed/iz-school-1/800/600", title: "School Kit Distribution", location: "Mumbai, Maharashtra" },
  { id: "g2", src: "https://picsum.photos/seed/iz-medical-2/800/600", title: "Community Health Camp", location: "Hyderabad, Telangana" },
  { id: "g3", src: "https://picsum.photos/seed/iz-ration-3/800/600", title: "Monthly Ration Drive", location: "Lucknow, Uttar Pradesh" },
  { id: "g4", src: "https://picsum.photos/seed/iz-skills-4/800/600", title: "Women's Tailoring Workshop", location: "Jaipur, Rajasthan" },
  { id: "g5", src: "https://picsum.photos/seed/iz-scholar-5/800/600", title: "Higher Education Scholars", location: "Bengaluru, Karnataka" },
  { id: "g6", src: "https://picsum.photos/seed/iz-relief-6/800/600", title: "Flood Relief Volunteers", location: "Patna, Bihar" },
  { id: "g7", src: "https://picsum.photos/seed/iz-livelihood-7/800/600", title: "Small Business Support", location: "Ahmedabad, Gujarat" },
  { id: "g8", src: "https://picsum.photos/seed/iz-orphan-8/800/600", title: "Orphan Care Programme", location: "Kolkata, West Bengal" },
];

export function GallerySection() {
  const [active, setActive] = React.useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Moments of impact"
          title="Impact gallery"
          description="Snapshots from field verifications, ration drives, and classrooms supported by your Zakat."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 0.05}>
              <button
                type="button"
                onClick={() => setActive(item)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-card text-left shadow-soft transition-shadow hover:shadow-lift"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-secondary/85 via-secondary/40 to-transparent p-3.5 text-white">
                  <p className="line-clamp-1 text-xs font-semibold sm:text-sm">{item.title}</p>
                  <p className="text-[11px] text-white/75">{item.location}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Dialog open={!!active} onOpenChange={(open) => !open && setActive(null)}>
          <DialogContent className="overflow-hidden p-0 sm:max-w-2xl">
            <DialogTitle className="sr-only">{active?.title ?? "Gallery photo"}</DialogTitle>
            {active && (
              <div>
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={active.src}
                    alt={active.title}
                    fill
                    sizes="(min-width: 768px) 672px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-base font-semibold text-foreground">{active.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{active.location}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
