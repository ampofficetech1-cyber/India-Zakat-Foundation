// portal/src/components/causes/CauseStatusBadge.tsx
import { cn } from "@/lib/utils";
import { CAUSE_STATUS_STYLES } from "@/constants/cause-status";
import type { CauseStatus } from "@/types/cause";

export function CauseStatusBadge({ status, className }: { status: CauseStatus; className?: string }) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
                CAUSE_STATUS_STYLES[status],
                className
            )}
        >
            <span className="size-1.5 rounded-full bg-current" />
            {status}
        </span>
    );
}