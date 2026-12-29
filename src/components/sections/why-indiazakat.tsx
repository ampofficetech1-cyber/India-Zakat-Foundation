import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { whyIndiaZakat } from "@/lib/data/site-content";
import { getIcon } from "@/components/shared/icon-map";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

export function WhyIndiaZakat() {
  return (
    <section className="bg-secondary py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why donors trust us"
          title="Why IndiaZakat?"
          className="[&_h2]:text-white [&_p]:text-white/80 [&_span]:border-white/20 [&_span]:bg-white/10 [&_span]:text-white"
        />

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {whyIndiaZakat.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal key={item.title} delay={i * 0.06} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success/20 text-emerald-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white sm:text-base">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">{item.description}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-center">
          <p className="text-balance text-base font-medium text-white/90 sm:text-lg">
            Join hands with us and transform a Zakat Seeker into a Zakat Giver
          </p>
          <Button size="lg" asChild>
            <Link href="/causes">
              Donate Now <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
