// portal/src/components/causes/MyCausesView.tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
    ChevronLeft,
    ChevronRight,
    Columns3,
    Copy,
    Download,
    Filter,
    History,
    Pencil,
    Printer,
    RotateCcw,
    Search,
    SearchX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { FormField } from "@/components/shared/FormField";
import { SelectInput } from "@/components/shared/SelectInput";
import { CauseStatsCards } from "./CauseStatsCards";
import { CauseStatusBadge } from "./CauseStatusBadge";
import { CauseActionsMenu } from "./CauseActionsMenu";
import { CauseHistoryDialog } from "./CauseHistoryDialog";
import { CauseRequestDialog, type ActiveRequest } from "./CauseRequestDialog";
import { formatDate, formatINR } from "@/lib/format";
import { getAllowedActions, getCauseFinancials, type CauseFinancials } from "@/lib/cause-calculations";
import { CATEGORIES } from "@/lib/mock/masters";
import { MOCK_USER } from "@/lib/mock/user";
import { ROUTES } from "@/constants/routes";
import { INPUT_CLASS } from "@/constants/form-styles";
import { CAUSE_STATUSES, type CauseRequestPayload, type CauseRequestType, type MyCause } from "@/types/cause";

/* ---------------- config ---------------- */

const PAGE_SIZE = 10;
const STATUS_OPTIONS = [{ value: "all", label: "- Select Status (All) -" }, ...CAUSE_STATUSES.map((s) => ({ value: s, label: s }))];
const categoryLabel = (id: string) => CATEGORIES.find((c) => c.value === id)?.label ?? "";

type Row = MyCause & { f: CauseFinancials };

type ColumnId =
    | "causeId"
    | "title"
    | "goalAmount"
    | "totalRaised"
    | "commission"
    | "disbursement"
    | "payoutDone"
    | "currentPayout"
    | "status"
    | "statusReason"
    | "createdOn"
    | "endDate";

type Column = {
    id: ColumnId;
    label: string;
    align?: "right";
    sortValue: (r: Row) => string | number;
    exportValue: (r: Row) => string;
    render: (r: Row) => React.ReactNode;
    cellClassName?: string;
};

const money = (n: number) => <span className="tabular-nums">{formatINR(n)}</span>;

const COLUMNS: Column[] = [
    {
        id: "causeId",
        label: "Cause ID",
        sortValue: (r) => r.causeId,
        exportValue: (r) => r.causeId,
        render: (r) => <span className="font-mono text-xs font-semibold text-success">{r.causeId}</span>,
        cellClassName: "whitespace-nowrap",
    },
    {
        id: "title",
        label: "Title",
        sortValue: (r) => r.title.toLowerCase(),
        exportValue: (r) => r.title,
        render: (r) => (
            <div className="max-w-64">
                <p className="truncate font-medium text-foreground" title={r.title}>
                    {r.title}
                </p>
                <p className="text-xs text-muted-foreground">{categoryLabel(r.categoryId)}</p>
            </div>
        ),
    },
    {
        id: "goalAmount",
        label: "Goal Amount",
        align: "right",
        sortValue: (r) => r.goalAmount,
        exportValue: (r) => String(r.goalAmount),
        render: (r) => money(r.goalAmount),
    },
    {
        id: "totalRaised",
        label: "Total Raised",
        align: "right",
        sortValue: (r) => r.f.totalCollection,
        exportValue: (r) => String(r.f.totalCollection),
        render: (r) => <span className="font-medium text-success">{money(r.f.totalCollection)}</span>,
    },
    {
        id: "commission",
        label: "Commission",
        align: "right",
        sortValue: (r) => r.f.commission,
        exportValue: (r) => String(r.f.commission),
        render: (r) => <span className="text-muted-foreground">{money(r.f.commission)}</span>,
    },
    {
        id: "disbursement",
        label: "Disbursement",
        align: "right",
        sortValue: (r) => r.f.disbursement,
        exportValue: (r) => String(r.f.disbursement),
        render: (r) => money(r.f.disbursement),
    },
    {
        id: "payoutDone",
        label: "Payout Done",
        align: "right",
        sortValue: (r) => r.payoutDone,
        exportValue: (r) => String(r.payoutDone),
        render: (r) => money(r.payoutDone),
    },
    {
        id: "currentPayout",
        label: "Current Payout",
        align: "right",
        sortValue: (r) => r.f.currentPayout,
        exportValue: (r) => String(r.f.currentPayout),
        render: (r) => <span className="font-semibold text-success">{money(r.f.currentPayout)}</span>,
    },
    {
        id: "status",
        label: "Status",
        sortValue: (r) => r.status,
        exportValue: (r) => r.status,
        render: (r) => <CauseStatusBadge status={r.status} />,
        cellClassName: "whitespace-nowrap",
    },
    {
        id: "statusReason",
        label: "Status Reason",
        sortValue: (r) => r.statusReason.toLowerCase(),
        exportValue: (r) => r.statusReason,
        render: (r) => (
            <span className="block max-w-56 truncate text-muted-foreground" title={r.statusReason}>
                {r.statusReason}
            </span>
        ),
    },
    {
        id: "createdOn",
        label: "Created On",
        sortValue: (r) => r.createdOn,
        exportValue: (r) => formatDate(r.createdOn),
        render: (r) => <span className="text-muted-foreground">{formatDate(r.createdOn)}</span>,
        cellClassName: "whitespace-nowrap",
    },
    {
        id: "endDate",
        label: "Deadline",
        sortValue: (r) => r.endDate,
        exportValue: (r) => formatDate(r.endDate),
        render: (r) => <span className="text-muted-foreground">{formatDate(r.endDate)}</span>,
        cellClassName: "whitespace-nowrap",
    },
];

/* ---------------- request handling (mock) ---------------- */

const REQUEST_HISTORY_REASON: Record<CauseRequestType, string> = {
    changeGoal: "Change goal requested",
    extendDate: "Date extension requested",
    withdrawal: "Withdrawal requested",
    endCause: "Ended by raiser",
    postUpdate: "Update posted (pending approval)",
};

function applyRequest(cause: MyCause, type: CauseRequestType, payload: CauseRequestPayload): MyCause {
    const reason = REQUEST_HISTORY_REASON[type];
    const comments =
        type === "changeGoal"
            ? `New goal ${formatINR(payload.newGoal ?? 0)}. ${payload.reason ?? ""}`
            : type === "extendDate"
                ? `New end date ${payload.newEndDate}. ${payload.reason ?? ""}`
                : (payload.reason ?? payload.updateText);

    const status = type === "endCause" ? "Ended" : cause.status;
    return {
        ...cause,
        status,
        statusReason: reason,
        hasPendingWithdrawal: type === "withdrawal" ? true : cause.hasPendingWithdrawal,
        history: [
            ...cause.history,
            { status, reason, changedBy: MOCK_USER.name, changedOn: new Date().toISOString(), comments: comments?.trim() },
        ],
    };
}

/* ---------------- helpers ---------------- */

const csvCell = (v: string) => `"${v.replace(/"/g, '""')}"`;

type Filters = { causeId: string; title: string; status: string };
const EMPTY_FILTERS: Filters = { causeId: "", title: "", status: "all" };

const OUTLINE_BTN =
    "border-foreground/20 text-foreground hover:border-foreground hover:bg-foreground hover:text-background";

/* ---------------- component ---------------- */

export function MyCausesView({ initialCauses }: { initialCauses: MyCause[] }) {
    const [causes, setCauses] = useState(initialCauses);
    const [draft, setDraft] = useState<Filters>(EMPTY_FILTERS);
    const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
    const [quickSearch, setQuickSearch] = useState("");
    const [sort, setSort] = useState<{ id: ColumnId; dir: "asc" | "desc" }>({ id: "createdOn", dir: "desc" });
    const [hidden, setHidden] = useState<Set<ColumnId>>(new Set());
    const [page, setPage] = useState(1);
    const [historyCause, setHistoryCause] = useState<MyCause | null>(null);
    const [request, setRequest] = useState<ActiveRequest | null>(null);

    const visibleColumns = COLUMNS.filter((c) => !hidden.has(c.id));

    const rows = useMemo<Row[]>(() => {
        const idQ = filters.causeId.trim().toLowerCase();
        const titleQ = filters.title.trim().toLowerCase();
        const quickQ = quickSearch.trim().toLowerCase();
        const column = COLUMNS.find((c) => c.id === sort.id)!;

        return causes
            .map((c) => ({ ...c, f: getCauseFinancials(c) }))
            .filter(
                (r) =>
                    (!idQ || r.causeId.toLowerCase().includes(idQ)) &&
                    (!titleQ || r.title.toLowerCase().includes(titleQ)) &&
                    (filters.status === "all" || r.status === filters.status) &&
                    (!quickQ || COLUMNS.some((col) => col.exportValue(r).toLowerCase().includes(quickQ)))
            )
            .sort((a, b) => {
                const av = column.sortValue(a);
                const bv = column.sortValue(b);
                const result = av < bv ? -1 : av > bv ? 1 : 0;
                return sort.dir === "asc" ? result : -result;
            });
    }, [causes, filters, quickSearch, sort]);

    const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
    const currentPage = Math.min(page, pageCount);
    const pageRows = rows.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    /* actions */
    const applyFilters = (e?: React.FormEvent) => {
        e?.preventDefault();
        setFilters(draft);
        setPage(1);
    };

    const resetFilters = () => {
        setDraft(EMPTY_FILTERS);
        setFilters(EMPTY_FILTERS);
        setQuickSearch("");
        setPage(1);
    };

    const toggleSort = (id: ColumnId) =>
        setSort((prev) => (prev.id === id ? { id, dir: prev.dir === "asc" ? "desc" : "asc" } : { id, dir: "asc" }));

    const toggleColumn = (id: ColumnId) =>
        setHidden((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

    const tableData = () => [
        visibleColumns.map((c) => c.label),
        ...rows.map((r) => visibleColumns.map((c) => c.exportValue(r))),
    ];

    const copyRows = async () => {
        const text = tableData()
            .map((line) => line.join("\t"))
            .join("\n");
        try {
            await navigator.clipboard.writeText(text);
            toast.success(`Copied ${rows.length} rows`, { description: "Paste into Excel or Google Sheets" });
        } catch {
            toast.error("Could not copy to clipboard");
        }
    };

    const downloadCsv = () => {
        const csv = tableData()
            .map((line) => line.map(csvCell).join(","))
            .join("\r\n");
        const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `my-causes-${new Date().toISOString().split("T")[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleSubmitted = ({ type, cause }: ActiveRequest, payload: CauseRequestPayload) => {
        setCauses((prev) => prev.map((c) => (c.causeId === cause.causeId ? applyRequest(c, type, payload) : c)));
    };

    return (
        <div className="space-y-6">
            <CauseStatsCards causes={causes} />

            {/* Filter & Search */}
            <form onSubmit={applyFilters} className="rounded-2xl border bg-card shadow-sm print:hidden">
                <div className="flex items-center justify-between border-b px-5 py-4">
                    <h2 className="flex items-center gap-2 text-subheading text-foreground">
                        <Filter className="size-4 text-primary" /> Filter &amp; Search
                    </h2>
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <RotateCcw className="size-3.5" /> Reset
                    </button>
                </div>
                <div className="grid items-end gap-4 p-5 md:grid-cols-2 xl:grid-cols-4">
                    <FormField id="filterCauseId" label="Cause ID">
                        <Input
                            id="filterCauseId"
                            value={draft.causeId}
                            onChange={(e) => setDraft((d) => ({ ...d, causeId: e.target.value }))}
                            placeholder="e.g. IZ-2026-00412"
                            className={INPUT_CLASS}
                        />
                    </FormField>
                    <FormField id="filterTitle" label="Title Keywords">
                        <Input
                            id="filterTitle"
                            value={draft.title}
                            onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                            placeholder="Search title..."
                            className={INPUT_CLASS}
                        />
                    </FormField>
                    <FormField id="filterStatus" label="Status Filter">
                        <SelectInput
                            id="filterStatus"
                            value={draft.status}
                            onChange={(v) => setDraft((d) => ({ ...d, status: v }))}
                            options={STATUS_OPTIONS}
                        />
                    </FormField>
                    <Button type="submit" className="h-12 rounded-xl text-body font-semibold shadow-brand">
                        <Search className="size-4" /> Search
                    </Button>
                </div>
            </form>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between lg:px-5 print:hidden">
                    <div className="flex items-center gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm" className={cn("h-9 rounded-lg", OUTLINE_BTN)}>
                                    <Columns3 className="size-4" /> Show/Hide Columns
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-56">
                                <DropdownMenuLabel className="text-xs text-muted-foreground">Visible columns</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {COLUMNS.map((c) => (
                                    <DropdownMenuCheckboxItem
                                        key={c.id}
                                        checked={!hidden.has(c.id)}
                                        onCheckedChange={() => toggleColumn(c.id)}
                                        onSelect={(e) => e.preventDefault()}
                                    >
                                        {c.label}
                                    </DropdownMenuCheckboxItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <div className="flex overflow-hidden rounded-lg border border-foreground/20">
                            {[
                                { label: "Copy", icon: Copy, onClick: copyRows },
                                { label: "Download CSV", icon: Download, onClick: downloadCsv },
                                { label: "Print", icon: Printer, onClick: () => window.print() },
                            ].map(({ label, icon: Icon, onClick }, i) => (
                                <button
                                    key={label}
                                    type="button"
                                    title={label}
                                    aria-label={label}
                                    onClick={onClick}
                                    className={cn(
                                        "flex size-9 items-center justify-center text-foreground transition-colors hover:bg-foreground hover:text-background",
                                        i > 0 && "border-l border-foreground/20"
                                    )}
                                >
                                    <Icon className="size-4" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="relative w-full sm:w-64">
                        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={quickSearch}
                            onChange={(e) => {
                                setQuickSearch(e.target.value);
                                setPage(1);
                            }}
                            placeholder="Search table..."
                            className="h-9 rounded-lg pl-9 text-sm"
                            aria-label="Search table"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/60 hover:bg-muted/60">
                                {visibleColumns.map((c, i) => {
                                    const active = sort.id === c.id;
                                    const SortIcon = !active ? ArrowUpDown : sort.dir === "asc" ? ArrowUp : ArrowDown;
                                    return (
                                        <TableHead key={c.id} className={cn(c.align === "right" && "text-right", i === 0 && "pl-5")}>
                                            <button
                                                type="button"
                                                onClick={() => toggleSort(c.id)}
                                                className={cn(
                                                    "inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold uppercase tracking-wide transition-colors hover:text-foreground",
                                                    active ? "text-foreground" : "text-muted-foreground",
                                                    c.align === "right" && "flex-row-reverse"
                                                )}
                                            >
                                                {c.label}
                                                <SortIcon className={cn("size-3.5", active ? "text-primary" : "opacity-50")} />
                                            </button>
                                        </TableHead>
                                    );
                                })}
                                <TableHead className="text-center text-xs font-semibold uppercase tracking-wide print:hidden">Action</TableHead>
                                <TableHead className="pr-5 text-center text-xs font-semibold uppercase tracking-wide print:hidden">
                                    History
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {pageRows.length === 0 ? (
                                <TableRow className="hover:bg-transparent">
                                    <TableCell colSpan={visibleColumns.length + 2} className="py-16 text-center">
                                        <SearchX className="mx-auto size-10 text-muted-foreground" />
                                        <p className="mt-3 font-semibold text-foreground">No causes found</p>
                                        <p className="text-sm text-muted-foreground">Try different filters or reset them.</p>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                pageRows.map((row) => {
                                    const canEdit = getAllowedActions(row, row.f).edit;
                                    return (
                                        <TableRow key={row.causeId}>
                                            {visibleColumns.map((c, i) => (
                                                <TableCell
                                                    key={c.id}
                                                    className={cn(c.align === "right" && "text-right", i === 0 && "pl-5", c.cellClassName)}
                                                >
                                                    {c.render(row)}
                                                </TableCell>
                                            ))}

                                            <TableCell className="print:hidden">
                                                <div className="flex items-center justify-center gap-1.5">
                                                    {canEdit ? (
                                                        <Button asChild size="sm" variant="outline" className={cn("h-8 rounded-lg px-2.5 text-xs", OUTLINE_BTN)}>
                                                            <Link href={`${ROUTES.raiseCause}/${row.causeId}`}>
                                                                <Pencil className="size-3.5" /> Edit
                                                            </Link>
                                                        </Button>
                                                    ) : (
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            disabled
                                                            title="Only Draft or Returned causes can be edited"
                                                            className="h-8 rounded-lg px-2.5 text-xs"
                                                        >
                                                            <Pencil className="size-3.5" /> Edit
                                                        </Button>
                                                    )}
                                                    <CauseActionsMenu cause={row} onRequest={(type) => setRequest({ type, cause: row })} />
                                                </div>
                                            </TableCell>

                                            <TableCell className="pr-5 text-center print:hidden">
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => setHistoryCause(row)}
                                                    className="h-8 rounded-lg px-2.5 text-xs text-foreground hover:bg-primary/15"
                                                >
                                                    <History className="size-3.5" /> History
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            )}
                        </TableBody>
                    </Table>
                </div>

                <div className="flex flex-col items-center justify-between gap-3 border-t p-4 text-sm sm:flex-row lg:px-5 print:hidden">
                    <p className="text-muted-foreground">
                        Showing{" "}
                        <span className="font-semibold text-foreground">
                            {rows.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, rows.length)}
                        </span>{" "}
                        of <span className="font-semibold text-foreground">{rows.length}</span> causes
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            disabled={currentPage === 1}
                            onClick={() => setPage(currentPage - 1)}
                            aria-label="Previous page"
                            className="rounded-lg"
                        >
                            <ChevronLeft className="size-4" />
                        </Button>
                        <span className="min-w-20 text-center text-muted-foreground">
                            Page {currentPage} of {pageCount}
                        </span>
                        <Button
                            variant="outline"
                            size="icon"
                            disabled={currentPage === pageCount}
                            onClick={() => setPage(currentPage + 1)}
                            aria-label="Next page"
                            className="rounded-lg"
                        >
                            <ChevronRight className="size-4" />
                        </Button>
                    </div>
                </div>
            </div>

            <CauseHistoryDialog cause={historyCause} onClose={() => setHistoryCause(null)} />
            <CauseRequestDialog request={request} onClose={() => setRequest(null)} onSubmitted={handleSubmitted} />
        </div>
    );
}