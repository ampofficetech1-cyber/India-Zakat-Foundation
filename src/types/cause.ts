// portal/src/types/cause.ts
export const CAUSE_STATUSES = ["Draft", "Pending", "Returned", "Live", "Rejected", "Ended", "Closed"] as const;
export type CauseStatus = (typeof CAUSE_STATUSES)[number];

export type CauseHistoryEntry = {
    status: CauseStatus;
    reason: string;
    changedBy: string;
    changedOn: string; // ISO
    comments?: string;
};

export type MyCause = {
    causeId: string;
    title: string;
    categoryId: string;
    goalAmount: number;
    razorpayCollection: number;
    bankCollection: number;
    payoutDone: number;
    status: CauseStatus;
    statusReason: string;
    createdOn: string; // ISO
    endDate: string; // ISO date
    hasPendingWithdrawal: boolean;
    history: CauseHistoryEntry[];
};

export type CauseRequestType = "changeGoal" | "extendDate" | "withdrawal" | "endCause" | "postUpdate";

export type CauseRequestPayload = {
    newGoal?: number;
    newEndDate?: string;
    reason?: string;
    updateText?: string;
};