"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Category } from "@/types";
import { getIcon } from "@/components/shared/icon-map";

export function CategoryCard({ category, className }: { category: Category; className?: string }) {
  const Icon = getIcon(category.icon);

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className={className}>
      <Link
        href={`/causes?category=${category.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"
      >
        <span
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${category.accent}1A`, color: category.accent }}
        >
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="text-base font-semibold text-foreground">{category.name}</h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-muted-foreground">{category.description}</p>
        <div className="mt-4 flex items-center justify-between text-xs font-semibold">
          <span className="text-muted-foreground">{category.causeCount} causes</span>
          <span className="inline-flex items-center gap-1 text-brand-hover opacity-0 transition-opacity group-hover:opacity-100">
            Explore <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}