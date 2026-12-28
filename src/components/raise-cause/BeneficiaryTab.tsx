// portal/src/components/raise-cause/BeneficiaryTab.tsx
"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Landmark, MapPin, UserRound } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/components/shared/FormField";
import { SelectInput } from "@/components/shared/SelectInput";
import { InputWithPrefix } from "@/components/shared/InputWithPrefix";
import { FileUploadField } from "@/components/shared/FileUploadField";
import { Callout } from "@/components/shared/Callout";
import { SectionHeading } from "./SectionHeading";
import { StepFooter } from "./StepFooter";
import { beneficiarySchema, type BeneficiaryDetails } from "@/lib/validation/raise-cause.schema";
import { DISTRICTS, GENDERS, MARITAL_STATUSES, RAISING_FOR, STATES, YES_NO } from "@/lib/mock/masters";
import { INPUT_CLASS, TEXTAREA_CLASS } from "@/constants/form-styles";

type BeneficiaryTabProps = {
    defaultValues?: Partial<BeneficiaryDetails>;
    onSave: (values: BeneficiaryDetails) => void;
    onSaveDraft: (values: Partial<BeneficiaryDetails>) => void;
    onBack: () => void;
};

export function BeneficiaryTab({ defaultValues, onSave, onSaveDraft, onBack }: BeneficiaryTabProps) {
    const {
        register,
        control,
        handleSubmit,
        watch,
        setValue,
        getValues,
        formState: { errors, isSubmitting },
    } = useForm<BeneficiaryDetails>({
        resolver: zodResolver(beneficiarySchema),
        defaultValues: {
            fullName: "",
            dob: "",
            email: "",
            mobile: "",
            stateId: "",
            districtId: "",
            address: "",
            pincode: "",
            accountHolderName: "",
            accountNumber: "",
            bankName: "",
            ifscCode: "",
            bankProof: null,
            ...defaultValues,
        },
    });

    const stateId = watch("stateId");
    const districts = stateId ? (DISTRICTS[stateId] ?? []) : [];
    const today = new Date().toISOString().split("T")[0];

    return (
        <form onSubmit={handleSubmit(onSave)} noValidate className="space-y-10">
            {/* Beneficiary information */}
            <section className="space-y-6">
                <SectionHeading
                    icon={UserRound}
                    title="Beneficiary information"
                    description="Details of the person who will receive the help."
                />
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    <FormField id="raisingFor" label="Raising this Cause for" required error={errors.raisingFor}>
                        <Controller
                            name="raisingFor"
                            control={control}
                            render={({ field }) => (
                                <SelectInput
                                    id="raisingFor"
                                    value={field.value}
                                    onChange={field.onChange}
                                    options={RAISING_FOR}
                                    invalid={!!errors.raisingFor}
                                />
                            )}
                        />
                    </FormField>

                    <FormField id="isOrphan" label="Is the Beneficiary an Orphan?" required error={errors.isOrphan}>
                        <Controller
                            name="isOrphan"
                            control={control}
                            render={({ field }) => (
                                <SelectInput id="isOrphan" value={field.value} onChange={field.onChange} options={YES_NO} invalid={!!errors.isOrphan} />
                            )}
                        />
                    </FormField>

                    <FormField id="beneficiaryCount" label="Number of Beneficiaries" required error={errors.beneficiaryCount}>
                        <Input
                            id="beneficiaryCount"
                            type="number"
                            min={1}
                            inputMode="numeric"
                            placeholder="1"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.beneficiaryCount}
                            {...register("beneficiaryCount", { valueAsNumber: true })}
                        />
                    </FormField>

                    <FormField
                        id="fullName"
                        label="Full Name"
                        required
                        description="Exactly as on the Aadhaar card"
                        error={errors.fullName}
                    >
                        <Input
                            id="fullName"
                            placeholder="Full name"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.fullName}
                            {...register("fullName")}
                        />
                    </FormField>

                    <FormField id="dob" label="Date of Birth" required error={errors.dob}>
                        <Input id="dob" type="date" max={today} className={INPUT_CLASS} aria-invalid={!!errors.dob} {...register("dob")} />
                    </FormField>

                    <FormField id="gender" label="Gender" required error={errors.gender}>
                        <Controller
                            name="gender"
                            control={control}
                            render={({ field }) => (
                                <SelectInput id="gender" value={field.value} onChange={field.onChange} options={GENDERS} invalid={!!errors.gender} />
                            )}
                        />
                    </FormField>

                    <FormField id="maritalStatus" label="Marital Status" required error={errors.maritalStatus}>
                        <Controller
                            name="maritalStatus"
                            control={control}
                            render={({ field }) => (
                                <SelectInput
                                    id="maritalStatus"
                                    value={field.value}
                                    onChange={field.onChange}
                                    options={MARITAL_STATUSES}
                                    invalid={!!errors.maritalStatus}
                                />
                            )}
                        />
                    </FormField>

                    <FormField id="email" label="Email ID" required error={errors.email}>
                        <Input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.email}
                            {...register("email")}
                        />
                    </FormField>

                    <FormField id="mobile" label="Mobile Number" required error={errors.mobile}>
                        <InputWithPrefix
                            id="mobile"
                            prefix="+91"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="9876543210"
                            aria-invalid={!!errors.mobile}
                            {...register("mobile")}
                        />
                    </FormField>
                </div>
            </section>

            {/* Address */}
            <section className="space-y-6">
                <SectionHeading icon={MapPin} title="Address" description="Where the beneficiary currently lives." />
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    <FormField id="stateId" label="State" required error={errors.stateId}>
                        <Controller
                            name="stateId"
                            control={control}
                            render={({ field }) => (
                                <SelectInput
                                    id="stateId"
                                    value={field.value}
                                    onChange={(value) => {
                                        field.onChange(value);
                                        setValue("districtId", "", { shouldValidate: false });
                                    }}
                                    options={STATES}
                                    invalid={!!errors.stateId}
                                />
                            )}
                        />
                    </FormField>

                    <FormField id="districtId" label="District" required error={errors.districtId}>
                        <Controller
                            name="districtId"
                            control={control}
                            render={({ field }) => (
                                <SelectInput
                                    id="districtId"
                                    value={field.value}
                                    onChange={field.onChange}
                                    options={districts}
                                    placeholder={stateId ? "- Select -" : "Select a state first"}
                                    disabled={!stateId}
                                    invalid={!!errors.districtId}
                                />
                            )}
                        />
                    </FormField>

                    <FormField id="pincode" label="Pincode" required error={errors.pincode}>
                        <Input
                            id="pincode"
                            inputMode="numeric"
                            maxLength={6}
                            placeholder="500001"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.pincode}
                            {...register("pincode")}
                        />
                    </FormField>

                    <FormField id="address" label="Address" required error={errors.address} className="md:col-span-2 xl:col-span-3">
                        <Textarea
                            id="address"
                            rows={3}
                            placeholder="House no., street, area, landmark"
                            className={TEXTAREA_CLASS}
                            aria-invalid={!!errors.address}
                            {...register("address")}
                        />
                    </FormField>
                </div>
            </section>

            {/* Bank details */}
            <section className="space-y-6">
                <SectionHeading icon={Landmark} title="Bank details" description="The account where the funds will be paid." />
                <Callout title="Whose bank details?">
                    For Education, Livelihood and Medical causes, enter the bank details of the institution, vendor, hospital or doctor,
                    and upload them on their letterhead. For Nikah, upload the front page of the passbook or a cheque. Without bank proof,
                    payment is not possible.
                </Callout>
                <div className="grid gap-6 md:grid-cols-2">
                    <FormField id="accountHolderName" label="Account Holder Name" required error={errors.accountHolderName}>
                        <Input
                            id="accountHolderName"
                            placeholder="As per bank records"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.accountHolderName}
                            {...register("accountHolderName")}
                        />
                    </FormField>

                    <FormField id="accountNumber" label="Account Number" required error={errors.accountNumber}>
                        <Input
                            id="accountNumber"
                            inputMode="numeric"
                            maxLength={18}
                            placeholder="Account number"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.accountNumber}
                            {...register("accountNumber")}
                        />
                    </FormField>

                    <FormField id="bankName" label="Bank Name" required error={errors.bankName}>
                        <Input
                            id="bankName"
                            placeholder="e.g. State Bank of India"
                            className={INPUT_CLASS}
                            aria-invalid={!!errors.bankName}
                            {...register("bankName")}
                        />
                    </FormField>

                    <FormField id="ifscCode" label="IFSC Code" required error={errors.ifscCode}>
                        <Input
                            id="ifscCode"
                            maxLength={11}
                            placeholder="SBIN0001234"
                            className={`${INPUT_CLASS} uppercase`}
                            aria-invalid={!!errors.ifscCode}
                            {...register("ifscCode", { setValueAs: (v: string) => v.toUpperCase() })}
                        />
                    </FormField>

                    <FormField id="bankProof" label="Bank Proof" required error={errors.bankProof} className="md:col-span-2">
                        <Controller
                            name="bankProof"
                            control={control}
                            render={({ field }) => (
                                <FileUploadField id="bankProof" value={field.value} onChange={field.onChange} invalid={!!errors.bankProof} />
                            )}
                        />
                    </FormField>
                </div>
            </section>

            <StepFooter onBack={onBack} onSaveDraft={() => onSaveDraft(getValues())} isSubmitting={isSubmitting} />
        </form>
    );
}