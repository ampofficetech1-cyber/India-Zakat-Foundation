// portal/src/components/shared/StatCard.tsx
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const TONES = {
    navy: "bg-foreground/10 text-foreground",
    gold: "bg-primary/20 text-foreground",
    success: "bg-success/10 text-success",
} as const;

type StatCardProps = {
    label: string;
    value: string;
    icon: LucideIcon;
    tone?: keyof typeof TONES;
    hint?: string;
};

export function StatCard({ label, value, icon: Icon, tone = "navy", hint }: StatCardProps) {
    return (
        <div className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm">
            <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-xl", TONES[tone])}>
                <Icon className="size-6" />
            </span>
            <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="truncate text-2xl font-bold text-foreground">{value}</p>
                {hint && <p className="truncate text-xs text-muted-foreground">{hint}</p>}
            </div>
        </div>
    );
}