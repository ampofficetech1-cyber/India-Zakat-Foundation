"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, CheckCircle2, Share2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Cause } from "@/types";
import { cn, formatINR, percentFunded } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export function CauseCard({ cause, className }: { cause: Cause; className?: string }) {
  const [saved, setSaved] = React.useState(false);
  const percent = percentFunded(cause.raised, cause.goal);
  const needed = Math.max(0, cause.goal - cause.raised);
  const supporters = cause.donations.length;

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ title: cause.title, url: `/causes/${cause.slug}` }).catch(() => {});
    } else {
      toast.success("Link copied to clipboard");
    }
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved((s) => !s);
    toast(saved ? "Removed from bookmarks" : "Saved to bookmarks");
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={cn("group relative h-full", className)}
    >
      <Link
        href={`/causes/${cause.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow duration-300 hover:shadow-lift"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={cause.coverImage}
            alt={cause.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
            {cause.verified && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-card/95 px-3 py-1.5 text-xs font-semibold text-success shadow-soft backdrop-blur">
                <ShieldCheck className="h-3.5 w-3.5" /> Zakat Eligible
              </span>
            )}
            {cause.urgent && (
              <Badge variant="danger" className="bg-danger text-white backdrop-blur">
                Urgent
              </Badge>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {cause.category} · {cause.location}
          </p>

          <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug text-foreground">
            {cause.title}
          </h3>

          <div className="mt-3 flex items-center justify-between text-xs">
            {cause.verified ? (
              <span className="inline-flex items-center gap-1 font-medium text-success">
                <CheckCircle2 className="h-3.5 w-3.5" /> Verified Cause
              </span>
            ) : (
              <span />
            )}
            <span className="text-muted-foreground">
              {supporters} {supporters === 1 ? "Supporter" : "Supporters"}
            </span>
          </div>

          <div className="mt-auto pt-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-lg font-bold text-success">{formatINR(cause.raised)}</span>
              <span className="text-xs text-muted-foreground">of {formatINR(cause.goal)}</span>
            </div>

            <Progress
              value={percent}
              className="mt-2 h-2 bg-muted [&>div]:bg-success [&>div]:bg-none"
            />

            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{percent}% Funded</span>
              <span className="font-semibold text-foreground">{formatINR(needed)} Needed</span>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <Button className="h-11 flex-1 font-bold">Donate Now</Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleShare}
                aria-label="Share this cause"
                className="h-11 w-11 shrink-0"
              >
                <Share2 className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleSave}
                aria-label="Bookmark this cause"
                className={cn(
                  "h-11 w-11 shrink-0",
                  saved && "border-primary bg-accent text-brand-hover"
                )}
              >
                <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
              </Button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
