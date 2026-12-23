import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { SITE } from "@/lib/constants";
import { ContactForm } from "@/components/sections/contact-form";
import { Reveal } from "@/components/shared/reveal";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "Contact Us" };

const supportCards = [
  { icon: Phone, title: "Call us", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
  { icon: Mail, title: "Email us", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MessageCircle, title: "Live chat", value: "Mon–Sat, 10am–6pm IST", href: "#" },
];

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Get in touch</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Questions about a donation, a cause, or volunteering with us? We'd love to hear from you.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {supportCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <a href={c.href}>
                <Card className="transition-shadow hover:shadow-lift">
                  <CardContent className="flex items-center gap-4 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand-hover">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{c.title}</p>
                      <p className="text-xs text-muted-foreground">{c.value}</p>
                    </div>
                  </CardContent>
                </Card>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <Card>
              <CardContent className="p-6 sm:p-8">
                <ContactForm />
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
              <div className="relative flex flex-1 items-center justify-center bg-muted/60">
                <div className="bg-grid absolute inset-0 opacity-40" />
                <div className="relative flex flex-col items-center gap-2 text-center">
                  <MapPin className="h-8 w-8 text-brand-hover" />
                  <p className="text-sm font-semibold text-foreground">Byculla, Mumbai</p>
                  <p className="max-w-[220px] text-xs text-muted-foreground">Interactive map connects here once deployed with a maps API key.</p>
                </div>
              </div>
              <div className="border-t border-border p-5 text-sm text-muted-foreground">{SITE.address}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
