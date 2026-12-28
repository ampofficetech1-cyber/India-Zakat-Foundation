// portal/src/lib/cause-calculations.ts
import type { MyCause } from "@/types/cause";

// BRD X131: commission is 2% of Razorpay donations only
export const COMMISSION_RATE = 0.02;

const round2 = (n: number) => Math.round(n * 100) / 100;

export function getCauseFinancials(cause: MyCause) {
    const commission = round2(cause.razorpayCollection * COMMISSION_RATE);
    const totalCollection = round2(cause.bankCollection + cause.razorpayCollection - commission);
    const disbursement = Math.min(totalCollection, cause.goalAmount);
    const currentPayout = Math.max(round2(disbursement - cause.payoutDone), 0);
    return { commission, totalCollection, disbursement, currentPayout };
}

export type CauseFinancials = ReturnType<typeof getCauseFinancials>;

export function getAllowedActions(cause: MyCause, financials: CauseFinancials) {
    const isLive = cause.status === "Live";
    return {
        edit: cause.status === "Draft" || cause.status === "Returned",
        changeGoal: isLive,
        extendDate: isLive,
        endCause: isLive,
        postUpdate: isLive || cause.status === "Ended",
        withdrawal:
            (isLive || cause.status === "Ended") && financials.currentPayout > 0 && !cause.hasPendingWithdrawal,
    };
}