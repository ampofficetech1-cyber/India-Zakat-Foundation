import { whyIndiaZakat } from "@/lib/data/site-content";
import { getIcon } from "@/components/shared/icon-map";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function WhyIndiaZakat() {
  return (
    <section className="bg-secondary py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why donors trust us"
          title="Why IndiaZakat?"
          className="[&_h2]:text-white [&_p]:text-white/60 [&_span]:border-white/15 [&_span]:bg-white/5 [&_span]:text-brand"
        />

        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {whyIndiaZakat.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal key={item.title} delay={i * 0.06} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/15 text-brand">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/50">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}