import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { categories } from "@/lib/data/categories";
import { SectionHeading } from "@/components/shared/section-heading";
import { CategoryCard } from "@/components/shared/category-card";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function CategoriesPreview() {
  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Where your Zakat goes"
          title="Give with intention"
          description="Every category below is reviewed by our Zakat Council for Shari'ah eligibility."
        />

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {categories.slice(0, 5).map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06} className="h-full">
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button variant="outline" asChild>
            <Link href="/categories">
              Browse all categories <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
