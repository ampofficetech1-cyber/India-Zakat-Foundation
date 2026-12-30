import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";

import { SITE } from "@/lib/constants";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function HowItWorksCta() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-page max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-secondary px-8 py-12 text-center text-white sm:px-14 sm:py-14">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
            <h2 className="relative text-balance text-3xl font-bold text-white sm:text-4xl">
              Have More Questions?
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-balance text-sm text-white/80 sm:text-base">
              Reach out to our team directly and we will be glad to answer your questions as soon as
              possible.
            </p>

            <div className="relative mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-emerald-300">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 font-semibold hover:underline"
              >
                <Mail className="h-4 w-4" /> {SITE.email}
              </a>
              <a
                href="tel:+918657506906"
                className="inline-flex items-center gap-2 font-semibold hover:underline"
              >
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
            </div>

            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild className="shadow-glow">
                <Link href="/contact">
                  Contact Us <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href="/causes">Explore Verified Causes</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
