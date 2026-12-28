// portal/src/components/shared/DataTable.tsx
"use client";

import { useMemo, useState } from "react";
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
    Printer,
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

export type DataColumn<T> = {
    id: string;
    label: string;
    align?: "right" | "center";
    sortValue?: (row: T) => string | number;
    exportValue: (row: T) => string;
    render: (row: T) => React.ReactNode;
    cellClassName?: string;
};

export type DataRowAction<T> = {
    id: string;
    header: string;
    render: (row: T) => React.ReactNode;
};

type DataTableProps<T> = {
    rows: T[];
    columns: DataColumn<T>[];
    getRowId: (row: T) => string;
    rowActions?: DataRowAction<T>[];
    defaultSort?: { id: string; dir: "asc" | "desc" };
    pageSize?: number;
    exportFileName: string;
    itemLabel?: string;
    emptyTitle?: string;
    emptyHint?: string;
};

const OUTLINE_BTN =
    "border-foreground/20 text-foreground hover:border-foreground hover:bg-foreground hover:text-background";

const csvCell = (v: string) => `"${v.replace(/"/g, '""')}"`;

export function DataTable<T>({
    rows,
    columns,
    getRowId,
    rowActions = [],
    defaultSort,
    pageSize = 10,
    exportFileName,
    itemLabel = "records",
    emptyTitle = "No records found",
    emptyHint = "Try different filters or reset them.",
}: DataTableProps<T>) {
    const [quickSearch, setQuickSearch] = useState("");
    const [sort, setSort] = useState(defaultSort);
    const [hidden, setHidden] = useState<Set<string>>(new Set());
    const [page, setPage] = useState(1);

    const visibleColumns = columns.filter((c) => !hidden.has(c.id));

    const processed = useMemo(() => {
        const q = quickSearch.trim().toLowerCase();
        const filtered = q
            ? rows.filter((r) => columns.some((c) => c.exportValue(r).toLowerCase().includes(q)))
            : rows;

        const column = sort ? columns.find((c) => c.id === sort.id) : undefined;
        if (!sort || !column?.sortValue) return filtered;

        const getValue = column.sortValue;
        return [...filtered].sort((a, b) => {
            const av = getValue(a);
            const bv = getValue(b);
            const result = av < bv ? -1 : av > bv ? 1 : 0;
            return sort.dir === "asc" ? result : -result;
        });
    }, [rows, columns, quickSearch, sort]);

    const pageCount = Math.max(1, Math.ceil(processed.length / pageSize));
    const currentPage = Math.min(page, pageCount);
    const pageRows = processed.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const toggleSort = (id: string) =>
        setSort((prev) => (prev?.id === id ? { id, dir: prev.dir === "asc" ? "desc" : "asc" } : { id, dir: "asc" }));

    const toggleColumn = (id: string) =>
        setHidden((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });

    const tableData = () => [
        visibleColumns.map((c) => c.label),
        ...processed.map((r) => visibleColumns.map((c) => c.exportValue(r))),
    ];

    const copyRows = async () => {
        try {
            await navigator.clipboard.writeText(tableData().map((l) => l.join("\t")).join("\n"));
            toast.success(`Copied ${processed.length} rows`, { description: "Paste into Excel or Google Sheets" });
        } catch {
            toast.error("Could not copy to clipboard");
        }
    };

    const downloadCsv = () => {
        const csv = tableData().map((l) => l.map(csvCell).join(",")).join("\r\n");
        const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = `${exportFileName}-${new Date().toISOString().split("T")[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const alignClass = (align?: "right" | "center") =>
        align === "right" ? "text-right" : align === "center" ? "text-center" : undefined;

    return (
        <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            {/* Toolbar */}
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
                            {columns.map((c) => (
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

            {/* Table */}
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-muted/60 hover:bg-muted/60">
                            {visibleColumns.map((c, i) => {
                                const active = sort?.id === c.id;
                                const SortIcon = !active ? ArrowUpDown : sort?.dir === "asc" ? ArrowUp : ArrowDown;
                                return (
                                    <TableHead key={c.id} className={cn(alignClass(c.align), i === 0 && "pl-5")}>
                                        {c.sortValue ? (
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
                                        ) : (
                                            <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                                {c.label}
                                            </span>
                                        )}
                                    </TableHead>
                                );
                            })}
                            {rowActions.map((a, i) => (
                                <TableHead
                                    key={a.id}
                                    className={cn(
                                        "text-center text-xs font-semibold uppercase tracking-wide print:hidden",
                                        i === rowActions.length - 1 && "pr-5"
                                    )}
                                >
                                    {a.header}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {pageRows.length === 0 ? (
                            <TableRow className="hover:bg-transparent">
                                <TableCell colSpan={visibleColumns.length + rowActions.length} className="py-16 text-center">
                                    <SearchX className="mx-auto size-10 text-muted-foreground" />
                                    <p className="mt-3 font-semibold text-foreground">{emptyTitle}</p>
                                    <p className="text-sm text-muted-foreground">{emptyHint}</p>
                                </TableCell>
                            </TableRow>
                        ) : (
                            pageRows.map((row) => (
                                <TableRow key={getRowId(row)}>
                                    {visibleColumns.map((c, i) => (
                                        <TableCell key={c.id} className={cn(alignClass(c.align), i === 0 && "pl-5", c.cellClassName)}>
                                            {c.render(row)}
                                        </TableCell>
                                    ))}
                                    {rowActions.map((a, i) => (
                                        <TableCell key={a.id} className={cn("text-center print:hidden", i === rowActions.length - 1 && "pr-5")}>
                                            {a.render(row)}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col items-center justify-between gap-3 border-t p-4 text-sm sm:flex-row lg:px-5 print:hidden">
                <p className="text-muted-foreground">
                    Showing{" "}
                    <span className="font-semibold text-foreground">
                        {processed.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, processed.length)}
                    </span>{" "}
                    of <span className="font-semibold text-foreground">{processed.length}</span> {itemLabel}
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
    );
}