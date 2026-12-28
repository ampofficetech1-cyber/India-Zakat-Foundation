// portal/src/components/profile/SecurityForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FormField } from "@/components/shared/FormField";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { PasswordStrength } from "@/components/shared/PasswordStrength";
import { ProfileSection } from "./ProfileSection";
import { passwordSchema, type PasswordChange } from "@/lib/validation/profile.schema";

export function SecurityForm() {
    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<PasswordChange>({
        resolver: zodResolver(passwordSchema),
        defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
    });

    const newPassword = watch("newPassword");

    const onSave = () => {
        toast.success("Password changed", { description: "A confirmation has been sent to your email." });
        reset();
    };

    return (
        <ProfileSection
            title="Change Password"
            description="Use a strong password you don't use anywhere else."
            onSubmit={handleSubmit(onSave)}
            isSubmitting={isSubmitting}
            submitLabel="Update Password"
        >
            <div className="max-w-xl space-y-6">
                <FormField id="currentPassword" label="Current Password" required error={errors.currentPassword}>
                    <PasswordInput
                        id="currentPassword"
                        autoComplete="current-password"
                        aria-invalid={!!errors.currentPassword}
                        {...register("currentPassword")}
                    />
                </FormField>

                <FormField id="newPassword" label="New Password" required error={errors.newPassword}>
                    <PasswordInput id="newPassword" autoComplete="new-password" aria-invalid={!!errors.newPassword} {...register("newPassword")} />
                </FormField>

                <PasswordStrength value={newPassword ?? ""} />

                <FormField id="confirmPassword" label="Confirm New Password" required error={errors.confirmPassword}>
                    <PasswordInput
                        id="confirmPassword"
                        autoComplete="new-password"
                        aria-invalid={!!errors.confirmPassword}
                        {...register("confirmPassword")}
                    />
                </FormField>
            </div>
        </ProfileSection>
    );
}