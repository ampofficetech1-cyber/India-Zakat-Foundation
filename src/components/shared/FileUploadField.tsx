// portal/src/components/shared/FileUploadField.tsx
"use client";

import { useRef } from "react";
import { FileText, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DOCUMENT_ACCEPT } from "@/constants/raise-cause";

type FileUploadFieldProps = {
    id: string;
    value: File | null | undefined;
    onChange: (file: File | null) => void;
    accept?: string;
    hint?: string;
    invalid?: boolean;
};

const formatSize = (bytes: number) =>
    bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export function FileUploadField({
    id,
    value,
    onChange,
    accept = DOCUMENT_ACCEPT,
    hint = "PDF, DOC, DOCX, JPG or PNG · max 5 MB",
    invalid,
}: FileUploadFieldProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const openPicker = () => inputRef.current?.click();

    return (
        <div>
            <input
                ref={inputRef}
                id={id}
                type="file"
                accept={accept}
                className="sr-only"
                onChange={(e) => {
                    onChange(e.target.files?.[0] ?? null);
                    e.target.value = "";
                }}
            />

            {value instanceof File ? (
                <div className={cn("flex items-center gap-3 rounded-xl border bg-card p-3", invalid && "border-destructive")}>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                        <FileText className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">{value.name}</p>
                        <p className="text-xs text-muted-foreground">{formatSize(value.size)}</p>
                    </div>
                    <Button type="button" variant="ghost" size="sm" onClick={openPicker} className="text-foreground hover:bg-muted">
                        Change
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => onChange(null)}
                        aria-label="Remove file"
                        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    >
                        <X className="size-4" />
                    </Button>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={openPicker}
                    className={cn(
                        "flex w-full items-center gap-3 rounded-xl border-2 border-dashed bg-muted/40 p-3 text-left transition-colors hover:border-primary hover:bg-primary/5",
                        invalid ? "border-destructive" : "border-input"
                    )}
                >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-foreground">
                        <Upload className="size-5" />
                    </span>
                    <span className="min-w-0">
                        <span className="block text-sm font-medium text-foreground">Choose file to upload</span>
                        <span className="block text-xs text-muted-foreground">{hint}</span>
                    </span>
                </button>
            )}
        </div>
    );
}