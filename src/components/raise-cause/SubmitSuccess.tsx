// portal/src/components/raise-cause/SubmitSuccess.tsx
"use client";

import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

type SubmitSuccessProps = {
    causeId: string;
    onRaiseAnother: () => void;
};

export function SubmitSuccess({ causeId, onRaiseAnother }: SubmitSuccessProps) {
    return (
        <div className="flex flex-col items-center py-10 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-success/10 text-success">
                <CircleCheck className="size-9" />
            </span>
            <h2 className="mt-5 text-section text-foreground">Cause submitted for review</h2>
            <p className="mt-2 max-w-md text-body text-muted-foreground">
                Our team will verify the details, documents and references. You will get an email at every stage.
            </p>

            <div className="mt-8 grid w-full max-w-md gap-3 sm:grid-cols-2">
                <div className="rounded-xl border bg-muted/50 px-4 py-3 text-left">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Cause ID</p>
                    <p className="mt-1 font-mono font-semibold text-foreground">{causeId}</p>
                </div>
                <div className="rounded-xl border bg-muted/50 px-4 py-3 text-left">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Status</p>
                    <p className="mt-1 flex items-center gap-2 font-semibold text-foreground">
                        <span className="size-2 rounded-full bg-primary" /> Pending · Cause Raised
                    </p>
                </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                    asChild
                    variant="outline"
                    className="h-12 rounded-xl border-foreground/20 px-6 text-body text-foreground hover:border-foreground hover:bg-foreground hover:text-background"
                >
                    <Link href={ROUTES.myCauses}>Go to My Causes</Link>
                </Button>
                <Button onClick={onRaiseAnother} className="h-12 rounded-xl px-6 text-body font-semibold shadow-brand">
                    Raise Another Cause
                </Button>
            </div>
        </div>
    );
}