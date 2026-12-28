// portal/src/components/shared/TagInput.tsx
"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type TagInputProps = {
    id: string;
    value: string[];
    onChange: (tags: string[]) => void;
    max?: number;
    placeholder?: string;
    invalid?: boolean;
};

export function TagInput({ id, value, onChange, max = 5, placeholder = "Type and press Enter", invalid }: TagInputProps) {
    const [draft, setDraft] = useState("");
    const full = value.length >= max;

    const add = () => {
        const tag = draft.trim().replace(/,$/, "").toLowerCase();
        if (tag && !value.includes(tag) && !full) onChange([...value, tag]);
        setDraft("");
    };

    return (
        <div
            className={cn(
                "flex min-h-12 flex-wrap items-center gap-2 rounded-xl border bg-card px-3 py-2 focus-within:ring-2 focus-within:ring-ring/30",
                invalid && "border-destructive"
            )}
        >
            {value.map((tag) => (
                <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-foreground"
                >
                    #{tag}
                    <button
                        type="button"
                        onClick={() => onChange(value.filter((t) => t !== tag))}
                        aria-label={`Remove tag ${tag}`}
                        className="rounded-full p-0.5 hover:bg-foreground/10"
                    >
                        <X className="size-3" />
                    </button>
                </span>
            ))}
            <input
                id={id}
                value={draft}
                disabled={full}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        add();
                    } else if (e.key === "Backspace" && !draft && value.length) {
                        onChange(value.slice(0, -1));
                    }
                }}
                onBlur={add}
                placeholder={full ? `Maximum ${max} tags` : placeholder}
                className="min-w-32 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
            />
        </div>
    );
}