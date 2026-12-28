// portal/src/components/withdrawals/WithdrawalStatusBadge.tsx
import { cn } from "@/lib/utils";
import type { WithdrawalStatus } from "@/lib/mock/withdrawals";

export const WITHDRAWAL_STATUS_STYLES: Record<WithdrawalStatus, string> = {
    "Bank Not Verified": "bg-destructive/10 text-destructive",
    "Pending To Pay": "bg-primary/20 text-foreground",
    Paid: "bg-success/10 text-success",
    Rejected: "bg-muted text-muted-foreground",
};

export function WithdrawalStatusBadge({ status }: { status: WithdrawalStatus }) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold",
                WITHDRAWAL_STATUS_STYLES[status]
            )}
        >
            <span className="size-1.5 rounded-full bg-current" />
            {status}
        </span>
    );
}