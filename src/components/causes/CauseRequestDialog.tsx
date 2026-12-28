// portal/src/components/causes/CauseRequestDialog.tsx
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { FormField } from "@/components/shared/FormField";
import { InputWithPrefix } from "@/components/shared/InputWithPrefix";
import { Callout } from "@/components/shared/Callout";
import { formatDate, formatINR } from "@/lib/format";
import { getCauseFinancials } from "@/lib/cause-calculations";
import { INPUT_CLASS, TEXTAREA_CLASS } from "@/constants/form-styles";
import type { CauseRequestPayload, CauseRequestType, MyCause } from "@/types/cause";

export type ActiveRequest = { type: CauseRequestType; cause: MyCause };

type CauseRequestDialogProps = {
    request: ActiveRequest | null;
    onClose: () => void;
    onSubmitted: (request: ActiveRequest, payload: CauseRequestPayload) => void;
};

const CONFIG: Record<CauseRequestType, { title: string; description: string; submitLabel: string; danger?: boolean }> = {
    changeGoal: {
        title: "Change Goal Amount",
        description: "Ask the team to change the amount to be raised. The change applies after admin approval.",
        submitLabel: "Send Request",
    },
    extendDate: {
        title: "Extend End Date",
        description: "Ask the team to keep donations open for longer. The change applies after admin approval.",
        submitLabel: "Send Request",
    },
    withdrawal: {
        title: "Make Withdrawal",
        description: "Request release of the collected funds to the bank account on this cause.",
        submitLabel: "Request Withdrawal",
    },
    endCause: {
        title: "End Cause",
        description: "Stop accepting donations on this cause right away.",
        submitLabel: "End Cause Now",
        danger: true,
    },
    postUpdate: {
        title: "Post an Update",
        description: "Share progress with donors. Updates are published after admin approval.",
        submitLabel: "Post Update",
    },
};

const BTN = "h-11 rounded-xl px-5 text-body";
const OUTLINE = "border-foreground/20 text-foreground hover:border-foreground hover:bg-foreground hover:text-background";

function RequestForm({ request, onClose, onSubmitted }: { request: ActiveRequest } & Omit<CauseRequestDialogProps, "request">) {
    const { type, cause } = request;
    const config = CONFIG[type];
    const financials = getCauseFinancials(cause);

    const [newGoal, setNewGoal] = useState("");
    const [newEndDate, setNewEndDate] = useState("");
    const [reason, setReason] = useState("");
    const [updateText, setUpdateText] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});

    const minEndDate = new Date(new Date(cause.endDate).getTime() + 86_400_000).toISOString().split("T")[0];

    const validate = () => {
        const next: Record<string, string> = {};
        if (type === "changeGoal") {
            const amount = Number(newGoal);
            if (!newGoal || !Number.isFinite(amount) || amount <= 0) next.newGoal = "Enter a valid amount";
            else if (amount === cause.goalAmount) next.newGoal = "New goal must be different from the current goal";
        }
        if (type === "extendDate" && (!newEndDate || newEndDate < minEndDate)) {
            next.newEndDate = "Pick a date after the current end date";
        }
        if (["changeGoal", "extendDate", "endCause"].includes(type) && reason.trim().length < 10) {
            next.reason = "Give a reason of at least 10 characters";
        }
        if (type === "postUpdate" && updateText.trim().length < 20) {
            next.updateText = "Write at least 20 characters";
        }
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        onSubmitted(request, {
            newGoal: newGoal ? Number(newGoal) : undefined,
            newEndDate: newEndDate || undefined,
            reason: reason.trim() || undefined,
            updateText: updateText.trim() || undefined,
        });
        toast.success(type === "endCause" ? "Cause ended" : "Request sent", { description: cause.causeId });
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <DialogHeader>
                <DialogTitle className="text-foreground">{config.title}</DialogTitle>
                <DialogDescription>{config.description}</DialogDescription>
            </DialogHeader>

            <div className="rounded-xl bg-muted px-4 py-3 text-sm">
                <p className="font-mono text-xs text-muted-foreground">{cause.causeId}</p>
                <p className="font-semibold text-foreground">{cause.title}</p>
            </div>

            {type === "changeGoal" && (
                <>
                    <p className="text-sm text-muted-foreground">
                        Current goal: <span className="font-semibold text-foreground">{formatINR(cause.goalAmount)}</span>
                    </p>
                    <FormField id="newGoal" label="New Goal Amount" required error={errors.newGoal ? { message: errors.newGoal } : undefined}>
                        <InputWithPrefix
                            id="newGoal"
                            prefix="₹"
                            type="number"
                            min={1}
                            inputMode="numeric"
                            value={newGoal}
                            onChange={(e) => setNewGoal(e.target.value)}
                            aria-invalid={!!errors.newGoal}
                        />
                    </FormField>
                </>
            )}

            {type === "extendDate" && (
                <>
                    <p className="text-sm text-muted-foreground">
                        Current end date: <span className="font-semibold text-foreground">{formatDate(cause.endDate)}</span>
                    </p>
                    <FormField
                        id="newEndDate"
                        label="New End Date"
                        required
                        error={errors.newEndDate ? { message: errors.newEndDate } : undefined}
                    >
                        <Input
                            id="newEndDate"
                            type="date"
                            min={minEndDate}
                            value={newEndDate}
                            onChange={(e) => setNewEndDate(e.target.value)}
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.newEndDate}
                        />
                    </FormField>
                </>
            )}

            {type === "withdrawal" && (
                <>
                    <dl className="grid grid-cols-2 gap-3 text-sm">
                        {[
                            ["Total collection", formatINR(financials.totalCollection)],
                            ["Disbursement amount", formatINR(financials.disbursement)],
                            ["Payout done so far", formatINR(cause.payoutDone)],
                            ["Available now", formatINR(financials.currentPayout)],
                        ].map(([label, value], i) => (
                            <div key={label} className={cn("rounded-xl border px-4 py-3", i === 3 && "border-success/40 bg-success/10")}>
                                <dt className="text-muted-foreground">{label}</dt>
                                <dd className={cn("text-base font-semibold", i === 3 ? "text-success" : "text-foreground")}>{value}</dd>
                            </div>
                        ))}
                    </dl>
                    <Callout>
                        Funds are paid to the institution, hospital or vendor bank account on this cause, never to a personal account.
                        You can make another request only after this one is paid.
                    </Callout>
                </>
            )}

            {type === "endCause" && (
                <Callout icon={AlertTriangle} title="This cannot be undone">
                    Donations stop immediately. You can still request a withdrawal for the amount already collected.
                </Callout>
            )}

            {["changeGoal", "extendDate", "endCause"].includes(type) && (
                <FormField id="reason" label="Reason" required error={errors.reason ? { message: errors.reason } : undefined}>
                    <Textarea
                        id="reason"
                        rows={3}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Explain why"
                        className={TEXTAREA_CLASS}
                        aria-invalid={!!errors.reason}
                    />
                </FormField>
            )}

            {type === "postUpdate" && (
                <FormField id="updateText" label="Update" required error={errors.updateText ? { message: errors.updateText } : undefined}>
                    <Textarea
                        id="updateText"
                        rows={5}
                        value={updateText}
                        onChange={(e) => setUpdateText(e.target.value)}
                        placeholder="e.g. Fees for the first semester have been paid. Thank you to all donors."
                        className={TEXTAREA_CLASS}
                        aria-invalid={!!errors.updateText}
                    />
                </FormField>
            )}

            <DialogFooter className="gap-3 pt-2">
                <Button type="button" variant="outline" className={cn(BTN, OUTLINE)} onClick={onClose}>
                    Cancel
                </Button>
                <Button
                    type="submit"
                    className={cn(
                        BTN,
                        "font-semibold",
                        config.danger ? "bg-destructive text-background hover:bg-destructive/90" : "shadow-brand"
                    )}
                >
                    {config.submitLabel}
                </Button>
            </DialogFooter>
        </form>
    );
}

export function CauseRequestDialog({ request, onClose, onSubmitted }: CauseRequestDialogProps) {
    return (
        <Dialog open={!!request} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                {request && (
                    <RequestForm
                        key={`${request.type}-${request.cause.causeId}`}
                        request={request}
                        onClose={onClose}
                        onSubmitted={onSubmitted}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
}