// portal/src/constants/cause-status.ts
import type { CauseStatus } from "@/types/cause";

export const CAUSE_STATUS_STYLES: Record<CauseStatus, string> = {
    Draft: "bg-muted text-muted-foreground",
    Pending: "bg-primary/15 text-foreground",
    Returned: "bg-primary/25 text-foreground ring-1 ring-primary/50",
    Live: "bg-success/10 text-success",
    Rejected: "bg-destructive/10 text-destructive",
    Ended: "bg-foreground/10 text-foreground",
    Closed: "bg-muted text-muted-foreground",
};