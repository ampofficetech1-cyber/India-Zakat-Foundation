import { ExternalLink, ShieldCheck } from "lucide-react";

import { auditNotes } from "@/lib/data/audit-reports";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function AuditNotes() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-page max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-secondary p-8 text-white sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                  Independent Verification
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Our Auditors
                </h2>

                <ul className="mt-5 space-y-3">
                  {auditNotes.auditors.map((auditor) => (
                    <li
                      key={auditor.name}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-success/20 text-emerald-300">
                        <ShieldCheck className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{auditor.name}</p>
                        <p className="text-xs text-white/75 sm:text-sm">{auditor.designation}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-start border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  Complete Archive
                </p>
                <h3 className="mt-2 text-xl font-bold text-white">Full AMP Audit Reports</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  {auditNotes.fullReportPrompt}
                </p>

                <Button size="lg" asChild className="mt-6 shadow-glow">
                  <a
                    href={auditNotes.ampWebsiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Full AMP Reports <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
