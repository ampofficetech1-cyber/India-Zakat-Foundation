// portal/src/components/raise-cause/ReferencesTab.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Landmark, UserCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/FormField";
import { InputWithPrefix } from "@/components/shared/InputWithPrefix";
import { Callout } from "@/components/shared/Callout";
import { SectionHeading } from "./SectionHeading";
import { StepFooter } from "./StepFooter";
import { referencesSchema, type ReferencesDetails } from "@/lib/validation/raise-cause.schema";
import { INPUT_CLASS } from "@/constants/form-styles";

type ReferencesTabProps = {
    defaultValues?: Partial<ReferencesDetails>;
    onSave: (values: ReferencesDetails) => void;
    onSaveDraft: (values: Partial<ReferencesDetails>) => void;
    onBack: () => void;
};

export function ReferencesTab({ defaultValues, onSave, onSaveDraft, onBack }: ReferencesTabProps) {
    const {
        register,
        handleSubmit,
        getValues,
        formState: { errors, isSubmitting },
    } = useForm<ReferencesDetails>({
        resolver: zodResolver(referencesSchema),
        defaultValues: {
            masjidName: "",
            imamName: "",
            imamMobile: "",
            imamEmail: "",
            refName: "",
            refDesignation: "",
            refMobile: "",
            refEmail: "",
            ...defaultValues,
        },
    });

    return (
        <form onSubmit={handleSubmit(onSave)} noValidate className="space-y-10">
            <Callout title="Why we ask for references">
                Our team contacts these references to verify the cause. Please inform Imam Sahab why you are sharing their details.
            </Callout>

            <section className="space-y-6">
                <SectionHeading icon={Landmark} title="Local Masjid" description="The Masjid near the beneficiary's home." />
                <div className="grid gap-6 md:grid-cols-2">
                    <FormField id="masjidName" label="Masjid Name" required error={errors.masjidName}>
                        <Input
                            id="masjidName"
                            placeholder="Masjid name"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.masjidName}
                            {...register("masjidName")}
                        />
                    </FormField>
                    <FormField id="imamName" label="Name of Imam Sahab" required error={errors.imamName}>
                        <Input
                            id="imamName"
                            placeholder="Imam's full name"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.imamName}
                            {...register("imamName")}
                        />
                    </FormField>
                    <FormField id="imamMobile" label="Imam Mobile Number" required error={errors.imamMobile}>
                        <InputWithPrefix
                            id="imamMobile"
                            prefix="+91"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="9876543210"
                            aria-invalid={!!errors.imamMobile}
                            {...register("imamMobile")}
                        />
                    </FormField>
                    <FormField id="imamEmail" label="Imam Email ID" description="Optional" error={errors.imamEmail}>
                        <Input
                            id="imamEmail"
                            type="email"
                            placeholder="name@example.com"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.imamEmail}
                            {...register("imamEmail")}
                        />
                    </FormField>
                </div>
            </section>

            <section className="space-y-6">
                <SectionHeading
                    icon={UserCheck}
                    title="Other reference"
                    description="A well-known person from your area: a social worker, an AMP member, a school or college teacher, or similar."
                />
                <div className="grid gap-6 md:grid-cols-2">
                    <FormField id="refName" label="Reference Name" required error={errors.refName}>
                        <Input
                            id="refName"
                            placeholder="Full name"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.refName}
                            {...register("refName")}
                        />
                    </FormField>
                    <FormField id="refDesignation" label="Reference Designation" required error={errors.refDesignation}>
                        <Input
                            id="refDesignation"
                            placeholder="e.g. Teacher, Social Worker"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.refDesignation}
                            {...register("refDesignation")}
                        />
                    </FormField>
                    <FormField id="refMobile" label="Reference Mobile Number" required error={errors.refMobile}>
                        <InputWithPrefix
                            id="refMobile"
                            prefix="+91"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="9876543210"
                            aria-invalid={!!errors.refMobile}
                            {...register("refMobile")}
                        />
                    </FormField>
                    <FormField id="refEmail" label="Reference Email ID" description="Optional" error={errors.refEmail}>
                        <Input
                            id="refEmail"
                            type="email"
                            placeholder="name@example.com"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.refEmail}
                            {...register("refEmail")}
                        />
                    </FormField>
                </div>
            </section>

            <StepFooter onBack={onBack} onSaveDraft={() => onSaveDraft(getValues())} isSubmitting={isSubmitting} />
        </form>
    );
}