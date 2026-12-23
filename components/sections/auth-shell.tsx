"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, HeartHandshake, ShieldCheck } from "lucide-react";

import { causes } from "@/lib/data/causes";
import { formatINR, percentFunded } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";

const featured = causes[0];

export function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  const percent = percentFunded(featured.raised, featured.goal);

  return (
    <div className="relative flex min-h-[calc(100vh-4.5rem)] items-center justify-center overflow-hidden bg-secondary px-4 py-16">
      {/* backdrop — same world as the hero */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
        animate={{ y: [0, 28, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-info/10 blur-3xl"
        animate={{ y: [0, -22, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* floating cause card — left, desktop only */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="pointer-events-none absolute left-[6%] top-1/2 hidden w-64 -translate-y-1/2 -rotate-3 xl:block"
      >
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/95 shadow-2xl backdrop-blur">
          <div className="relative aspect-[16/10] w-full">
            <Image src={featured.coverImage} alt="" fill className="object-cover" sizes="256px" />
          </div>
          <div className="p-4">
            <p className="line-clamp-1 text-xs font-semibold text-card-foreground">{featured.title}</p>
            <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
              <span className="font-semibold text-card-foreground">{formatINR(featured.raised, true)}</span>
              <span className="font-semibold text-brand-hover">{percent}%</span>
            </div>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-brand" style={{ width: `${percent}%` }} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* floating donation chip — right, desktop only */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="pointer-events-none absolute right-[7%] top-[30%] hidden rotate-2 xl:block"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/95 p-3.5 pr-5 shadow-2xl backdrop-blur">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-success/15 text-success">
            <HeartHandshake className="h-4.5 w-4.5" />
            <motion.span
              className="absolute right-0 top-0 h-2 w-2 rounded-full bg-success"
              animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          </span>
          <div>
            <p className="text-xs font-semibold text-card-foreground">Fatima R. donated ₹5,000</p>
            <p className="text-[10px] text-muted-foreground">2 min ago</p>
          </div>
        </div>
      </motion.div>

      {/* floating impact chip — right lower, desktop only */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.75 }}
        className="pointer-events-none absolute bottom-[16%] right-[9%] hidden -rotate-2 xl:block"
      >
        <div className="rounded-2xl border border-border/60 bg-card/95 p-4 shadow-2xl backdrop-blur">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-hover">Your impact</p>
          <p className="mt-0.5 text-xl font-bold text-card-foreground">₹10,000</p>
          <p className="text-[11px] text-muted-foreground">educates one child for a year</p>
        </div>
      </motion.div>

      {/* the centered card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        {/* glow ring behind the card */}
        <div aria-hidden className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-brand/10 blur-2xl" />

        <div className="relative rounded-3xl border border-white/10 bg-card p-8 shadow-2xl sm:p-10">
          <div className="flex justify-center">
            <Logo />
          </div>
          <h1 className="mt-6 text-center text-2xl font-bold tracking-tight text-foreground">{title}</h1>
          <p className="mt-1.5 text-center text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>

        {/* trust row under the card */}
        <div className="mt-6 flex items-center justify-center gap-6 text-white/60">
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-success" /> 12A/80G Compliant
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <BadgeCheck className="h-3.5 w-3.5 text-info" /> Shari'ah Reviewed
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-medium">
            <HeartHandshake className="h-3.5 w-3.5 text-brand" /> 100% to the cause
          </span>
        </div>
      </motion.div>
    </div>
  );
}