// portal/src/components/raise-cause/KycTab.tsx
"use client";

import { Controller, useForm, type Control, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard, FilePlus2, IdCard, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { FormField } from "@/components/shared/FormField";
import { FileUploadField } from "@/components/shared/FileUploadField";
import { SectionHeading } from "./SectionHeading";
import { StepFooter } from "./StepFooter";
import { kycSchema, type KycDetails } from "@/lib/validation/raise-cause.schema";
import { INPUT_CLASS } from "@/constants/form-styles";

type KycTabProps = {
    defaultValues?: Partial<KycDetails>;
    onSave: (values: KycDetails) => void;
    onSaveDraft: (values: Partial<KycDetails>) => void;
    onBack: () => void;
};

type ConsentName = Extract<FieldPath<KycDetails>, "consentAadhaar" | "consentTransfer" | "consentDeclaration">;

const CONSENTS: { name: ConsentName; text: React.ReactNode }[] = [
    {
        name: "consentAadhaar",
        text: "I confirm that I am sharing my Aadhaar details willingly with IndiaZakat.com for verification purposes.",
    },
    {
        name: "consentTransfer",
        text: "I give my consent for IndiaZakat.com to transfer the Zakat amount received on my behalf to the school, college, institution, hospital, doctor, house owner, vendor or any such person from whom I will get equivalent benefit in return.",
    },
    {
        name: "consentDeclaration",
        text: (
            <>
                I willingly agree with the{" "}
                <a href="#" className="font-medium text-foreground underline underline-offset-2 hover:text-success">
                    Declaration document
                </a>{" "}
                of IndiaZakat.com and will abide by it.
            </>
        ),
    },
];

function ConsentItem({
    control,
    name,
    text,
    error,
}: {
    control: Control<KycDetails>;
    name: ConsentName;
    text: React.ReactNode;
    error?: string;
}) {
    return (
        <div className="space-y-1.5">
            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <label
                        htmlFor={name}
                        className={cn(
                            "flex cursor-pointer gap-3 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/50",
                            "has-[[data-state=checked]]:border-success has-[[data-state=checked]]:bg-success/5",
                            error && "border-destructive"
                        )}
                    >
                        <Checkbox
                            id={name}
                            checked={field.value}
                            onCheckedChange={(checked) => field.onChange(checked === true)}
                            className="mt-0.5 data-[state=checked]:border-success data-[state=checked]:bg-success data-[state=checked]:text-success-foreground"
                        />
                        <span className="text-sm leading-relaxed text-foreground">{text}</span>
                    </label>
                )}
            />
            {error && <p className="pl-1 text-sm text-destructive">{error}</p>}
        </div>
    );
}

export function KycTab({ defaultValues, onSave, onSaveDraft, onBack }: KycTabProps) {
    const {
        register,
        control,
        handleSubmit,
        getValues,
        formState: { errors, isSubmitting },
    } = useForm<KycDetails>({
        resolver: zodResolver(kycSchema),
        defaultValues: {
            aadhaarNumber: "",
            aadhaarFile: null,
            panNumber: "",
            panFile: null,
            otherKycFile: null,
            consentAadhaar: false,
            consentTransfer: false,
            consentDeclaration: false,
            ...defaultValues,
        },
    });

    return (
        <form onSubmit={handleSubmit(onSave)} noValidate className="space-y-10">
            <section className="space-y-6">
                <SectionHeading icon={IdCard} title="Aadhaar card" description="Beneficiary's Aadhaar. This is mandatory." />
                <div className="grid gap-6 md:grid-cols-2">
                    <FormField id="aadhaarNumber" label="Aadhaar Number" required error={errors.aadhaarNumber}>
                        <Input
                            id="aadhaarNumber"
                            inputMode="numeric"
                            maxLength={14}
                            placeholder="1234 5678 9012"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.aadhaarNumber}
                            {...register("aadhaarNumber", { setValueAs: (v: string) => v.replace(/\D/g, "") })}
                        />
                    </FormField>
                    <FormField id="aadhaarFile" label="Upload Aadhaar" required error={errors.aadhaarFile}>
                        <Controller
                            name="aadhaarFile"
                            control={control}
                            render={({ field }) => (
                                <FileUploadField id="aadhaarFile" value={field.value} onChange={field.onChange} invalid={!!errors.aadhaarFile} />
                            )}
                        />
                    </FormField>
                </div>
            </section>

            <section className="space-y-6">
                <SectionHeading icon={CreditCard} title="PAN card" description="Optional" />
                <div className="grid gap-6 md:grid-cols-2">
                    <FormField id="panNumber" label="PAN Number" error={errors.panNumber}>
                        <Input
                            id="panNumber"
                            maxLength={10}
                            placeholder="ABCDE1234F"
                            className={`${INPUT_CLASS} uppercase`}
                            aria-invalid={!!errors.panNumber}
                            {...register("panNumber", { setValueAs: (v: string) => v.toUpperCase() })}
                        />
                    </FormField>
                    <FormField id="panFile" label="Upload PAN" error={errors.panFile}>
                        <Controller
                            name="panFile"
                            control={control}
                            render={({ field }) => (
                                <FileUploadField id="panFile" value={field.value} onChange={field.onChange} invalid={!!errors.panFile} />
                            )}
                        />
                    </FormField>
                </div>
            </section>

            <section className="space-y-6">
                <SectionHeading icon={FilePlus2} title="Other ID document" description="Optional. Any other proof of identity." />
                <FormField id="otherKycFile" label="Upload Document" error={errors.otherKycFile}>
                    <Controller
                        name="otherKycFile"
                        control={control}
                        render={({ field }) => (
                            <FileUploadField id="otherKycFile" value={field.value} onChange={field.onChange} invalid={!!errors.otherKycFile} />
                        )}
                    />
                </FormField>
            </section>

            <section className="space-y-6">
                <SectionHeading icon={ShieldCheck} title="Declarations" description="Please read and confirm all three to submit." />
                <div className="space-y-3">
                    {CONSENTS.map((c) => (
                        <ConsentItem key={c.name} control={control} name={c.name} text={c.text} error={errors[c.name]?.message} />
                    ))}
                </div>
            </section>

            <StepFooter
                onBack={onBack}
                onSaveDraft={() => onSaveDraft(getValues())}
                nextLabel="Submit Cause"
                isSubmitting={isSubmitting}
            />
        </form>
    );
}