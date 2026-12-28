// portal/src/components/profile/PersonalDetailsForm.tsx
"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { BadgeCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/FormField";
import { SelectInput } from "@/components/shared/SelectInput";
import { InputWithPrefix } from "@/components/shared/InputWithPrefix";
import { ProfileSection } from "./ProfileSection";
import { personalSchema, type PersonalDetails } from "@/lib/validation/profile.schema";
import { COUNTRIES, PROFILE_GENDERS, type UserProfile } from "@/lib/mock/profile";
import { DISTRICTS, STATES } from "@/lib/mock/masters";
import { INPUT_CLASS } from "@/constants/form-styles";

export function PersonalDetailsForm({ profile }: { profile: UserProfile }) {
    const {
        register,
        control,
        handleSubmit,
        watch,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<PersonalDetails>({
        resolver: zodResolver(personalSchema),
        defaultValues: {
            fullName: profile.fullName,
            mobile: profile.mobile,
            country: profile.country,
            stateId: profile.stateId,
            districtId: profile.districtId,
            dob: profile.dob,
            gender: profile.gender,
        },
    });

    const country = watch("country");
    const stateId = watch("stateId");
    const districts = stateId ? (DISTRICTS[stateId] ?? []) : [];
    const today = new Date().toISOString().split("T")[0];

    const onSave = () => toast.success("Personal details updated");

    return (
        <ProfileSection
            title="Personal Details"
            description="Keep your contact details up to date so we can reach you about your causes."
            onSubmit={handleSubmit(onSave)}
            isSubmitting={isSubmitting}
        >
            <div className="grid gap-6 md:grid-cols-2">
                <FormField id="fullName" label="Full Name" required error={errors.fullName}>
                    <Input id="fullName" className={INPUT_CLASS} aria-invalid={!!errors.fullName} {...register("fullName")} />
                </FormField>

                <FormField
                    id="email"
                    label="Email ID"
                    description={
                        <span className="inline-flex items-center gap-1 text-success">
                            <BadgeCheck className="size-3.5" /> Verified. Contact support to change your email.
                        </span>
                    }
                >
                    <Input id="email" value={profile.email} readOnly disabled className={INPUT_CLASS} />
                </FormField>

                <FormField id="mobile" label="Mobile Number" required error={errors.mobile}>
                    <InputWithPrefix
                        id="mobile"
                        prefix="+91"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        aria-invalid={!!errors.mobile}
                        {...register("mobile")}
                    />
                </FormField>

                <FormField id="country" label="Country" required error={errors.country}>
                    <Controller
                        name="country"
                        control={control}
                        render={({ field }) => (
                            <SelectInput
                                id="country"
                                value={field.value}
                                onChange={(v) => {
                                    field.onChange(v);
                                    if (v !== "IN") {
                                        setValue("stateId", "");
                                        setValue("districtId", "");
                                    }
                                }}
                                options={COUNTRIES}
                                invalid={!!errors.country}
                            />
                        )}
                    />
                </FormField>

                {country === "IN" && (
                    <>
                        <FormField id="stateId" label="State" required error={errors.stateId}>
                            <Controller
                                name="stateId"
                                control={control}
                                render={({ field }) => (
                                    <SelectInput
                                        id="stateId"
                                        value={field.value}
                                        onChange={(v) => {
                                            field.onChange(v);
                                            setValue("districtId", "");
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
                                        disabled={!stateId}
                                        placeholder={stateId ? "- Select -" : "Select a state first"}
                                        invalid={!!errors.districtId}
                                    />
                                )}
                            />
                        </FormField>
                    </>
                )}

                <FormField id="dob" label="Date of Birth" description="Optional. Used only to send you birthday greetings." error={errors.dob}>
                    <Input id="dob" type="date" max={today} className={INPUT_CLASS} aria-invalid={!!errors.dob} {...register("dob")} />
                </FormField>

                <FormField id="gender" label="Gender" error={errors.gender}>
                    <Controller
                        name="gender"
                        control={control}
                        render={({ field }) => (
                            <SelectInput id="gender" value={field.value} onChange={field.onChange} options={PROFILE_GENDERS} />
                        )}
                    />
                </FormField>
            </div>
        </ProfileSection>
    );
}