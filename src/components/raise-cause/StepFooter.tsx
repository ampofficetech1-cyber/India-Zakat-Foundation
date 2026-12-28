// portal/src/components/raise-cause/StepFooter.tsx
"use client";

import { ArrowLeft, ArrowRight, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type StepFooterProps = {
    onBack?: () => void;
    onSaveDraft?: () => void;
    onNext?: () => void;
    nextLabel?: string;
    isSubmitting?: boolean;
};

const BASE = "h-12 rounded-xl px-6 text-body";
const OUTLINE =
    "border-foreground/20 font-medium text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background";
const PRIMARY = "font-semibold shadow-brand transition-all hover:-translate-y-px hover:shadow-brand-lg";

export function StepFooter({ onBack, onSaveDraft, onNext, nextLabel = "Save & Continue", isSubmitting }: StepFooterProps) {
    return (
        <div className="mt-10 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
                {onBack && (
                    <Button type="button" variant="outline" className={cn(BASE, OUTLINE)} onClick={onBack}>
                        <ArrowLeft className="size-4" /> Back
                    </Button>
                )}
            </div>
            <div className="flex flex-col-reverse gap-3 sm:flex-row">
                {onSaveDraft && (
                    <Button type="button" variant="outline" className={cn(BASE, OUTLINE)} onClick={onSaveDraft}>
                        <Save className="size-4" /> Save as Draft
                    </Button>
                )}
                <Button type={onNext ? "button" : "submit"} onClick={onNext} disabled={isSubmitting} className={cn(BASE, PRIMARY)}>
                    {nextLabel} <ArrowRight className="size-4" />
                </Button>
            </div>
        </div>
    );
}