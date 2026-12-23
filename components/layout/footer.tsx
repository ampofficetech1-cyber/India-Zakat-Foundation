import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";

import { FOOTER_LINKS, SITE, SOCIALS } from "@/lib/constants";
import { Logo } from "@/components/shared/logo";
import { Separator } from "@/components/ui/separator";

const SOCIAL_ICONS = { Twitter, Facebook, Instagram };

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-secondary text-white">
      <div className="container-page py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {SITE.name}.com is India's Zakat-based crowdfunding platform, initiated by the{" "}
              {SITE.initiative}, bringing Zakat Seekers and Zakat Givers onto a single, transparent
              platform — without seeking any commercial benefit.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Explore</h4>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Library</h4>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.library.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/60 transition-colors hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {SITE.phone}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {SITE.email}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{SITE.address}</span>
              </li>
            </ul>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.label as keyof typeof SOCIAL_ICONS];
                return (
                  <Link
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-brand-foreground transition-colors hover:bg-brand-hover"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col items-center gap-3 text-center text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}.com — {SITE.initiative}.</p>
          <p>Registered under 12A / 80G · Shari'ah compliance reviewed by the Zakat Council</p>
        </div>
      </div>
    </footer>
  );
}
