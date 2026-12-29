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
              Volunteer for IndiaZakat
            </h2>
            <p className="relative mx-auto mt-4 max-w-2xl text-balance text-sm text-white/80 sm:text-base">
              Being a non-profit, we serve the underprivileged through our strong team of volunteers
              who are students and professionals.
            </p>

            <div className="relative mx-auto mt-6 max-w-2xl rounded-2xl border border-white/15 bg-white/5 px-6 py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                Earn Reward in this World &amp; Aakhirah
              </p>
              <p className="mt-1.5 text-sm italic leading-relaxed text-white/90">
                The Holy Prophet (SAW) said: &ldquo;Whoever helps his brother in his time of need,
                Allah will be there in his time of need.&rdquo;
              </p>
              <p className="mt-1 text-xs text-white/70">&mdash; Sahih Bukhari Hadith</p>
            </div>

            <p className="relative mx-auto mt-6 max-w-xl text-sm font-medium text-white/85">
              Register for Training &mdash; Kindly click the link below and join our illustrious
              volunteer team.
            </p>

            <div className="relative mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              {/* shortcut: document link was cut off in sheet; swap /contact once volunteer form URL is provided */}
              <Button size="lg" asChild>
                <Link href="/contact">
                  Click to Join <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
