import Link from "next/link";
import { ArrowRight, ExternalLink, PlayCircle, Trophy } from "lucide-react";

import {
  achievementHeroData,
  achievementVideo,
  getDrivePreviewUrl,
  getDriveViewUrl,
} from "@/lib/data/achievement-report";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function AchievementHero() {
  return (
    <section className="relative overflow-hidden bg-secondary py-14 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-16 h-80 w-80 rounded-full bg-success/15 blur-3xl"
      />

      <div className="container-page relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[13px]">
            <Trophy className="h-3.5 w-3.5 shrink-0 text-brand" />
            {achievementHeroData.eyebrow}
          </span>

          <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            {achievementHeroData.titlePrefix}{" "}
            <span className="text-brand">{achievementHeroData.titleHighlight}</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            {achievementHeroData.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button size="lg" asChild className="shadow-glow">
              <a href="#yearly-reports">
                View Reports <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/causes">Browse Causes</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-2.5 backdrop-blur-sm sm:p-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black/40">
              <iframe
                src={getDrivePreviewUrl(achievementVideo.fileId)}
                title={achievementVideo.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3 text-xs text-white/75">
              <span className="inline-flex items-center gap-1.5 font-medium text-white">
                <PlayCircle className="h-4 w-4 shrink-0 text-brand" />
                {achievementVideo.title}
              </span>
              <a
                href={getDriveViewUrl(achievementVideo.fileId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-300 transition-colors hover:text-white"
              >
                Open in Drive <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
