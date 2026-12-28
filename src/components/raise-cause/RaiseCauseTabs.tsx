// portal/src/components/raise-cause/RaiseCauseTabs.tsx
"use client";

import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { RAISE_CAUSE_STEPS } from "@/constants/raise-cause";

type RaiseCauseTabsProps = {
    current: number;
    completed: number[];
    onSelect: (index: number) => void;
};

export function RaiseCauseTabs({ current, completed, onSelect }: RaiseCauseTabsProps) {
    const furthestAllowed = Math.max(-1, ...completed) + 1;

    return (
        <div role="tablist" className="flex overflow-x-auto border-b">
            {RAISE_CAUSE_STEPS.map((step, i) => {
                const Icon = step.icon;
                const active = i === current;
                const done = completed.includes(i);

                return (
                    <button
                        key={step.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        disabled={i > furthestAllowed}
                        onClick={() => onSelect(i)}
                        className={cn(
                            "-mb-px flex shrink-0 items-center gap-2.5 border-b-2 px-7 py-5 text-body font-medium transition-colors disabled:cursor-not-allowed",
                            active
                                ? "border-primary bg-primary/10 font-semibold text-foreground"
                                : "border-transparent text-muted-foreground enabled:hover:text-foreground",
                            done && !active && "text-foreground"
                        )}
                    >
                        {done && !active ? <CircleCheck className="size-5 text-success" /> : <Icon className="size-5" />}
                        {step.label}
                    </button>
                );
            })}
        </div>
    );
}