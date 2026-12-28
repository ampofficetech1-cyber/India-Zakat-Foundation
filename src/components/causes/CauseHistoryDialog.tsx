// portal/src/components/causes/CauseHistoryDialog.tsx
"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CauseStatusBadge } from "./CauseStatusBadge";
import { formatDate, formatDateTime } from "@/lib/format";
import type { MyCause } from "@/types/cause";

type CauseHistoryDialogProps = {
    cause: MyCause | null;
    onClose: () => void;
};

export function CauseHistoryDialog({ cause, onClose }: CauseHistoryDialogProps) {
    return (
        <Dialog open={!!cause} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
                {cause && (
                    <>
                        <DialogHeader>
                            <DialogTitle className="text-foreground">Cause History</DialogTitle>
                            <DialogDescription>Every status change on this cause, newest first.</DialogDescription>
                        </DialogHeader>

                        <div className="grid gap-3 rounded-xl bg-muted p-4 text-sm sm:grid-cols-2">
                            <div>
                                <p className="text-muted-foreground">Cause ID</p>
                                <p className="font-mono font-semibold text-foreground">{cause.causeId}</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground">Raised On</p>
                                <p className="font-semibold text-foreground">{formatDate(cause.createdOn)}</p>
                            </div>
                            <div className="sm:col-span-2">
                                <p className="text-muted-foreground">Title</p>
                                <p className="font-semibold text-foreground">{cause.title}</p>
                            </div>
                        </div>

                        <ol className="relative mt-2 space-y-5 border-l-2 border-border pl-6">
                            {[...cause.history].reverse().map((entry, i) => (
                                <li key={`${entry.changedOn}-${i}`} className="relative">
                                    <span className="absolute -left-[31px] top-1 size-3.5 rounded-full border-2 border-card bg-primary ring-2 ring-primary/30" />
                                    <div className="flex flex-wrap items-center gap-2">
                                        <CauseStatusBadge status={entry.status} />
                                        <span className="text-sm font-semibold text-foreground">{entry.reason}</span>
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {entry.changedBy} · {formatDateTime(entry.changedOn)}
                                    </p>
                                    {entry.comments && (
                                        <p className="mt-2 rounded-lg border bg-card px-3 py-2 text-sm text-foreground">{entry.comments}</p>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}