"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calculator,
  ChevronsDownUp,
  ChevronsUpDown,
  ExternalLink,
  Phone,
  Search,
  X,
} from "lucide-react";

import {
  zakatQuestionCategories,
  zakatQuestions,
  type ZakatQuestionCategory,
} from "@/lib/data/questions-on-zakat";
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

function formatReferenceLabel(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return "Reference Source";
  }
}

const categoryCounts: Record<"all" | ZakatQuestionCategory, number> = {
  all: zakatQuestions.length,
  basics: 0,
  assets: 0,
  business: 0,
  recipients: 0,
  timing: 0,
};
for (const q of zakatQuestions) {
  categoryCounts[q.category] += 1;
}

export function QuestionsExplorer() {
  const [query, setQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState<
    "all" | ZakatQuestionCategory
  >("all");
  const [openItems, setOpenItems] = React.useState<string[]>(["q-1"]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredQuestions = React.useMemo(() => {
    return zakatQuestions.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      const qNum = `q${item.id}`;
      if (qNum === normalizedQuery || String(item.id) === normalizedQuery) {
        return true;
      }
      return (
        item.question.toLowerCase().includes(normalizedQuery) ||
        (item.topic?.toLowerCase().includes(normalizedQuery) ?? false) ||
        item.answers.some((a) => a.toLowerCase().includes(normalizedQuery)) ||
        (item.endorsement?.toLowerCase().includes(normalizedQuery) ?? false)
      );
    });
  }, [activeCategory, normalizedQuery]);

  const filteredIds = React.useMemo(
    () => filteredQuestions.map((q) => `q-${q.id}`),
    [filteredQuestions]
  );

  const allExpanded =
    filteredIds.length > 0 &&
    filteredIds.every((id) => openItems.includes(id));

  const toggleExpandAll = () => {
    if (allExpanded) {
      setOpenItems([]);
    } else {
      setOpenItems(filteredIds);
    }
  };

  const resetFilters = () => {
    setQuery("");
    setActiveCategory("all");
    setOpenItems(["q-1"]);
  };

  return (
    <>
      <section id="qa-library" className="scroll-mt-24 py-12 sm:py-16">
        <div className="container-page max-w-4xl">
          {/* Search + Category Filter Bar */}
          <div className="rounded-3xl border border-border bg-card p-4 shadow-soft sm:p-6">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any question, keyword, or ruling (e.g. gold, provident fund, parents, plot, Q45)..."
                aria-label="Search Zakat questions"
                className="pl-10! pr-10!"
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

            <div className="mt-4 flex flex-wrap gap-2">
              {zakatQuestionCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                      isActive
                        ? "border-secondary bg-secondary text-white"
                        : "border-border bg-muted/40 text-muted-foreground hover:border-foreground/20 hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <span>{cat.label}</span>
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
                  {filteredQuestions.length}
                </span>{" "}
                of {zakatQuestions.length} questions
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
                {filteredQuestions.length > 0 && (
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

          {/* Questions List */}
          {filteredQuestions.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-border bg-card p-10 text-center">
              <p className="text-base font-semibold text-foreground">
                No matching Zakat questions found
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Try a different keyword or reset the category filter to browse all{" "}
                {zakatQuestions.length} curated Q&amp;As.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={resetFilters}
              >
                Show All {zakatQuestions.length} Questions
              </Button>
            </div>
          ) : (
            <Accordion
              type="multiple"
              value={openItems}
              onValueChange={setOpenItems}
              className="mt-6 space-y-3"
            >
              {filteredQuestions.map((item) => (
                <AccordionItem key={item.id} value={`q-${item.id}`}>
                  <AccordionTrigger className="min-w-0 items-start py-4 text-sm sm:text-base">
                    <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 pr-2">
                      <div className="flex max-w-full flex-wrap items-center gap-2">
                        <Badge variant="success" className="font-mono text-[11px]">
                          Q{item.id}
                        </Badge>
                        {item.topic && (
                          <Badge
                            variant="outline"
                            className="h-auto max-w-full whitespace-normal py-0.5 text-left text-[11px] font-medium leading-snug text-muted-foreground"
                          >
                            {item.topic}
                          </Badge>
                        )}
                      </div>
                      <span className="w-full break-words leading-snug text-foreground">
                        {item.question}
                      </span>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="space-y-3 border-t border-border/60 pt-4">
                    <div className="min-w-0 space-y-2.5 break-words text-sm leading-relaxed text-muted-foreground">
                      {item.answers.map((paragraph, idx) => (
                        <p key={`${item.id}-a-${idx}`}>{paragraph}</p>
                      ))}
                    </div>

                    {item.endorsement && (
                      <p className="flex items-start gap-2 rounded-xl bg-muted/50 px-3.5 py-2.5 text-xs font-medium text-foreground/85">
                        <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                        <span>{item.endorsement}</span>
                      </p>
                    )}

                    {item.reference && (
                      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                        <span className="font-semibold text-foreground/75">
                          Reference:
                        </span>
                        <a
                          href={item.reference}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={item.reference}
                          className="inline-flex max-w-full items-center gap-1.5 font-medium text-success hover:underline"
                        >
                          <span className="truncate">
                            {formatReferenceLabel(item.reference)}
                          </span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className="relative overflow-hidden bg-secondary py-12 sm:py-14">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.05]" />
        <div className="container-page relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Still Have a Specific Zakat Question?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
              Speak directly with qualified Islamic scholars on our Ulema Zakat Helpline, or
              calculate your annual Zakat obligation in minutes.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild className="shadow-glow">
              <Link href="/explore/ulema-helpline">
                <Phone className="h-4 w-4" /> Ulema Zakat Helpline
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/explore/zakat-calculator">
                <Calculator className="h-4 w-4" /> Zakat Calculator{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
