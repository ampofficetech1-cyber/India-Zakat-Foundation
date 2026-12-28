// portal/src/components/blogs/MyBlogsView.tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { CalendarClock, ExternalLink, Eye, FileText, Pencil, Send, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { FormField } from "@/components/shared/FormField";
import { SelectInput } from "@/components/shared/SelectInput";
import { FilterCard } from "@/components/shared/FilterCard";
import { StatCard } from "@/components/shared/StatCard";
import { DataTable, type DataColumn, type DataRowAction } from "@/components/shared/DataTable";
import { BlogStatusBadge } from "./BlogStatusBadge";
import { formatDate, formatDateTime } from "@/lib/format";
import { BLOG_CATEGORIES, blogCategoryLabel } from "@/lib/mock/blogs";
import { ROUTES } from "@/constants/routes";
import { INPUT_CLASS } from "@/constants/form-styles";
import { BLOG_STATUSES, type Blog } from "@/types/blog";

const STATUS_OPTIONS = [{ value: "all", label: "- All Statuses -" }, ...BLOG_STATUSES.map((s) => ({ value: s, label: s }))];
const CATEGORY_OPTIONS = [{ value: "all", label: "- All Categories -" }, ...BLOG_CATEGORIES];

const canDelete = (b: Blog) => b.status !== "Published";

const OUTLINE =
    "h-8 rounded-lg border-foreground/20 px-2.5 text-xs text-foreground hover:border-foreground hover:bg-foreground hover:text-background";

const COLUMNS: DataColumn<Blog>[] = [
    {
        id: "title",
        label: "Title",
        sortValue: (r) => r.title.toLowerCase(),
        exportValue: (r) => r.title,
        render: (r) => (
            <div className="max-w-96">
                <p className="truncate font-semibold text-foreground" title={r.title}>
                    {r.title}
                </p>
                <p className="truncate text-xs text-muted-foreground" title={r.excerpt}>
                    {r.excerpt}
                </p>
            </div>
        ),
    },
    {
        id: "category",
        label: "Category",
        sortValue: (r) => blogCategoryLabel(r.categoryId),
        exportValue: (r) => blogCategoryLabel(r.categoryId),
        render: (r) => <span className="whitespace-nowrap text-muted-foreground">{blogCategoryLabel(r.categoryId)}</span>,
    },
    {
        id: "status",
        label: "Status",
        sortValue: (r) => r.status,
        exportValue: (r) => r.status,
        render: (r) => <BlogStatusBadge status={r.status} />,
    },
    {
        id: "views",
        label: "Views",
        align: "right",
        sortValue: (r) => r.views,
        exportValue: (r) => String(r.views),
        render: (r) => <span className="tabular-nums text-foreground">{r.views.toLocaleString("en-IN")}</span>,
    },
    {
        id: "publishOn",
        label: "Publish Date",
        sortValue: (r) => r.publishOn ?? "",
        exportValue: (r) => (r.publishOn ? formatDateTime(r.publishOn) : ""),
        render: (r) => <span className="text-muted-foreground">{r.publishOn ? formatDateTime(r.publishOn) : "–"}</span>,
        cellClassName: "whitespace-nowrap",
    },
    {
        id: "expiresOn",
        label: "Expiry",
        sortValue: (r) => r.expiresOn ?? "",
        exportValue: (r) => (r.expiresOn ? formatDate(r.expiresOn) : ""),
        render: (r) => <span className="text-muted-foreground">{r.expiresOn ? formatDate(r.expiresOn) : "–"}</span>,
        cellClassName: "whitespace-nowrap",
    },
    {
        id: "updatedOn",
        label: "Updated On",
        sortValue: (r) => r.updatedOn,
        exportValue: (r) => formatDate(r.updatedOn),
        render: (r) => <span className="text-muted-foreground">{formatDate(r.updatedOn)}</span>,
        cellClassName: "whitespace-nowrap",
    },
];

type Filters = { title: string; status: string; categoryId: string };
const EMPTY: Filters = { title: "", status: "all", categoryId: "all" };

export function MyBlogsView({ initialBlogs }: { initialBlogs: Blog[] }) {
    const [blogs, setBlogs] = useState(initialBlogs);
    const [draft, setDraft] = useState<Filters>(EMPTY);
    const [filters, setFilters] = useState<Filters>(EMPTY);
    const [toDelete, setToDelete] = useState<Blog | null>(null);

    const filtered = useMemo(() => {
        const q = filters.title.trim().toLowerCase();
        return blogs.filter(
            (b) =>
                (!q || b.title.toLowerCase().includes(q)) &&
                (filters.status === "all" || b.status === filters.status) &&
                (filters.categoryId === "all" || b.categoryId === filters.categoryId)
        );
    }, [blogs, filters]);

    const stats = useMemo(
        () => ({
            total: blogs.length,
            published: blogs.filter((b) => b.status === "Published").length,
            scheduled: blogs.filter((b) => b.status === "Scheduled").length,
            views: blogs.reduce((sum, b) => sum + b.views, 0),
        }),
        [blogs]
    );

    const confirmDelete = () => {
        if (!toDelete) return;
        setBlogs((prev) => prev.filter((b) => b.blogId !== toDelete.blogId));
        toast.success("Blog deleted", { description: toDelete.title });
        setToDelete(null);
    };

    const ROW_ACTIONS: DataRowAction<Blog>[] = [
        {
            id: "actions",
            header: "Action",
            render: (r) => (
                <div className="flex items-center justify-center gap-1.5">
                    <Button asChild size="sm" variant="outline" className={OUTLINE}>
                        <Link href={`${ROUTES.myBlogs}/${r.blogId}`}>
                            <Pencil className="size-3.5" /> Edit
                        </Link>
                    </Button>

                    {r.status === "Published" && (
                        <Button asChild size="sm" variant="ghost" className="h-8 rounded-lg px-2.5 text-xs text-foreground hover:bg-primary/15">
                            <a href={`${ROUTES.website}/blog/${r.blogId}`} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="size-3.5" /> View
                            </a>
                        </Button>
                    )}

                    {canDelete(r) && (
                        <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => setToDelete(r)}
                            aria-label={`Delete ${r.title}`}
                            title="Delete"
                            className="size-8 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                            <Trash2 className="size-4" />
                        </Button>
                    )}
                </div>
            ),
        },
    ];

    const set = <K extends keyof Filters>(key: K, value: Filters[K]) => setDraft((d) => ({ ...d, [key]: value }));

    return (
        <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total Blogs" value={String(stats.total)} icon={FileText} />
                <StatCard label="Published" value={String(stats.published)} icon={Send} tone="success" />
                <StatCard label="Scheduled" value={String(stats.scheduled)} icon={CalendarClock} tone="gold" />
                <StatCard label="Total Views" value={stats.views.toLocaleString("en-IN")} icon={Eye} />
            </div>

            <FilterCard
                onSubmit={() => setFilters(draft)}
                onReset={() => {
                    setDraft(EMPTY);
                    setFilters(EMPTY);
                }}
            >
                <FormField id="bTitle" label="Title">
                    <Input
                        id="bTitle"
                        value={draft.title}
                        onChange={(e) => set("title", e.target.value)}
                        placeholder="Search title..."
                        className={INPUT_CLASS}
                    />
                </FormField>
                <FormField id="bStatus" label="Status">
                    <SelectInput id="bStatus" value={draft.status} onChange={(v) => set("status", v)} options={STATUS_OPTIONS} />
                </FormField>
                <FormField id="bCategory" label="Category">
                    <SelectInput id="bCategory" value={draft.categoryId} onChange={(v) => set("categoryId", v)} options={CATEGORY_OPTIONS} />
                </FormField>
            </FilterCard>

            <DataTable
                rows={filtered}
                columns={COLUMNS}
                rowActions={ROW_ACTIONS}
                getRowId={(r) => r.blogId}
                defaultSort={{ id: "updatedOn", dir: "desc" }}
                exportFileName="my-blogs"
                itemLabel="blogs"
                emptyTitle="No blogs found"
            />

            <Dialog open={!!toDelete} onOpenChange={(open) => !open && setToDelete(null)}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-foreground">Delete this blog?</DialogTitle>
                        <DialogDescription>
                            &ldquo;{toDelete?.title}&rdquo; will be removed permanently. This cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-3">
                        <Button
                            variant="outline"
                            className="h-11 rounded-xl border-foreground/20 px-5 text-foreground hover:border-foreground hover:bg-foreground hover:text-background"
                            onClick={() => setToDelete(null)}
                        >
                            Cancel
                        </Button>
                        <Button className="h-11 rounded-xl bg-destructive px-5 font-semibold text-background hover:bg-destructive/90" onClick={confirmDelete}>
                            <Trash2 className="size-4" /> Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}