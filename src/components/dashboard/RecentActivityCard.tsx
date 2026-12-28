// portal/src/components/dashboard/RecentActivityCard.tsx
import { DashboardCard } from "./DashboardCard";
import { CauseStatusBadge } from "@/components/causes/CauseStatusBadge";
import { formatDateTime } from "@/lib/format";
import type { MyCause } from "@/types/cause";

export function RecentActivityCard({ causes }: { causes: MyCause[] }) {
    const activity = causes
        .flatMap((c) => c.history.map((h) => ({ ...h, causeId: c.causeId, title: c.title })))
        .sort((a, b) => b.changedOn.localeCompare(a.changedOn))
        .slice(0, 6);

    return (
        <DashboardCard title="Recent activity">
            <ol className="relative space-y-5 border-l-2 border-border pl-5">
                {activity.map((a, i) => (
                    <li key={`${a.causeId}-${a.changedOn}-${i}`} className="relative">
                        <span className="absolute -left-[27px] top-1 size-3 rounded-full border-2 border-card bg-primary ring-2 ring-primary/30" />
                        <div className="flex flex-wrap items-center gap-2">
                            <CauseStatusBadge status={a.status} />
                            <span className="text-sm font-medium text-foreground">{a.reason}</span>
                        </div>
                        <p className="mt-1 truncate text-xs text-muted-foreground" title={a.title}>
                            <span className="font-mono">{a.causeId}</span> · {a.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {a.changedBy} · {formatDateTime(a.changedOn)}
                        </p>
                    </li>
                ))}
            </ol>
        </DashboardCard>
    );
}