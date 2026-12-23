"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { categories } from "@/lib/data/categories";
import { Input } from "@/components/ui/input";
import { CategoryCard } from "@/components/shared/category-card";
import { Reveal } from "@/components/shared/reveal";
import { EmptyState } from "@/components/shared/empty-state";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

export default function CategoriesPage() {
  const [query, setQuery] = React.useState("");

  const filtered = categories.filter((c) =>
    `${c.name} ${c.description}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container-page py-12 sm:py-16">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Categories</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-6 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Browse by category
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Every category is reviewed by our Zakat Council for Shari'ah eligibility before causes go live.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search categories…"
            className="pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search categories"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.04}>
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <EmptyState title="No categories found" description="Try a different search term." />
        </div>
      )}
    </div>
  );
}
