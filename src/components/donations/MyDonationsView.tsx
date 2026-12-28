// portal/src/components/donations/MyDonationsView.tsx
"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CalendarCheck, CalendarDays, Download, HandHeart, HeartHandshake, Mail, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { FormField } from "@/components/shared/FormField";
import { SelectInput } from "@/components/shared/SelectInput";
import { FilterCard } from "@/components/shared/FilterCard";
import { StatCard } from "@/components/shared/StatCard";
import { DataTable, type DataColumn, type DataRowAction } from "@/components/shared/DataTable";
import { GivingSummaryCard } from "./GivingSummaryCard";
import { formatDate, formatINR } from "@/lib/format";
import { financialYearLabel, isInFinancialYear } from "@/lib/financial-year";
import { CATEGORIES } from "@/lib/mock/masters";
import { ROUTES } from "@/constants/routes";
import { INPUT_CLASS } from "@/constants/form-styles";
import type { DonationType, MyDonation } from "@/lib/mock/donations";

const TYPE_STYLES: Record<DonationType, string> = {
    Zakat: "bg-success/10 text-success",
    Sadaqah: "bg-primary/20 text-foreground",
    "General Donation": "bg-foreground/10 text-foreground",
};

const TYPE_OPTIONS = [
    { value: "all", label: "- All Types -" },
    { value: "Zakat", label: "Zakat" },
    { value: "Sadaqah", label: "Sadaqah" },
    { value: "General Donation", label: "General Donation" },
];

const categoryLabel = (id: string) => CATEGORIES.find((c) => c.value === id)?.label ?? "";

const COLUMNS: DataColumn<MyDonation>[] = [
    {
        id: "donatedOn",
        label: "Date",
        sortValue: (r) => r.donatedOn,
        exportValue: (r) => formatDate(r.donatedOn),
        render: (r) => <span className="text-muted-foreground">{formatDate(r.donatedOn)}</span>,
        cellClassName: "whitespace-nowrap",
    },
    {
        id: "donationId",
        label: "Donation ID",
        sortValue: (r) => r.donationId,
        exportValue: (r) => r.donationId,
        render: (r) => <span className="font-mono text-xs font-semibold text-foreground">{r.donationId}</span>,
        cellClassName: "whitespace-nowrap",
    },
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
        label: "Cause Title",
        sortValue: (r) => r.causeTitle.toLowerCase(),
        exportValue: (r) => r.causeTitle,
        render: (r) => (
            <span className="block max-w-64 truncate font-medium text-foreground" title={r.causeTitle}>
                {r.causeTitle}
            </span>
        ),
    },
    {
        id: "category",
        label: "Category",
        sortValue: (r) => categoryLabel(r.categoryId),
        exportValue: (r) => categoryLabel(r.categoryId),
        render: (r) => <span className="whitespace-nowrap text-muted-foreground">{categoryLabel(r.categoryId)}</span>,
    },
    {
        id: "type",
        label: "Type",
        sortValue: (r) => r.type,
        exportValue: (r) => r.type,
        render: (r) => (
            <span className={cn("inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold", TYPE_STYLES[r.type])}>
                {r.type}
            </span>
        ),
    },
    {
        id: "amount",
        label: "Amount",
        align: "right",
        sortValue: (r) => r.amount,
        exportValue: (r) => String(r.amount),
        render: (r) => <span className="font-semibold tabular-nums text-foreground">{formatINR(r.amount)}</span>,
    },
];

type Filters = { cause: string; type: string; from: string; to: string };
const EMPTY: Filters = { cause: "", type: "all", from: "", to: "" };

const ICON_BTN = "size-8 rounded-lg text-muted-foreground hover:bg-primary/15 hover:text-foreground";

export function MyDonationsView({ initialDonations }: { initialDonations: MyDonation[] }) {
    const [donations, setDonations] = useState(initialDonations);
    const [draft, setDraft] = useState<Filters>(EMPTY);
    const [filters, setFilters] = useState<Filters>(EMPTY);

    const filtered = useMemo(() => {
        const q = filters.cause.trim().toLowerCase();
        return donations.filter((d) => {
            const day = d.donatedOn.slice(0, 10);
            return (
                (!q || d.causeId.toLowerCase().includes(q) || d.causeTitle.toLowerCase().includes(q)) &&
                (filters.type === "all" || d.type === filters.type) &&
                (!filters.from || day >= filters.from) &&
                (!filters.to || day <= filters.to)
            );
        });
    }, [donations, filters]);

    const stats = useMemo(() => {
        const lifetime = donations.reduce((sum, d) => sum + d.amount, 0);
        const thisFy = donations.filter((d) => isInFinancialYear(d.donatedOn)).reduce((sum, d) => sum + d.amount, 0);
        const last = [...donations].sort((a, b) => b.donatedOn.localeCompare(a.donatedOn))[0];
        return {
            lifetime,
            thisFy,
            count: donations.length,
            average: donations.length ? Math.round(lifetime / donations.length) : 0,
            last,
        };
    }, [donations]);

    const toggleAnonymous = (donation: MyDonation, anonymous: boolean) => {
        setDonations((prev) => prev.map((d) => (d.donationId === donation.donationId ? { ...d, anonymous } : d)));
        toast.success(anonymous ? "Your name is now hidden" : "Your name is now visible", {
            description: `On ${donation.causeId} · ${donation.causeTitle}`,
        });
    };

    const ROW_ACTIONS: DataRowAction<MyDonation>[] = [
        {
            id: "anonymous",
            header: "Anonymous",
            render: (r) => (
                <div className="flex justify-center">
                    <Checkbox
                        checked={r.anonymous}
                        onCheckedChange={(checked) => toggleAnonymous(r, checked === true)}
                        aria-label={`Donate anonymously on ${r.causeId}`}
                        className="data-[state=checked]:border-success data-[state=checked]:bg-success data-[state=checked]:text-success-foreground"
                    />
                </div>
            ),
        },
        {
            id: "donateAgain",
            header: "Donate Again",
            render: (r) => (
                <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="h-8 rounded-lg border-foreground/20 px-2.5 text-xs text-foreground hover:border-foreground hover:bg-foreground hover:text-background"
                >
                    <a href={`${ROUTES.website}/cause/${r.causeId}`} target="_blank" rel="noopener noreferrer">
                        <HeartHandshake className="size-3.5" /> Donate
                    </a>
                </Button>
            ),
        },
        {
            id: "receipt",
            header: "Receipt",
            render: (r) => (
                <div className="flex items-center justify-center gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        className={ICON_BTN}
                        title={`Download receipt ${r.receiptNo}`}
                        aria-label={`Download receipt ${r.receiptNo}`}
                        onClick={() => toast.success(`Receipt ${r.receiptNo}`, { description: "Download will be available once the API is connected." })}
                    >
                        <Download className="size-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className={ICON_BTN}
                        title="Resend receipt by email"
                        aria-label={`Resend receipt ${r.receiptNo} by email`}
                        onClick={() => toast.success("Receipt sent", { description: `${r.receiptNo} has been emailed to you.` })}
                    >
                        <Mail className="size-4" />
                    </Button>
                </div>
            ),
        },
    ];

    const set = <K extends keyof Filters>(key: K, value: Filters[K]) => setDraft((d) => ({ ...d, [key]: value }));

    return (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Lifetime Giving" value={formatINR(stats.lifetime)} icon={HandHeart} tone="success" />
                <StatCard label="This Financial Year" value={formatINR(stats.thisFy)} icon={CalendarDays} tone="gold" hint={financialYearLabel()} />
                <StatCard label="Number of Donations" value={String(stats.count)} icon={Receipt} hint={`Average ${formatINR(stats.average)}`} />
                <StatCard
                    label="Last Donation"
                    value={stats.last ? formatDate(stats.last.donatedOn) : "–"}
                    icon={CalendarCheck}
                    hint={stats.last ? formatINR(stats.last.amount) : undefined}
                />
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
                <div className="xl:col-span-2">
                    <FilterCard
                        onSubmit={() => setFilters(draft)}
                        onReset={() => {
                            setDraft(EMPTY);
                            setFilters(EMPTY);
                        }}
                        className="xl:grid-cols-2"
                    >
                        <FormField id="dCause" label="Cause">
                            <Input
                                id="dCause"
                                value={draft.cause}
                                onChange={(e) => set("cause", e.target.value)}
                                placeholder="Cause ID or title"
                                className={INPUT_CLASS}
                            />
                        </FormField>
                        <FormField id="dType" label="Donation Type">
                            <SelectInput id="dType" value={draft.type} onChange={(v) => set("type", v)} options={TYPE_OPTIONS} />
                        </FormField>
                        <FormField id="dFrom" label="From Date">
                            <Input
                                id="dFrom"
                                type="date"
                                value={draft.from}
                                max={draft.to || undefined}
                                onChange={(e) => set("from", e.target.value)}
                                className={INPUT_CLASS}
                            />
                        </FormField>
                        <FormField id="dTo" label="To Date">
                            <Input
                                id="dTo"
                                type="date"
                                value={draft.to}
                                min={draft.from || undefined}
                                onChange={(e) => set("to", e.target.value)}
                                className={INPUT_CLASS}
                            />
                        </FormField>
                    </FilterCard>
                </div>
                <GivingSummaryCard donations={donations} />
            </div>

            <DataTable
                rows={filtered}
                columns={COLUMNS}
                rowActions={ROW_ACTIONS}
                getRowId={(r) => r.donationId}
                defaultSort={{ id: "donatedOn", dir: "desc" }}
                exportFileName="my-donations"
                itemLabel="donations"
                emptyTitle="No donations found"
            />
        </div>
    );
}