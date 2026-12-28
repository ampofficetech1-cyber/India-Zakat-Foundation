// portal/src/components/raise-cause/BasicTab.tsx
"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormField } from "@/components/shared/FormField";
import { RichTextEditor } from "@/components/shared/RichTextEditor";
import { CoverImageUpload } from "./CoverImageUpload";
import { StepFooter } from "./StepFooter";
import { basicSchema, type BasicDetails } from "@/lib/validation/raise-cause.schema";
import { CATEGORIES } from "@/lib/mock/masters";
import { SUMMARY_MAX, TITLE_MAX } from "@/constants/raise-cause";

const INPUT = "h-12 rounded-xl px-4 text-body";
const SELECT = "w-full rounded-xl px-4 text-body data-[size=default]:h-12";

type BasicTabProps = {
    defaultValues?: Partial<BasicDetails>;
    onSave: (values: BasicDetails) => void;
    onSaveDraft: (values: Partial<BasicDetails>) => void;
};

export function BasicTab({ defaultValues, onSave, onSaveDraft }: BasicTabProps) {
    const {
        register,
        control,
        handleSubmit,
        watch,
        getValues,
        formState: { errors, isSubmitting },
    } = useForm<BasicDetails>({
        resolver: zodResolver(basicSchema),
        defaultValues: {
            causeImage: null,
            causeTitle: "",
            causeSummary: "",
            categoryId: "",
            endDate: "",
            aboutCause: "",
            ...defaultValues,
        },
    });

    const titleLength = watch("causeTitle")?.length ?? 0;
    const summaryLength = watch("causeSummary")?.length ?? 0;
    const tomorrow = new Date(Date.now() + 86_400_000).toISOString().split("T")[0];

    return (
        <form onSubmit={handleSubmit(onSave)} noValidate>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
                <div className="space-y-6">
                    <FormField
                        id="causeTitle"
                        label="Cause Title"
                        required
                        counter={`${titleLength}/${TITLE_MAX}`}
                        error={errors.causeTitle}
                    >
                        <Input
                            id="causeTitle"
                            maxLength={TITLE_MAX}
                            placeholder="Cause title"
                            className={INPUT}
                            aria-invalid={!!errors.causeTitle}
                            {...register("causeTitle")}
                        />
                    </FormField>

                    <FormField
                        id="causeSummary"
                        label="Cause Summary"
                        required
                        counter={`${summaryLength}/${SUMMARY_MAX}`}
                        error={errors.causeSummary}
                    >
                        <Textarea
                            id="causeSummary"
                            rows={3}
                            maxLength={SUMMARY_MAX}
                            placeholder="A short summary donors will see first"
                            className="min-h-24 rounded-xl px-4 py-3 text-body"
                            aria-invalid={!!errors.causeSummary}
                            {...register("causeSummary")}
                        />
                    </FormField>

                    <div className="grid gap-6 md:grid-cols-2">
                        <FormField id="categoryId" label="Category" required error={errors.categoryId}>
                            <Controller
                                name="categoryId"
                                control={control}
                                render={({ field }) => (
                                    <Select value={field.value} onValueChange={field.onChange}>
                                        <SelectTrigger id="categoryId" className={SELECT} aria-invalid={!!errors.categoryId}>
                                            <SelectValue placeholder="- Select -" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {CATEGORIES.map((c) => (
                                                <SelectItem key={c.value} value={c.value}>
                                                    {c.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </FormField>

                        <FormField id="goalAmount" label="Amount to be Raised" required error={errors.goalAmount}>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-body text-muted-foreground">
                                    ₹
                                </span>
                                <Input
                                    id="goalAmount"
                                    type="number"
                                    min={1}
                                    inputMode="numeric"
                                    placeholder="0"
                                    className={`${INPUT} pl-9`}
                                    aria-invalid={!!errors.goalAmount}
                                    {...register("goalAmount", { valueAsNumber: true })}
                                />
                            </div>
                        </FormField>

                        <FormField id="isZakatEligible" label="Is the Cause Zakat Eligible?" required error={errors.isZakatEligible}>
                            <Controller
                                name="isZakatEligible"
                                control={control}
                                render={({ field }) => (
                                    <Select value={field.value ?? ""} onValueChange={field.onChange}>
                                        <SelectTrigger id="isZakatEligible" className={SELECT} aria-invalid={!!errors.isZakatEligible}>
                                            <SelectValue placeholder="- Select -" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="yes">Yes</SelectItem>
                                            <SelectItem value="no">No</SelectItem>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </FormField>

                        <FormField id="endDate" label="Accept Donations Until" required error={errors.endDate}>
                            <Input
                                id="endDate"
                                type="date"
                                min={tomorrow}
                                className={INPUT}
                                aria-invalid={!!errors.endDate}
                                {...register("endDate")}
                            />
                        </FormField>
                    </div>
                </div>

                <Controller
                    name="causeImage"
                    control={control}
                    render={({ field }) => (
                        <CoverImageUpload value={field.value} onChange={field.onChange} error={errors.causeImage?.message} />
                    )}
                />
            </div>

            <FormField id="aboutCause" label="About the Cause" required error={errors.aboutCause} className="mt-8">
                <Controller
                    name="aboutCause"
                    control={control}
                    render={({ field }) => (
                        <RichTextEditor id="aboutCause" value={field.value} onChange={field.onChange} invalid={!!errors.aboutCause} />
                    )}
                />
            </FormField>

            <StepFooter onSaveDraft={() => onSaveDraft(getValues())} isSubmitting={isSubmitting} />
        </form>
    );
}