// portal/src/components/withdrawals/MyWithdrawalsView.tsx
"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Hourglass, Receipt, Wallet } from "lucide-react";
import { FormField } from "@/components/shared/FormField";
import { SelectInput } from "@/components/shared/SelectInput";
import { FilterCard } from "@/components/shared/FilterCard";
import { StatCard } from "@/components/shared/StatCard";
import { DataTable, type DataColumn } from "@/components/shared/DataTable";
import { CauseRequestDialog, type ActiveRequest } from "@/components/causes/CauseRequestDialog";
import { AvailableForWithdrawal } from "./AvailableForWithdrawal";
import { WithdrawalStatusBadge } from "./WithdrawalStatusBadge";
import { formatDate, formatINR } from "@/lib/format";
import { getCauseFinancials } from "@/lib/cause-calculations";
import type { MyCause } from "@/types/cause";
import type { Withdrawal, WithdrawalStatus } from "@/lib/mock/withdrawals";

const STATUSES: WithdrawalStatus[] = ["Bank Not Verified", "Pending To Pay", "Paid", "Rejected"];
const STATUS_OPTIONS = [{ value: "all", label: "- All Statuses -" }, ...STATUSES.map((s) => ({ value: s, label: s }))];

const COLUMNS: DataColumn<Withdrawal>[] = [
    {
        id: "requestId",
        label: "Request ID",
        sortValue: (r) => r.requestId,
        exportValue: (r) => r.requestId,
        render: (r) => <span className="font-mono text-xs font-semibold text-foreground">{r.requestId}</span>,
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
        label: "Cause",
        sortValue: (r) => r.causeTitle.toLowerCase(),
        exportValue: (r) => r.causeTitle,
        render: (r) => (
            <span className="block max-w-60 truncate font-medium text-foreground" title={r.causeTitle}>
                {r.causeTitle}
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
    {
        id: "requestedOn",
        label: "Requested On",
        sortValue: (r) => r.requestedOn,
        exportValue: (r) => formatDate(r.requestedOn),
        render: (r) => <span className="text-muted-foreground">{formatDate(r.requestedOn)}</span>,
        cellClassName: "whitespace-nowrap",
    },
    {
        id: "paidTo",
        label: "Paid To",
        sortValue: (r) => r.paidTo.toLowerCase(),
        exportValue: (r) => r.paidTo,
        render: (r) => (
            <span className="block max-w-56 truncate text-muted-foreground" title={r.paidTo}>
                {r.paidTo}
            </span>
        ),
    },
    {
        id: "status",
        label: "Status",
        sortValue: (r) => r.status,
        exportValue: (r) => r.status,
        render: (r) => (
            <div className="max-w-56">
                <WithdrawalStatusBadge status={r.status} />
                {r.remarks && (
                    <p className="mt-1 truncate text-xs text-muted-foreground" title={r.remarks}>
                        {r.remarks}
                    </p>
                )}
            </div>
        ),
    },
    {
        id: "paidOn",
        label: "Paid On",
        sortValue: (r) => r.paidOn ?? "",
        exportValue: (r) => (r.paidOn ? formatDate(r.paidOn) : ""),
        render: (r) => <span className="text-muted-foreground">{r.paidOn ? formatDate(r.paidOn) : "–"}</span>,
        cellClassName: "whitespace-nowrap",
    },
    {
        id: "utr",
        label: "UTR / Reference",
        sortValue: (r) => r.utr ?? "",
        exportValue: (r) => r.utr ?? "",
        render: (r) => <span className="font-mono text-xs text-foreground">{r.utr ?? "–"}</span>,
    },
];

type Filters = { causeId: string; status: string };
const EMPTY: Filters = { causeId: "all", status: "all" };

type MyWithdrawalsViewProps = {
    initialCauses: MyCause[];
    initialWithdrawals: Withdrawal[];
};

export function MyWithdrawalsView({ initialCauses, initialWithdrawals }: MyWithdrawalsViewProps) {
    const [causes, setCauses] = useState(initialCauses);
    const [withdrawals, setWithdrawals] = useState(initialWithdrawals);
    const [draft, setDraft] = useState<Filters>(EMPTY);
    const [filters, setFilters] = useState<Filters>(EMPTY);
    const [request, setRequest] = useState<ActiveRequest | null>(null);

    const causeOptions = useMemo(() => {
        const unique = new Map(withdrawals.map((w) => [w.causeId, w.causeTitle]));
        return [
            { value: "all", label: "- All Causes -" },
            ...[...unique].map(([id, title]) => ({ value: id, label: `${id} – ${title}` })),
        ];
    }, [withdrawals]);

    const filtered = useMemo(
        () =>
            withdrawals.filter(
                (w) =>
                    (filters.causeId === "all" || w.causeId === filters.causeId) &&
                    (filters.status === "all" || w.status === filters.status)
            ),
        [withdrawals, filters]
    );

    const stats = useMemo(() => {
        const available = causes
            .filter((c) => (c.status === "Live" || c.status === "Ended") && !c.hasPendingWithdrawal)
            .reduce((sum, c) => sum + getCauseFinancials(c).currentPayout, 0);
        const inProcess = withdrawals
            .filter((w) => w.status === "Pending To Pay" || w.status === "Bank Not Verified")
            .reduce((sum, w) => sum + w.amount, 0);
        const paid = withdrawals.filter((w) => w.status === "Paid").reduce((sum, w) => sum + w.amount, 0);
        return { available, inProcess, paid, count: withdrawals.length };
    }, [causes, withdrawals]);

    const handleSubmitted = ({ cause }: ActiveRequest) => {
        const amount = getCauseFinancials(cause).currentPayout;
        const nextId = `WD-${Math.max(...withdrawals.map((w) => Number(w.requestId.split("-")[1])), 3000) + 1}`;

        setWithdrawals((prev) => [
            {
                requestId: nextId,
                causeId: cause.causeId,
                causeTitle: cause.title,
                amount,
                requestedOn: new Date().toISOString(),
                paidTo: "As per cause bank details",
                status: "Pending To Pay",
                remarks: "Waiting for bank account check by the team.",
            },
            ...prev,
        ]);
        setCauses((prev) =>
            prev.map((c) =>
                c.causeId === cause.causeId ? { ...c, hasPendingWithdrawal: true, statusReason: "Withdrawal requested" } : c
            )
        );
    };

    return (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Available to Withdraw" value={formatINR(stats.available)} icon={Wallet} tone="success" />
                <StatCard label="In Process" value={formatINR(stats.inProcess)} icon={Hourglass} tone="gold" />
                <StatCard label="Total Paid Out" value={formatINR(stats.paid)} icon={CheckCircle2} />
                <StatCard label="Withdrawal Requests" value={String(stats.count)} icon={Receipt} />
            </div>

            <AvailableForWithdrawal causes={causes} onRequest={(cause) => setRequest({ type: "withdrawal", cause })} />

            <div className="space-y-4">
                <h2 className="text-section text-foreground">Withdrawal history</h2>

                <FilterCard
                    onSubmit={() => setFilters(draft)}
                    onReset={() => {
                        setDraft(EMPTY);
                        setFilters(EMPTY);
                    }}
                    className="xl:grid-cols-3"
                >
                    <FormField id="wCause" label="Cause">
                        <SelectInput
                            id="wCause"
                            value={draft.causeId}
                            onChange={(v) => setDraft((d) => ({ ...d, causeId: v }))}
                            options={causeOptions}
                        />
                    </FormField>
                    <FormField id="wStatus" label="Status">
                        <SelectInput
                            id="wStatus"
                            value={draft.status}
                            onChange={(v) => setDraft((d) => ({ ...d, status: v }))}
                            options={STATUS_OPTIONS}
                        />
                    </FormField>
                </FilterCard>

                <DataTable
                    rows={filtered}
                    columns={COLUMNS}
                    getRowId={(r) => r.requestId}
                    defaultSort={{ id: "requestedOn", dir: "desc" }}
                    exportFileName="my-withdrawals"
                    itemLabel="withdrawals"
                    emptyTitle="No withdrawals found"
                />
            </div>

            <CauseRequestDialog request={request} onClose={() => setRequest(null)} onSubmitted={handleSubmitted} />
        </div>
    );
}