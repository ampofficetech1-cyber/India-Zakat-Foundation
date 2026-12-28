// portal/src/components/profile/PreferencesForm.tsx
"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { FormField } from "@/components/shared/FormField";
import { SelectInput } from "@/components/shared/SelectInput";
import { ProfileSection } from "./ProfileSection";
import { preferencesSchema, type Preferences } from "@/lib/validation/profile.schema";
import { LANGUAGES, type UserProfile } from "@/lib/mock/profile";
import { CATEGORIES } from "@/lib/mock/masters";

export function PreferencesForm({ profile }: { profile: UserProfile }) {
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<Preferences>({
        resolver: zodResolver(preferencesSchema),
        defaultValues: { language: profile.language, preferredCategories: profile.preferredCategories },
    });

    return (
        <ProfileSection
            title="Preferences"
            description="Choose your language and the causes you care about. We use this to recommend causes to you."
            onSubmit={handleSubmit(() => toast.success("Preferences saved"))}
            isSubmitting={isSubmitting}
        >
            <div className="space-y-6">
                <FormField id="language" label="Preferred Language" required error={errors.language} className="max-w-sm">
                    <Controller
                        name="language"
                        control={control}
                        render={({ field }) => (
                            <SelectInput id="language" value={field.value} onChange={field.onChange} options={LANGUAGES} invalid={!!errors.language} />
                        )}
                    />
                </FormField>

                <FormField id="categories" label="Causes I care about" description="Select any number of categories.">
                    <Controller
                        name="preferredCategories"
                        control={control}
                        render={({ field }) => (
                            <div id="categories" className="flex flex-wrap gap-2">
                                {CATEGORIES.map((c) => {
                                    const selected = field.value.includes(c.value);
                                    return (
                                        <button
                                            key={c.value}
                                            type="button"
                                            aria-pressed={selected}
                                            onClick={() =>
                                                field.onChange(selected ? field.value.filter((v) => v !== c.value) : [...field.value, c.value])
                                            }
                                            className={cn(
                                                "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                                                selected
                                                    ? "border-primary bg-primary/15 text-foreground"
                                                    : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                                            )}
                                        >
                                            {selected && <Check className="size-4" />}
                                            {c.label}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    />
                </FormField>
            </div>
        </ProfileSection>
    );
}