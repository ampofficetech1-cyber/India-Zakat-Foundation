import { partners } from "@/lib/data/site-content";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function Partners() {
  const looped = [...partners, ...partners];

  return (
    <section className="py-12 sm:py-16">
      <div className="container-page">
        <SectionHeading eyebrow="Our network" title="NGO & implementation partners" />

        <Reveal className="relative mt-8 overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee gap-4">
            {looped.map((p, i) => (
              <div
                key={`${p.id}-${i}`}
                className="flex min-w-[220px] items-center gap-3 rounded-xl border border-border bg-card px-5 py-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success/10 text-sm font-bold text-success">
                  {p.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{p.name}</p>
                  <p className="text-xs font-medium text-muted-foreground">{p.category}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
