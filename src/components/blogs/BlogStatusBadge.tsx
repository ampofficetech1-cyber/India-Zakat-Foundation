// portal/src/components/blogs/BlogStatusBadge.tsx
import { CalendarClock, CircleCheck, FilePen, History, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BlogStatus } from "@/types/blog";

export const BLOG_STATUS_CONFIG: Record<BlogStatus, { icon: LucideIcon; className: string }> = {
    Scheduled: { icon: CalendarClock, className: "border-foreground/20 bg-foreground/5 text-foreground" },
    Published: { icon: CircleCheck, className: "border-success/30 bg-success/10 text-success" },
    Expired: { icon: History, className: "border-primary/50 bg-primary/15 text-foreground" },
    Draft: { icon: FilePen, className: "border-border bg-muted text-muted-foreground" },
};

export function BlogStatusBadge({ status }: { status: BlogStatus }) {
    const { icon: Icon, className } = BLOG_STATUS_CONFIG[status];
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-sm font-medium",
                className
            )}
        >
            <Icon className="size-4" />
            {status}
        </span>
    );
}