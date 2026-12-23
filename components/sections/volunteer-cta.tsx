import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

export function VolunteerCta() {
  return (
    <section className="py-4">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-hover px-8 py-14 text-center sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-10" />
            <h2 className="relative text-balance text-3xl font-bold text-brand-foreground sm:text-4xl">
              Join hands with us — transform a Zakat Seeker into a Zakat Giver
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-balance text-sm text-brand-foreground/80 sm:text-base">
              Volunteer your time, skills, or network. Every hour donated multiplies the impact of every rupee.
            </p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">
                  Become a Volunteer <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-brand-foreground/30 bg-transparent text-brand-foreground hover:bg-brand-foreground/10" asChild>
                <Link href="/causes">Donate Now</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
