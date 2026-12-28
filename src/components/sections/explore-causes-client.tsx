"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";

import { causes } from "@/lib/data/causes";
import { categories } from "@/lib/data/categories";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CauseCard } from "@/components/shared/cause-card";
import { EmptyState } from "@/components/shared/empty-state";
import { Reveal } from "@/components/shared/reveal";
import { Skeleton } from "@/components/ui/skeleton";

type SortKey = "trending" | "featured" | "newest" | "goal-high" | "urgent";

const SORT_LABELS: Record<SortKey, string> = {
  trending: "Trending",
  featured: "Featured",
  newest: "Newest",
  urgent: "Ending soon",
  "goal-high": "Highest goal",
};

export function ExploreCausesClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") ?? "all";
  const rawSort = searchParams.get("sort");
  const sort: SortKey = rawSort && rawSort in SORT_LABELS ? (rawSort as SortKey) : "trending";
  const [query, setQuery] = React.useState("");
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const updateParams = (mutate: (params: URLSearchParams) => void) => {
    const params = new URLSearchParams(searchParams.toString());
    mutate(params);
    router.replace(`${pathname}${params.size ? `?${params}` : ""}`, { scroll: false });
  };

  const setCategory = (slug: string) =>
    updateParams((params) => {
      if (slug === "all") params.delete("category");
      else params.set("category", slug);
    });

  const setSort = (nextSort: SortKey) =>
    updateParams((params) => {
      if (nextSort === "trending") params.delete("sort");
      else params.set("sort", nextSort);
    });

  const pool = React.useMemo(
    () => (sort === "featured" ? causes.filter((c) => c.featured) : causes),
    [sort]
  );

  const countFor = (slug: string) => {
    if (slug === "all") return pool.length;
    const cat = categories.find((c) => c.slug === slug);
    return cat ? pool.filter((c) => c.category === cat.name).length : 0;
  };

  const activeCategory = categories.find((c) => c.slug === category);

  const filtered = React.useMemo(() => {
    let list = pool.filter((c) =>
      `${c.title} ${c.location} ${c.beneficiary}`.toLowerCase().includes(query.toLowerCase())
    );

    if (activeCategory) list = list.filter((c) => c.category === activeCategory.name);

    switch (sort) {
      case "goal-high":
        list = [...list].sort((a, b) => b.goal - a.goal);
        break;
      case "urgent":
        list = [...list].sort((a, b) => a.daysLeft - b.daysLeft);
        break;
      case "newest":
        list = [...list].sort((a, b) => Number(b.id.slice(1)) - Number(a.id.slice(1)));
        break;
      default:
        list = [...list].sort((a, b) => b.raised / b.goal - a.raised / a.goal);
    }

    return list;
  }, [pool, query, activeCategory, sort]);

  const hasFilters = category !== "all" || query.length > 0 || sort === "featured";

  const clearAll = () => {
    setQuery("");
    updateParams((params) => {
      params.delete("category");
      params.delete("sort");
    });
  };

  const CategoryPills = (
    <div className="flex flex-wrap gap-2">
      {[{ slug: "all", name: "All" }, ...categories].map((c) => {
        const active = category === c.slug;
        return (
          <button
            key={c.slug}
            onClick={() => setCategory(c.slug)}
            aria-pressed={active}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all",
              active
                ? "border-brand bg-brand text-brand-foreground shadow-soft"
                : "border-border bg-card text-foreground hover:border-brand/60 hover:text-brand-hover"
            )}
          >
            {c.name}
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums",
                active ? "bg-brand-foreground/15 text-brand-foreground" : "bg-muted text-muted-foreground"
              )}
            >
              {countFor(c.slug)}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="pb-16">
      {/* dark header band */}
      <section className="relative overflow-hidden bg-secondary">
        <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-brand/15 blur-3xl" />
        <div className="container-page relative py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">Give with intention</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Explore Causes
          </h1>
          <p className="mt-2 max-w-xl text-sm text-white/60">
            {causes.length} verified causes across {categories.length} categories — every one
            field-checked and Zakat Council reviewed before going live.
          </p>
        </div>
      </section>

      {/* sticky filter toolbar */}
      <div className="z-30 border-b border-border bg-background/90 backdrop-blur-lg sm:sticky sm:top-[4.5rem]">
        <div className="container-page space-y-3 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by title, location, or beneficiary…"
                className="pl-10 pr-10"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search causes"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger className="sm:w-48" aria-label="Sort causes">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <SelectValue placeholder="Sort by" />
                </div>
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
                  <SelectItem key={key} value={key}>
                    {SORT_LABELS[key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {CategoryPills}
        </div>
      </div>

      {/* results */}
      <div className="container-page mt-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
            {sort === "featured" ? "featured " : ""}
            {filtered.length === 1 ? "cause" : "causes"}
            {activeCategory && (
              <>
                {" "}
                in <span className="font-semibold text-foreground">{activeCategory.name}</span>
              </>
            )}
            {query && (
              <>
                {" "}
                for "<span className="font-semibold text-foreground">{query}</span>"
              </>
            )}
          </p>
          {hasFilters && (
            <button
              onClick={clearAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-hover hover:underline"
            >
              <X className="h-3.5 w-3.5" /> Clear all filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cause, i) => (
              <Reveal key={cause.id} delay={(i % 6) * 0.05}>
                <CauseCard cause={cause} />
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No causes match your filters"
            description="Try clearing your search or choosing a different category."
            actionLabel="Clear filters"
            onAction={clearAll}
          />
        )}
      </div>
    </div>
  );
}