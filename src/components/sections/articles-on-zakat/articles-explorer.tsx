"use client";

import * as React from "react";
import {
  BookMarked,
  ChevronsDownUp,
  ChevronsUpDown,
  ExternalLink,
  Search,
  UserRound,
  X,
} from "lucide-react";

import {
  zakatArticleCategories,
  zakatArticles,
  type ZakatArticleCategory,
} from "@/lib/data/articles-on-zakat";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const mobileCategoryLabelMap: Record<"all" | ZakatArticleCategory, string> = {
  all: "All",
  india: "India",
  poverty: "Poverty",
  governance: "Governance",
  fintech: "Fintech",
  economics: "Economics",
};

const categoryLabelMap: Record<ZakatArticleCategory, string> = {
  india: "India & Community",
  poverty: "Poverty & Welfare",
  governance: "Governance & Institutions",
  fintech: "Fintech & Digital",
  economics: "Economics & Shariah",
};

const categoryCounts: Record<"all" | ZakatArticleCategory, number> = {
  all: zakatArticles.length,
  india: 0,
  poverty: 0,
  governance: 0,
  fintech: 0,
  economics: 0,
};
for (const article of zakatArticles) {
  categoryCounts[article.category] += 1;
}

function formatHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Open Source";
  }
}

export function ArticlesExplorer() {
  const [query, setQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState<
    "all" | ZakatArticleCategory
  >("all");
  const [openItems, setOpenItems] = React.useState<string[]>(["a-1", "a-2"]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredArticles = React.useMemo(() => {
    return zakatArticles.filter((article) => {
      if (activeCategory !== "all" && article.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      const numMatch =
        `#${article.id}` === normalizedQuery ||
        String(article.id) === normalizedQuery;
      if (numMatch) return true;
      return (
        article.title.toLowerCase().includes(normalizedQuery) ||
        (article.author?.toLowerCase().includes(normalizedQuery) ?? false) ||
        (article.year?.includes(normalizedQuery) ?? false) ||
        article.summary.some((p) => p.toLowerCase().includes(normalizedQuery)) ||
        article.reference.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeCategory, normalizedQuery]);

  const filteredIds = React.useMemo(
    () => filteredArticles.map((a) => `a-${a.id}`),
    [filteredArticles]
  );

  const allExpanded =
    filteredIds.length > 0 &&
    filteredIds.every((id) => openItems.includes(id));

  const toggleExpandAll = () => {
    setOpenItems(allExpanded ? [] : filteredIds);
  };

  const resetFilters = () => {
    setQuery("");
    setActiveCategory("all");
    setOpenItems(["a-1", "a-2"]);
  };

  return (
    <section id="articles-library" className="scroll-mt-24 py-12 sm:py-16">
      <div className="container-page max-w-4xl">
        {/* Search + Theme Filter Bar */}
        <div className="rounded-3xl border border-border bg-card p-4 shadow-soft sm:p-6">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles on Zakat"
              className="pl-10! pr-10! text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2 sm:mt-4 sm:flex sm:flex-wrap">
            {zakatArticleCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-2.5 text-xs font-semibold transition-colors sm:h-auto sm:px-3 sm:py-1.5 sm:text-sm",
                    isActive
                      ? "border-secondary bg-secondary text-white"
                      : "border-border bg-muted/40 text-muted-foreground hover:border-foreground/20 hover:bg-muted hover:text-foreground"
                  )}
                >
                  <span className="sm:hidden">{mobileCategoryLabelMap[cat.id]}</span>
                  <span className="hidden sm:inline">{cat.label}</span>
                  <span
                    className={cn(
                      "text-[11px]",
                      isActive ? "text-white/75" : "text-muted-foreground/80"
                    )}
                  >
                    ({categoryCounts[cat.id]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3.5 text-xs text-muted-foreground sm:text-sm">
            <p>
              Showing{" "}
              <span className="font-semibold text-foreground">
                {filteredArticles.length}
              </span>{" "}
              of {zakatArticles.length} articles
            </p>

            <div className="flex items-center gap-2">
              {(query || activeCategory !== "all") && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                >
                  Reset filters
                </Button>
              )}
              {filteredArticles.length > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={toggleExpandAll}
                >
                  {allExpanded ? (
                    <>
                      <ChevronsDownUp className="h-3.5 w-3.5" /> Collapse All
                    </>
                  ) : (
                    <>
                      <ChevronsUpDown className="h-3.5 w-3.5" /> Expand All
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Articles List */}
        {filteredArticles.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-base font-semibold text-foreground">
              No matching articles found
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Try a broader keyword or reset filters to browse all{" "}
              {zakatArticles.length} curated Zakat articles.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={resetFilters}
            >
              Show All {zakatArticles.length} Articles
            </Button>
          </div>
        ) : (
          <Accordion
            type="multiple"
            value={openItems}
            onValueChange={setOpenItems}
            className="mt-6 space-y-3"
          >
            {filteredArticles.map((article) => (
              <AccordionItem key={article.id} value={`a-${article.id}`}>
                <AccordionTrigger className="min-w-0 items-start py-4 text-sm sm:text-base">
                  <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 pr-2">
                    <div className="flex max-w-full flex-wrap items-center gap-1.5">
                      <Badge variant="success" className="font-mono text-[11px]">
                        #{String(article.id).padStart(2, "0")}
                      </Badge>
                      {article.year && (
                        <Badge variant="muted" className="text-[11px]">
                          {article.year}
                        </Badge>
                      )}
                      <Badge
                        variant="outline"
                        className="h-auto max-w-full whitespace-normal py-0.5 text-left text-[11px] font-medium leading-snug text-muted-foreground"
                      >
                        {categoryLabelMap[article.category]}
                      </Badge>
                    </div>

                    <span className="w-full break-words leading-snug text-foreground">
                      {article.title}
                    </span>

                    {article.author && (
                      <span className="inline-flex max-w-full items-start gap-1.5 text-xs font-normal text-muted-foreground">
                        <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success/80" />
                        <span className="break-words">{article.author}</span>
                      </span>
                    )}
                  </div>
                </AccordionTrigger>

                <AccordionContent className="space-y-4 border-t border-border/60 pt-4">
                  <div className="min-w-0 space-y-2.5 break-words text-sm leading-relaxed text-muted-foreground">
                    {article.summary.map((paragraph, idx) => (
                      <p key={`${article.id}-s-${idx}`}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="rounded-xl border border-border/70 bg-muted/40 p-3.5 text-xs">
                    <div className="flex items-start gap-2 text-foreground/85">
                      <BookMarked className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                      <p className="min-w-0 break-words leading-relaxed">
                        <span className="font-semibold text-foreground">
                          Reference:{" "}
                        </span>
                        {article.reference}
                      </p>
                    </div>

                    {article.url && (
                      <div className="mt-2.5 pl-5.5">
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={article.url}
                          className="inline-flex max-w-full items-center gap-1.5 font-semibold text-success hover:underline"
                        >
                          <span className="truncate">
                            Read source ({formatHost(article.url)})
                          </span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </section>
  );
}
