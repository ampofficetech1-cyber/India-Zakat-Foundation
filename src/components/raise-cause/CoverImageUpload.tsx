// portal/src/components/raise-cause/CoverImageUpload.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CloudUpload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CoverImageUploadProps = {
    value: File | null | undefined;
    onChange: (file: File | null) => void;
    error?: string;
    id?: string;
    label?: string;
    required?: boolean;
    existingUrl?: string;
    aspectClassName?: string;
};

export function CoverImageUpload({
    value,
    onChange,
    error,
    id = "causeImage",
    label = "Cause cover image",
    required = true,
    existingUrl,
    aspectClassName = "aspect-square",
}: CoverImageUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [existingRemoved, setExistingRemoved] = useState(false);
    const filePreview = useMemo(() => (value instanceof File ? URL.createObjectURL(value) : null), [value]);

    useEffect(() => {
        return () => {
            if (filePreview) URL.revokeObjectURL(filePreview);
        };
    }, [filePreview]);

    const preview = filePreview ?? (!existingRemoved ? existingUrl : undefined);
    const openPicker = () => inputRef.current?.click();

    const remove = () => {
        onChange(null);
        setExistingRemoved(true);
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <input
                ref={inputRef}
                id={id}
                type="file"
                accept="image/jpeg,image/png"
                className="sr-only"
                onChange={(e) => {
                    onChange(e.target.files?.[0] ?? null);
                    e.target.value = "";
                }}
            />

            <div
                className={cn(
                    "relative flex w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed bg-muted/50",
                    aspectClassName,
                    error ? "border-destructive" : "border-input"
                )}
            >
                {preview ? (
                    <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={preview} alt={`${label} preview`} className="size-full object-cover" />
                        <button
                            type="button"
                            onClick={remove}
                            aria-label="Remove image"
                            className="absolute right-3 top-3 rounded-full bg-foreground/70 p-1.5 text-background transition-colors hover:bg-foreground"
                        >
                            <X className="size-4" />
                        </button>
                    </>
                ) : (
                    <button
                        type="button"
                        onClick={openPicker}
                        className="flex size-full flex-col items-center justify-center gap-3 text-sm text-muted-foreground transition-colors hover:bg-primary/5"
                    >
                        <CloudUpload className="size-14 text-primary" strokeWidth={1.5} />
                        <span>
                            {label} {required && <span className="text-destructive">*</span>}
                        </span>
                    </button>
                )}
            </div>

            <Button
                type="button"
                onClick={openPicker}
                className="h-12 rounded-xl px-6 text-body font-semibold shadow-brand transition-all hover:-translate-y-px hover:shadow-brand-lg"
            >
                <CloudUpload className="size-5" /> {preview ? "Change Image" : "Upload Image"}
            </Button>
            <p className="text-xs text-muted-foreground">JPG, JPEG or PNG, up to 5 MB</p>
            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
    );
}