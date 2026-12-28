// portal/src/components/dashboard/ActiveCausesCard.tsx
import { HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";
import { DashboardCard } from "./DashboardCard";
import { formatINR } from "@/lib/format";
import { getCauseFinancials } from "@/lib/cause-calculations";
import { ROUTES } from "@/constants/routes";
import type { MyCause } from "@/types/cause";

const DAY = 86_400_000;

function daysLeft(endDate: string) {
    return Math.ceil((new Date(`${endDate}T23:59:59+05:30`).getTime() - Date.now()) / DAY);
}

export function ActiveCausesCard({ causes }: { causes: MyCause[] }) {
    const live = causes.filter((c) => c.status === "Live");

    return (
        <DashboardCard title="Active causes" href={ROUTES.myCauses} className="lg:col-span-2">
            {live.length === 0 ? (
                <div className="flex flex-col items-center py-10 text-center">
                    <HeartHandshake className="size-10 text-muted-foreground" />
                    <p className="mt-3 font-semibold text-foreground">No live causes right now</p>
                    <p className="text-sm text-muted-foreground">Approved causes will appear here.</p>
                </div>
            ) : (
                <ul className="space-y-5">
                    {live.map((cause) => {
                        const f = getCauseFinancials(cause);
                        const percent = Math.min(100, Math.round((f.totalCollection / cause.goalAmount) * 100));
                        const left = daysLeft(cause.endDate);

                        return (
                            <li key={cause.causeId} className="rounded-xl border p-4">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <p className="font-mono text-xs text-muted-foreground">{cause.causeId}</p>
                                        <p className="truncate font-semibold text-foreground">{cause.title}</p>
                                    </div>
                                    <span
                                        className={cn(
                                            "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold",
                                            left <= 7 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"
                                        )}
                                    >
                                        {left > 0 ? `${left} days left` : "Ends today"}
                                    </span>
                                </div>

                                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted">
                                    <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} />
                                </div>

                                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                                    <p className="text-muted-foreground">
                                        <span className="font-semibold text-foreground">{formatINR(f.totalCollection)}</span> raised of{" "}
                                        {formatINR(cause.goalAmount)}
                                    </p>
                                    <p className="font-semibold text-foreground">{percent}%</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </DashboardCard>
    );
}