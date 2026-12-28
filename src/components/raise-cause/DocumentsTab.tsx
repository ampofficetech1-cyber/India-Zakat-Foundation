// portal/src/components/raise-cause/DocumentsTab.tsx
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { FileUploadField } from "@/components/shared/FileUploadField";
import { Callout } from "@/components/shared/Callout";
import { SectionHeading } from "./SectionHeading";
import { StepFooter } from "./StepFooter";
import { validateFile, type DocumentsValues } from "@/lib/validation/raise-cause.schema";
import { CATEGORIES, DOCUMENT_REQUIREMENTS, EDUCATION_NOTES, type DocumentRequirement } from "@/lib/mock/masters";
import { DOCUMENT_TYPES, DOCUMENT_TYPES_LABEL, OTHERS_DOCUMENT_ID } from "@/constants/raise-cause";

type DocumentsTabProps = {
    categoryId?: string;
    defaultValues?: DocumentsValues;
    onSave: (values: DocumentsValues) => void;
    onSaveDraft: (values: DocumentsValues) => void;
    onBack: () => void;
};

const OTHERS: DocumentRequirement = { id: OTHERS_DOCUMENT_ID, name: "Others (any supporting document)", mandatory: false };

export function DocumentsTab({ categoryId, defaultValues, onSave, onSaveDraft, onBack }: DocumentsTabProps) {
    const [files, setFiles] = useState<DocumentsValues>(defaultValues ?? {});
    const [errors, setErrors] = useState<Record<string, string>>({});

    if (!categoryId) {
        return (
            <div className="space-y-6">
                <Callout title="Select a category first">
                    The list of documents depends on the cause category. Go back to the Basic tab and choose a category.
                </Callout>
                <StepFooter onBack={onBack} onNext={onBack} nextLabel="Go to Basic" />
            </div>
        );
    }

    const categoryLabel = CATEGORIES.find((c) => c.value === categoryId)?.label ?? "this category";
    const requirements = [...(DOCUMENT_REQUIREMENTS[categoryId] ?? []), OTHERS];
    const mandatory = requirements.filter((r) => r.mandatory);
    const uploadedMandatory = mandatory.filter((r) => files[r.id] instanceof File).length;
    const allMandatoryDone = uploadedMandatory === mandatory.length;
    const othersAlone = requirements.length % 2 === 1;

    const setFile = (id: string, file: File | null) => {
        setFiles((prev) => ({ ...prev, [id]: file }));
        setErrors((prev) => {
            const next = { ...prev };
            const error = file ? validateFile(file, DOCUMENT_TYPES, DOCUMENT_TYPES_LABEL) : null;
            if (error) next[id] = error;
            else delete next[id];
            return next;
        });
    };

    const validate = () => {
        const next: Record<string, string> = {};
        for (const r of requirements) {
            const file = files[r.id];
            if (file instanceof File) {
                const error = validateFile(file, DOCUMENT_TYPES, DOCUMENT_TYPES_LABEL);
                if (error) next[r.id] = error;
            } else if (r.mandatory) {
                next[r.id] = "This document is required";
            }
        }
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) onSave(files);
        else toast.error("Please upload all mandatory documents");
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
            <SectionHeading
                icon={FolderOpen}
                title={`Documents for ${categoryLabel}`}
                description="Upload clear, readable copies. Each file can be up to 5 MB."
                action={
                    mandatory.length > 0 && (
                        <span
                            className={cn(
                                "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
                                allMandatoryDone ? "bg-success/10 text-success" : "bg-primary/15 text-foreground"
                            )}
                        >
                            {uploadedMandatory}/{mandatory.length} mandatory uploaded
                        </span>
                    )
                }
            />

            {categoryId === "1" && (
                <Callout title="Before you upload">
                    <ul className="list-disc space-y-1 pl-4">
                        {EDUCATION_NOTES.map((note) => (
                            <li key={note}>{note}</li>
                        ))}
                    </ul>
                </Callout>
            )}

            {mandatory.length === 0 && (
                <Callout>No documents are mandatory for this category. You can still upload supporting documents below.</Callout>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                {requirements.map((r) => (
                    <div
                        key={r.id}
                        className={cn(
                            "space-y-3 rounded-xl border bg-card p-4",
                            r.id === OTHERS_DOCUMENT_ID && othersAlone && "md:col-span-2",
                            errors[r.id] && "border-destructive/60"
                        )}
                    >
                        <div className="flex items-start justify-between gap-3">
                            <label htmlFor={`doc-${r.id}`} className="text-sm font-semibold text-foreground">
                                {r.name}
                            </label>
                            <span
                                className={cn(
                                    "shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
                                    r.mandatory ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"
                                )}
                            >
                                {r.mandatory ? "Mandatory" : "Optional"}
                            </span>
                        </div>
                        <FileUploadField
                            id={`doc-${r.id}`}
                            value={files[r.id]}
                            onChange={(file) => setFile(r.id, file)}
                            invalid={!!errors[r.id]}
                        />
                        {errors[r.id] && <p className="text-sm text-destructive">{errors[r.id]}</p>}
                    </div>
                ))}
            </div>

            <StepFooter onBack={onBack} onSaveDraft={() => onSaveDraft(files)} />
        </form>
    );
}