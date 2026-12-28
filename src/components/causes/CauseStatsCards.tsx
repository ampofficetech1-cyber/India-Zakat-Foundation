// portal/src/components/causes/CauseStatsCards.tsx
import { BookOpen, HandCoins, Landmark, Radio, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/format";
import { getCauseFinancials } from "@/lib/cause-calculations";
import type { MyCause } from "@/types/cause";

type Stat = { label: string; value: string; icon: LucideIcon; tone: string };

export function CauseStatsCards({ causes }: { causes: MyCause[] }) {
    const totals = causes.reduce(
        (acc, c) => {
            const f = getCauseFinancials(c);
            acc.collected += f.totalCollection;
            acc.payout += c.payoutDone;
            if (c.status === "Live") acc.live += 1;
            return acc;
        },
        { collected: 0, payout: 0, live: 0 }
    );

    const stats: Stat[] = [
        { label: "Total Causes", value: String(causes.length), icon: BookOpen, tone: "bg-foreground/10 text-foreground" },
        { label: "Live Causes", value: String(totals.live), icon: Radio, tone: "bg-success/10 text-success" },
        { label: "Total Collected", value: formatINR(totals.collected), icon: HandCoins, tone: "bg-primary/20 text-foreground" },
        { label: "Payout Done", value: formatINR(totals.payout), icon: Landmark, tone: "bg-foreground/10 text-foreground" },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ label, value, icon: Icon, tone }) => (
                <div key={label} className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                    <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-xl", tone)}>
                        <Icon className="size-6" />
                    </span>
                    <div className="min-w-0">
                        <p className="text-sm text-muted-foreground">{label}</p>
                        <p className="truncate text-2xl font-bold text-foreground">{value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}