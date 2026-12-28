// portal/src/components/dashboard/RecentDonationsCard.tsx
import { EyeOff, Gift } from "lucide-react";
import { cn } from "@/lib/utils";
import { DashboardCard } from "./DashboardCard";
import { formatDate, formatINR } from "@/lib/format";
import { ROUTES } from "@/constants/routes";
import type { DonationType, MyDonation } from "@/lib/mock/donations";

const TYPE_STYLES: Record<DonationType, string> = {
    Zakat: "bg-success/10 text-success",
    Sadaqah: "bg-primary/20 text-foreground",
    "General Donation": "bg-foreground/10 text-foreground",
};

export function RecentDonationsCard({ donations }: { donations: MyDonation[] }) {
    const recent = [...donations].sort((a, b) => b.donatedOn.localeCompare(a.donatedOn)).slice(0, 5);

    return (
        <DashboardCard title="Recent donations" href={ROUTES.myDonations} className="lg:col-span-2">
            {recent.length === 0 ? (
                <div className="flex flex-col items-center py-10 text-center">
                    <Gift className="size-10 text-muted-foreground" />
                    <p className="mt-3 font-semibold text-foreground">No donations yet</p>
                </div>
            ) : (
                <ul className="divide-y">
                    {recent.map((d) => (
                        <li key={d.donationId} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                            <div className="min-w-0 flex-1">
                                <p className="truncate font-medium text-foreground" title={d.causeTitle}>
                                    {d.causeTitle}
                                </p>
                                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <span className="font-mono">{d.causeId}</span> · {formatDate(d.donatedOn)}
                                    {d.anonymous && (
                                        <span className="inline-flex items-center gap-1">
                                            · <EyeOff className="size-3" /> Anonymous
                                        </span>
                                    )}
                                </p>
                            </div>
                            <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", TYPE_STYLES[d.type])}>{d.type}</span>
                            <span className="w-24 text-right font-semibold tabular-nums text-foreground">{formatINR(d.amount)}</span>
                        </li>
                    ))}
                </ul>
            )}
        </DashboardCard>
    );
}