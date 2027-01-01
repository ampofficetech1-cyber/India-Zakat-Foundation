"use client";

import * as React from "react";
import { Filter, Search, X } from "lucide-react";

import { PUBLIC_BLOG_CATEGORIES, publicBlogs } from "@/lib/data/blogs";
import { BlogCard } from "@/components/sections/blogs/blog-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PAGE_SIZE = 4;

const categoryCounts: Record<string, number> = { all: publicBlogs.length };
for (const post of publicBlogs) {
  categoryCounts[post.categorySlug] =
    (categoryCounts[post.categorySlug] ?? 0) + 1;
}

export function BlogsExplorer() {
  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("all");
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPosts = React.useMemo(() => {
    return publicBlogs.filter((post) => {
      if (selectedCategory !== "all" && post.categorySlug !== selectedCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        post.author.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [normalizedQuery, selectedCategory]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredPosts.length - visibleCount);

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setVisibleCount(PAGE_SIZE);
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="blog-posts" className="scroll-mt-24 py-12 sm:py-16">
      <div className="container-page max-w-5xl">
        {/* Search + Category Filter Bar */}
        <div className="rounded-3xl border border-border bg-card p-4 shadow-soft sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search blogs..."
                aria-label="Search blogs"
                className="pl-10! pr-10!"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="w-full sm:w-[320px]">
              <Select
                value={selectedCategory}
                onValueChange={handleCategoryChange}
              >
                <SelectTrigger
                  aria-label="Filter blogs by category"
                  className="h-11! w-full rounded-xl px-3.5 text-sm"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Filter className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <SelectValue placeholder="All Categories" />
                  </span>
                </SelectTrigger>
                <SelectContent position="popper" align="end" className="max-h-80">
                  {PUBLIC_BLOG_CATEGORIES.map((cat) => (
                    <SelectItem key={cat.slug} value={cat.slug}>
                      {cat.label} ({categoryCounts[cat.slug] ?? 0})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground sm:text-sm">
            <p>
              Showing{" "}
              <span className="font-semibold text-foreground">
                {visiblePosts.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-foreground">
                {filteredPosts.length}
              </span>{" "}
              {filteredPosts.length === 1 ? "blog" : "blogs"}
            </p>

            {(query || selectedCategory !== "all") && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetFilters}
              >
                Reset filters
              </Button>
            )}
          </div>
        </div>

        {/* 4-Card Grid + Load More */}
        {visiblePosts.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-base font-semibold text-foreground">
              No matching blogs found
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Try a different keyword or select another category to explore all posts.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={resetFilters}
            >
              Show All Blogs
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {visiblePosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>

            {remainingCount > 0 && (
              <div className="mt-10 flex justify-center">
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                >
                  Load More ({remainingCount} remaining)
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
