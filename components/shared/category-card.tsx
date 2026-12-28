"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Category } from "@/types";
import { cn } from "@/lib/utils";
import { getIcon } from "@/components/shared/icon-map";

export function CategoryCard({ category, className }: { category: Category; className?: string }) {
  const Icon = getIcon(category.icon);

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className={cn("h-full", className)}>
      <Link
        href={`/causes?category=${category.slug}`}
        className="group flex h-full flex-row items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft transition-shadow hover:shadow-lift sm:flex-col sm:items-stretch sm:gap-0 sm:p-6"
      >
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:mb-4"
          style={{ backgroundColor: `${category.accent}1A`, color: category.accent }}
        >
          <Icon className="h-6 w-6" />
        </span>

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="text-base font-semibold text-foreground">{category.name}</h3>
          <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground sm:mt-1.5 sm:flex-1 sm:text-sm">
            {category.description}
          </p>
          <div className="mt-2 flex items-center justify-between text-xs font-semibold sm:mt-4">
            <span className="whitespace-nowrap text-muted-foreground">{category.causeCount} causes</span>
            <span className="hidden items-center gap-1 text-brand-hover opacity-0 transition-opacity group-hover:opacity-100 sm:inline-flex">
              Explore <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 sm:hidden" />
      </Link>
    </motion.div>
  );
}
