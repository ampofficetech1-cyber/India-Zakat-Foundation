import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

export function VolunteerCta() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-secondary px-8 py-12 text-center text-white sm:px-16 sm:py-14">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
            <h2 className="relative text-balance text-3xl font-bold text-white sm:text-4xl">
              Join hands with us — transform a Zakat Seeker into a Zakat Giver
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-balance text-sm text-white/80 sm:text-base">
              Volunteer your time, skills, or network. Every hour donated multiplies the impact of every rupee.
            </p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/causes">
                  Donate Now <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href="/contact">Become a Volunteer</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
