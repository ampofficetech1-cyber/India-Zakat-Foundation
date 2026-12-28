// portal/src/app/(user)/my-withdrawals/page.tsx
import type { Metadata } from "next";
import { MyWithdrawalsView } from "@/components/withdrawals/MyWithdrawalsView";
import { MOCK_MY_CAUSES } from "@/lib/mock/causes";
import { MOCK_WITHDRAWALS } from "@/lib/mock/withdrawals";

export const metadata: Metadata = { title: "My Withdrawals | IndiaZakat" };

export default function MyWithdrawalsPage() {
    return (
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 lg:px-12 lg:py-10">
            <div className="mb-8">
                <h1 className="text-display text-foreground">My Withdrawals</h1>
                <p className="mt-2 text-body text-muted-foreground">
                    Request release of collected funds and track every payout on your causes.
                </p>
            </div>
            <MyWithdrawalsView initialCauses={MOCK_MY_CAUSES} initialWithdrawals={MOCK_WITHDRAWALS} />
        </div>
    );
}