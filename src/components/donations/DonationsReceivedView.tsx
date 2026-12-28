// portal/src/components/donations/DonationsReceivedView.tsx
"use client";

import { useMemo, useState } from "react";
import { EyeOff, HandCoins, Receipt, TrendingUp, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/FormField";
import { SelectInput } from "@/components/shared/SelectInput";
import { FilterCard } from "@/components/shared/FilterCard";
import { StatCard } from "@/components/shared/StatCard";
import { DataTable, type DataColumn } from "@/components/shared/DataTable";
import { formatDate, formatINR } from "@/lib/format";
import { INPUT_CLASS } from "@/constants/form-styles";
import type { ReceivedDonation } from "@/lib/mock/donations-received";

const COLUMNS: DataColumn<ReceivedDonation>[] = [
    {
        id: "causeId",
        label: "Cause ID",
        sortValue: (r) => r.causeId,
        exportValue: (r) => r.causeId,
        render: (r) => <span className="font-mono text-xs font-semibold text-success">{r.causeId}</span>,
        cellClassName: "whitespace-nowrap",
    },
    {
        id: "causeTitle",
        label: "Cause",
        sortValue: (r) => r.causeTitle.toLowerCase(),
        exportValue: (r) => r.causeTitle,
        render: (r) => (
            <span className="block max-w-80 truncate font-medium text-foreground" title={r.causeTitle}>
                {r.causeTitle}
            </span>
        ),
    },
    {
        id: "donor",
        label: "Donor Name",
        sortValue: (r) => (r.donorName ?? "zzz").toLowerCase(),
        exportValue: (r) => r.donorName ?? "Anonymous",
        render: (r) =>
            r.donorName ? (
                <span className="whitespace-nowrap text-foreground">{r.donorName}</span>
            ) : (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap italic text-muted-foreground">
                    <EyeOff className="size-3.5" /> Anonymous
                </span>
            ),
    },
    {
        id: "amount",
        label: "Donation Amount",
        align: "right",
        sortValue: (r) => r.amount,
        exportValue: (r) => String(r.amount),
        render: (r) => <span className="font-semibold tabular-nums text-foreground">{formatINR(r.amount)}</span>,
    },
    {
        id: "donatedOn",
        label: "Date",
        sortValue: (r) => r.donatedOn,
        exportValue: (r) => formatDate(r.donatedOn),
        render: (r) => <span className="text-muted-foreground">{formatDate(r.donatedOn)}</span>,
        cellClassName: "whitespace-nowrap",
    },
];

type Filters = { causeId: string; donor: string; from: string; to: string };
const EMPTY: Filters = { causeId: "all", donor: "", from: "", to: "" };

export function DonationsReceivedView({ donations }: { donations: ReceivedDonation[] }) {
    const [draft, setDraft] = useState<Filters>(EMPTY);
    const [filters, setFilters] = useState<Filters>(EMPTY);

    // Only successful donations count as money received
    const received = useMemo(() => donations.filter((d) => d.status === "Success"), [donations]);

    const causeOptions = useMemo(() => {
        const unique = new Map(received.map((d) => [d.causeId, d.causeTitle]));
        return [
            { value: "all", label: "- All Causes -" },
            ...[...unique].map(([id, title]) => ({ value: id, label: `${id} – ${title}` })),
        ];
    }, [received]);

    const filtered = useMemo(() => {
        const donorQ = filters.donor.trim().toLowerCase();
        return received.filter((d) => {
            const day = d.donatedOn.slice(0, 10);
            return (
                (filters.causeId === "all" || d.causeId === filters.causeId) &&
                (!donorQ || (d.donorName ?? "anonymous").toLowerCase().includes(donorQ)) &&
                (!filters.from || day >= filters.from) &&
                (!filters.to || day <= filters.to)
            );
        });
    }, [received, filters]);

    const stats = useMemo(() => {
        const total = filtered.reduce((sum, d) => sum + d.amount, 0);
        const named = new Set(filtered.filter((d) => d.donorName).map((d) => d.donorName));
        const anonymous = filtered.filter((d) => !d.donorName).length;
        return {
            total,
            count: filtered.length,
            donors: named.size + anonymous,
            anonymous,
            average: filtered.length ? Math.round(total / filtered.length) : 0,
        };
    }, [filtered]);

    const set = <K extends keyof Filters>(key: K, value: Filters[K]) => setDraft((d) => ({ ...d, [key]: value }));

    return (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total Received" value={formatINR(stats.total)} icon={HandCoins} tone="success" />
                <StatCard label="Donations" value={String(stats.count)} icon={Receipt} tone="gold" />
                <StatCard
                    label="Donors"
                    value={String(stats.donors)}
                    icon={Users}
                    hint={stats.anonymous ? `${stats.anonymous} anonymous` : undefined}
                />
                <StatCard label="Average Donation" value={formatINR(stats.average)} icon={TrendingUp} />
            </div>

            <FilterCard
                onSubmit={() => setFilters(draft)}
                onReset={() => {
                    setDraft(EMPTY);
                    setFilters(EMPTY);
                }}
            >
                <FormField id="fCause" label="Cause">
                    <SelectInput id="fCause" value={draft.causeId} onChange={(v) => set("causeId", v)} options={causeOptions} />
                </FormField>
                <FormField id="fDonor" label="Donor Name">
                    <Input
                        id="fDonor"
                        value={draft.donor}
                        onChange={(e) => set("donor", e.target.value)}
                        placeholder="Search donor..."
                        className={INPUT_CLASS}
                    />
                </FormField>
                <FormField id="fFrom" label="From Date">
                    <Input
                        id="fFrom"
                        type="date"
                        value={draft.from}
                        max={draft.to || undefined}
                        onChange={(e) => set("from", e.target.value)}
                        className={INPUT_CLASS}
                    />
                </FormField>
                <FormField id="fTo" label="To Date">
                    <Input
                        id="fTo"
                        type="date"
                        value={draft.to}
                        min={draft.from || undefined}
                        onChange={(e) => set("to", e.target.value)}
                        className={INPUT_CLASS}
                    />
                </FormField>
            </FilterCard>

            <DataTable
                rows={filtered}
                columns={COLUMNS}
                getRowId={(r) => r.donationId}
                defaultSort={{ id: "donatedOn", dir: "desc" }}
                exportFileName="donations-on-my-causes"
                itemLabel="donations"
                emptyTitle="No donations found"
            />
        </div>
    );
}