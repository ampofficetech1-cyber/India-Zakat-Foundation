import { CheckCircle2, Target, Users } from "lucide-react";

import {
  conferenceAudience,
  conferenceObjectives,
  conferenceSessions,
} from "@/lib/data/zakat-conference";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";

export function AudienceAndSessions() {
  return (
    <>
      {/* Who Should Attend (compact badge strip, no heavy cards) */}
      <section className="py-12 sm:py-16">
        <div className="container-page max-w-5xl">
          <SectionHeading eyebrow="Participants" title="Who Should Attend" />

          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {conferenceAudience.map((group, i) => (
              <Reveal key={group} delay={i * 0.04}>
                <div className="flex h-full items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 shadow-soft">
                  <Users className="h-4 w-4 shrink-0 text-success" />
                  <span className="text-sm font-medium text-foreground">{group}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Conference Objectives (single unified 2x3 divided panel) */}
      <section className="bg-muted/40 py-12 sm:py-16">
        <div className="container-page max-w-5xl">
          <SectionHeading eyebrow="Core Goals" title="Conference Objectives" />

          <Reveal className="mt-10">
            <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card shadow-soft md:grid-cols-2">
              {conferenceObjectives.map((objective, i) => {
                const isLastRowDesktop = i >= conferenceObjectives.length - 2;
                const isLast = i === conferenceObjectives.length - 1;
                const isLeft = i % 2 === 0;
                return (
                  <div
                    key={objective}
                    className={[
                      "flex items-start gap-3.5 p-5 sm:p-6",
                      !isLast ? "border-b border-border" : "",
                      isLastRowDesktop ? "md:border-b-0" : "",
                      isLeft ? "md:border-r md:border-border" : "",
                    ].join(" ")}
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-foreground">
                      <Target className="h-4 w-4" />
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-foreground">
                      {objective}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Conference Structure & Sessions (open 6-session numbered flow, no cards) */}
      <section id="sessions" className="scroll-mt-24 py-12 sm:py-16">
        <div className="container-page">
          <SectionHeading
            eyebrow="Agenda"
            title="Conference Structure & Sessions"
            description="Six structured tracks moving from Qur’anic foundations to a collective national roadmap."
          />

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {conferenceSessions.map((session, i) => (
              <Reveal key={session.number} delay={i * 0.06} className="flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-success bg-card text-sm font-bold text-success shadow-soft">
                    {session.number}
                  </span>
                  <Badge variant="success">{session.theme}</Badge>
                </div>
                <h3 className="mt-4 text-base font-bold leading-snug text-foreground">
                  {session.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {session.description}
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                  <span>Session {Number(session.number)}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
