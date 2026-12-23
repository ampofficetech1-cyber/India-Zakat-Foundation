import { BadgeCheck, Compass, Heart, History, PieChart, ShieldCheck, Target } from "lucide-react";

import { team } from "@/lib/data/site-content";
import { SITE } from "@/lib/constants";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { initials } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "About Us" };

const values = [
  { icon: ShieldCheck, title: "Integrity", description: "Every cause is verified before it's allowed to raise a single rupee." },
  { icon: Heart, title: "Compassion", description: "We design programmes around dignity, not charity as spectacle." },
  { icon: BadgeCheck, title: "Accountability", description: "Donors see exactly where funds went, down to the disbursement." },
  { icon: Target, title: "Self-sustenance", description: "We prioritise programmes that build lasting independence over one-time aid." },
];

const fundAllocation = [
  { name: "Direct to causes", value: 88 },
  { name: "Verification & operations", value: 9 },
  { name: "Platform & technology", value: 3 },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-secondary py-20 text-center sm:py-28">
        <div className="container-page">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/80">
              {SITE.initiative}
            </span>
            <h1 className="mx-auto mt-6 max-w-2xl text-balance text-4xl font-bold text-white sm:text-5xl">
              On the path of self-sustenance
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-balance text-white/60">
              {SITE.description}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal>
            <Card className="h-full">
              <CardContent className="p-8">
                <Compass className="h-8 w-8 text-brand-hover" />
                <h2 className="mt-4 text-xl font-semibold text-foreground">Our Mission</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  To connect Zakat Givers with verified Zakat Seekers through a transparent digital
                  platform — transforming one-time charity into lasting, self-sustaining outcomes.
                </p>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full">
              <CardContent className="p-8">
                <Target className="h-8 w-8 text-brand-hover" />
                <h2 className="mt-4 text-xl font-semibold text-foreground">Our Vision</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  A future where every eligible Zakat rupee in India reaches a verified recipient
                  within days, not months — and every recipient is on a path toward independence.
                </p>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <section id="zakat-principles" className="bg-muted/40 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="What we stand for" title="Our values" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft">
                  <v.icon className="mx-auto h-7 w-7 text-brand-hover" />
                  <h3 className="mt-4 text-sm font-semibold text-foreground">{v.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <History className="h-8 w-8 text-brand-hover" />
            <h2 className="mt-4 text-2xl font-bold text-foreground">Our history</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Launched by the {SITE.initiative} as India's first dedicated Zakat crowdfunding
              platform, IndiaZakat.com was built to solve a simple problem: Zakat Givers rarely knew
              where their contributions truly landed. Over a decade, the programme has grown from a
              handful of community-verified cases to a nationwide network of field-verified causes
              spanning education, healthcare, and relief.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div id="affiliations" className="scroll-mt-24" />
            <PieChart className="h-8 w-8 text-brand-hover" />
            <h2 className="mt-4 text-2xl font-bold text-foreground">Transparency: where funds go</h2>
            <div className="mt-5 space-y-4">
              {fundAllocation.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{item.name}</span>
                    <span className="font-semibold text-brand-hover">{item.value}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-brand" style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted/40 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Governance" title="Leadership & Zakat Council" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.id} delay={i * 0.06}>
                <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft">
                  <Avatar className="mx-auto h-16 w-16">
                    <AvatarImage src={`https://i.pravatar.cc/160?u=${member.avatarSeed}`} alt={member.name} />
                    <AvatarFallback>{initials(member.name)}</AvatarFallback>
                  </Avatar>
                  <h3 className="mt-4 text-sm font-semibold text-foreground">{member.name}</h3>
                  <p className="text-xs font-medium text-brand-hover">{member.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
