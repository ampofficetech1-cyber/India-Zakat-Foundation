// portal/src/components/donations/GivingSummaryCard.tsx
"use client";

import { toast } from "sonner";
import { FileBadge, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/format";
import { financialYearLabel, isInFinancialYear } from "@/lib/financial-year";
import type { DonationType, MyDonation } from "@/lib/mock/donations";

const TYPES: { type: DonationType; bar: string; dot: string }[] = [
    { type: "Zakat", bar: "bg-success", dot: "bg-success" },
    { type: "Sadaqah", bar: "bg-primary", dot: "bg-primary" },
    { type: "General Donation", bar: "bg-foreground", dot: "bg-foreground" },
];

const OUTLINE =
    "h-10 rounded-xl border-foreground/20 text-foreground hover:border-foreground hover:bg-foreground hover:text-background";

export function GivingSummaryCard({ donations }: { donations: MyDonation[] }) {
    const fyLabel = financialYearLabel();
    const fyDonations = donations.filter((d) => isInFinancialYear(d.donatedOn));
    const total = fyDonations.reduce((sum, d) => sum + d.amount, 0);

    const rows = TYPES.map((t) => {
        const amount = fyDonations.filter((d) => d.type === t.type).reduce((sum, d) => sum + d.amount, 0);
        return { ...t, amount, percent: total ? Math.round((amount / total) * 100) : 0 };
    });

    return (
        <section className="flex flex-col rounded-2xl border bg-card shadow-sm">
            <header className="flex items-center justify-between border-b px-5 py-4">
                <h2 className="text-subheading text-foreground">Giving summary</h2>
                <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">{fyLabel}</span>
            </header>

            <div className="flex-1 space-y-5 p-5">
                <div>
                    <p className="text-sm text-muted-foreground">Given this financial year</p>
                    <p className="text-3xl font-bold text-foreground">{formatINR(total)}</p>
                </div>

                <div className="flex h-3 overflow-hidden rounded-full bg-muted">
                    {rows.map((r) => (
                        <div key={r.type} className={cn("h-full", r.bar)} style={{ width: `${r.percent}%` }} />
                    ))}
                </div>

                <ul className="space-y-3">
                    {rows.map((r) => (
                        <li key={r.type} className="flex items-center justify-between text-sm">
                            <span className="flex items-center gap-2 text-foreground">
                                <span className={cn("size-2.5 rounded-full", r.dot)} />
                                {r.type}
                            </span>
                            <span className="tabular-nums text-muted-foreground">
                                <span className="font-semibold text-foreground">{formatINR(r.amount)}</span> · {r.percent}%
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="grid gap-2 border-t p-5 sm:grid-cols-2">
                <Button
                    variant="outline"
                    className={OUTLINE}
                    onClick={() => toast.success(`${fyLabel} statement`, { description: "Download will be available once the API is connected." })}
                >
                    <FileText className="size-4" /> Annual Statement
                </Button>
                <Button
                    variant="outline"
                    className={OUTLINE}
                    onClick={() => toast.success("80G certificate", { description: "Issued for eligible donations with PAN on record." })}
                >
                    <FileBadge className="size-4" /> 80G Certificate
                </Button>
            </div>
        </section>
    );
}