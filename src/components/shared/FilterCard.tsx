// portal/src/components/shared/FilterCard.tsx
"use client";

import { Filter, RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FilterCardProps = {
    title?: string;
    onSubmit: () => void;
    onReset: () => void;
    className?: string;
    children: React.ReactNode;
};

export function FilterCard({ title = "Filter & Search", onSubmit, onReset, className, children }: FilterCardProps) {
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
            className="rounded-2xl border bg-card shadow-sm print:hidden"
        >
            <div className="flex items-center justify-between border-b px-5 py-4">
                <h2 className="flex items-center gap-2 text-subheading text-foreground">
                    <Filter className="size-4 text-primary" /> {title}
                </h2>
                <button
                    type="button"
                    onClick={onReset}
                    className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <RotateCcw className="size-3.5" /> Reset
                </button>
            </div>
            <div className={cn("grid items-end gap-4 p-5 md:grid-cols-2 xl:grid-cols-4", className)}>
                {children}
                <Button type="submit" className="h-12 rounded-xl text-body font-semibold shadow-brand">
                    <Search className="size-4" /> Search
                </Button>
            </div>
        </form>
    );
}