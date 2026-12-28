// portal/src/components/withdrawals/AvailableForWithdrawal.tsx
"use client";

import { Hourglass, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/lib/format";
import { getAllowedActions, getCauseFinancials } from "@/lib/cause-calculations";
import type { MyCause } from "@/types/cause";

type AvailableForWithdrawalProps = {
    causes: MyCause[];
    onRequest: (cause: MyCause) => void;
};

export function AvailableForWithdrawal({ causes, onRequest }: AvailableForWithdrawalProps) {
    const eligible = causes
        .filter((c) => c.status === "Live" || c.status === "Ended")
        .map((c) => ({ cause: c, f: getCauseFinancials(c) }))
        .filter(({ cause, f }) => f.currentPayout > 0 || cause.hasPendingWithdrawal);

    return (
        <section className="rounded-2xl border bg-card shadow-sm">
            <header className="border-b px-5 py-4">
                <h2 className="text-subheading text-foreground">Available for withdrawal</h2>
                <p className="text-sm text-muted-foreground">
                    Funds are paid to the institution, hospital or vendor bank account on the cause.
                </p>
            </header>

            {eligible.length === 0 ? (
                <div className="flex flex-col items-center py-12 text-center">
                    <Wallet className="size-10 text-muted-foreground" />
                    <p className="mt-3 font-semibold text-foreground">Nothing to withdraw right now</p>
                    <p className="text-sm text-muted-foreground">Amounts appear here once your live causes receive donations.</p>
                </div>
            ) : (
                <ul className="divide-y">
                    {eligible.map(({ cause, f }) => {
                        const canRequest = getAllowedActions(cause, f).withdrawal;
                        return (
                            <li key={cause.causeId} className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center">
                                <div className="min-w-0 flex-1">
                                    <p className="font-mono text-xs font-semibold text-success">{cause.causeId}</p>
                                    <p className="truncate font-semibold text-foreground" title={cause.title}>
                                        {cause.title}
                                    </p>
                                </div>

                                <dl className="grid grid-cols-3 gap-4 text-sm lg:w-[420px]">
                                    <div>
                                        <dt className="text-xs text-muted-foreground">Disbursement</dt>
                                        <dd className="font-medium tabular-nums text-foreground">{formatINR(f.disbursement)}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs text-muted-foreground">Paid so far</dt>
                                        <dd className="font-medium tabular-nums text-foreground">{formatINR(cause.payoutDone)}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs text-muted-foreground">Available now</dt>
                                        <dd className="font-bold tabular-nums text-success">{formatINR(f.currentPayout)}</dd>
                                    </div>
                                </dl>

                                <div className="lg:w-48 lg:text-right">
                                    {cause.hasPendingWithdrawal ? (
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1.5 text-xs font-semibold text-foreground">
                                            <Hourglass className="size-3.5" /> Withdrawal in process
                                        </span>
                                    ) : (
                                        <Button
                                            disabled={!canRequest}
                                            onClick={() => onRequest(cause)}
                                            className="h-10 w-full rounded-xl px-4 font-semibold shadow-brand lg:w-auto"
                                        >
                                            <Wallet className="size-4" /> Request Withdrawal
                                        </Button>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}