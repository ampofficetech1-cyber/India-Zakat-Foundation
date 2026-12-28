// portal/src/lib/validation/profile.schema.ts
import { z } from "zod";

const MOBILE_RE = /^[6-9]\d{9}$/;

export const personalSchema = z
    .object({
        fullName: z.string().trim().min(3, "Full name must be at least 3 characters"),
        mobile: z.string().trim().regex(MOBILE_RE, "Enter a valid 10-digit mobile number"),
        country: z.string().min(1, "Select a country"),
        stateId: z.string(),
        districtId: z.string(),
        dob: z.string().refine((v) => !v || new Date(v) < new Date(), "Date of birth must be in the past"),
        gender: z.enum(["male", "female", "na"]),
    })
    .superRefine((v, ctx) => {
        if (v.country !== "IN") return;
        if (!v.stateId) ctx.addIssue({ code: "custom", path: ["stateId"], message: "Select a state" });
        if (!v.districtId) ctx.addIssue({ code: "custom", path: ["districtId"], message: "Select a district" });
    });
export type PersonalDetails = z.infer<typeof personalSchema>;

export const preferencesSchema = z.object({
    language: z.string().min(1, "Select a language"),
    preferredCategories: z.array(z.string()),
});
export type Preferences = z.infer<typeof preferencesSchema>;

export const PASSWORD_RULES = [
    { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
    { label: "One upper-case letter", test: (v: string) => /[A-Z]/.test(v) },
    { label: "One lower-case letter", test: (v: string) => /[a-z]/.test(v) },
    { label: "One number", test: (v: string) => /\d/.test(v) },
    { label: "One symbol", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

export const passwordSchema = z
    .object({
        currentPassword: z.string().min(1, "Enter your current password"),
        newPassword: z.string().refine((v) => PASSWORD_RULES.every((r) => r.test(v)), "Password does not meet all the rules"),
        confirmPassword: z.string().min(1, "Confirm your new password"),
    })
    .superRefine((v, ctx) => {
        if (v.confirmPassword && v.confirmPassword !== v.newPassword) {
            ctx.addIssue({ code: "custom", path: ["confirmPassword"], message: "Passwords do not match" });
        }
        if (v.newPassword && v.newPassword === v.currentPassword) {
            ctx.addIssue({ code: "custom", path: ["newPassword"], message: "New password must be different from the current one" });
        }
    });
export type PasswordChange = z.infer<typeof passwordSchema>;