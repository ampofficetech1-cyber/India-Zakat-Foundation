"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, Bookmark, Clock, MapPin, Share2 } from "lucide-react";
import { toast } from "sonner";

import { Cause } from "@/types";
import { cn, formatINR, percentFunded } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export function CauseCard({ cause, className }: { cause: Cause; className?: string }) {
  const [saved, setSaved] = React.useState(false);
  const percent = percentFunded(cause.raised, cause.goal);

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
      className={cn("group relative", className)}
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
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            <Badge className="backdrop-blur">{cause.category}</Badge>
            {cause.urgent && (
              <Badge variant="danger" className="bg-danger text-white backdrop-blur">
                Urgent
              </Badge>
            )}
          </div>
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              onClick={handleSave}
              aria-label="Bookmark this cause"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-soft backdrop-blur transition-colors hover:bg-white",
                saved && "bg-brand text-brand-foreground hover:bg-brand-hover"
              )}
            >
              <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
            </button>
            <button
              onClick={handleShare}
              aria-label="Share this cause"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-charcoal shadow-soft backdrop-blur transition-colors hover:bg-white"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-2 flex items-center gap-1.5">
            {cause.verified && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-info">
                <BadgeCheck className="h-3.5 w-3.5" /> Verified
              </span>
            )}
          </div>

          <h3 className="line-clamp-2 text-base font-semibold leading-snug text-foreground">
            {cause.title}
          </h3>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {cause.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {cause.daysLeft} days left
            </span>
          </div>

          <p className="mt-2 text-xs text-muted-foreground">{cause.beneficiary}</p>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-foreground">{formatINR(cause.raised, true)}</span>
              <span className="font-semibold text-brand-hover">{percent}%</span>
            </div>
            <Progress value={percent} />
            <div className="text-xs text-muted-foreground">
              Goal: {formatINR(cause.goal, true)}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <Button size="sm" variant="outline" className="flex-1" onClick={handleShare}>
              <Share2 className="h-3.5 w-3.5" /> Share
            </Button>
            <Button size="sm" className="flex-1">
              Donate Now
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
