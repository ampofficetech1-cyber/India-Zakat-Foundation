// portal/src/lib/validation/raise-cause.schema.ts
import { z } from "zod";
import {
    ABOUT_MIN,
    DOCUMENT_TYPES,
    DOCUMENT_TYPES_LABEL,
    IMAGE_TYPES,
    IMAGE_TYPES_LABEL,
    MAX_FILE_SIZE,
    SUMMARY_MAX,
    TITLE_MAX,
} from "@/constants/raise-cause";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

const stripHtml = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").trim();

const requiredText = (label: string, min = 1) =>
    z
        .string()
        .trim()
        .min(min, min > 1 ? `${label} must be at least ${min} characters` : `${label} is required`);

const mobile = z.string().trim().regex(MOBILE_RE, "Enter a valid 10-digit mobile number");
const requiredEmail = z.string().trim().regex(EMAIL_RE, "Enter a valid email address");
const optionalEmail = z
    .string()
    .trim()
    .refine((v) => v === "" || EMAIL_RE.test(v), "Enter a valid email address");

const mustConfirm = z.boolean().refine((v) => v, "Please confirm to continue");

export function validateFile(file: File, types: string[], typesLabel: string): string | null {
    if (!types.includes(file.type)) return typesLabel;
    if (file.size > MAX_FILE_SIZE) return "File must be 5 MB or smaller";
    return null;
}

const fileField = (label: string, required: boolean, types: string[], typesLabel: string) =>
    z.custom<File | null>().superRefine((file, ctx) => {
        if (!(file instanceof File)) {
            if (required) ctx.addIssue({ code: "custom", message: `${label} is required` });
            return;
        }
        const error = validateFile(file, types, typesLabel);
        if (error) ctx.addIssue({ code: "custom", message: error });
    });

const documentFile = (label: string, required: boolean) => fileField(label, required, DOCUMENT_TYPES, DOCUMENT_TYPES_LABEL);

/* ---------- Tab 1: Basic ---------- */
export const basicSchema = z.object({
    causeImage: fileField("Cause cover image", true, IMAGE_TYPES, IMAGE_TYPES_LABEL),
    causeTitle: z
        .string()
        .trim()
        .min(10, "Title must be at least 10 characters")
        .max(TITLE_MAX, `Title must be ${TITLE_MAX} characters or fewer`),
    causeSummary: z
        .string()
        .trim()
        .min(1, "Summary is required")
        .max(SUMMARY_MAX, `Summary must be ${SUMMARY_MAX} characters or fewer`),
    categoryId: z.string().min(1, "Select a category"),
    goalAmount: z.number({ error: "Enter the amount to be raised" }).positive("Amount must be greater than 0"),
    isZakatEligible: z.enum(["yes", "no"], { error: "Select Yes or No" }),
    endDate: z
        .string()
        .min(1, "Select the last date for donations")
        .refine((d) => new Date(d) > new Date(), "Date must be in the future"),
    aboutCause: z
        .string()
        .refine((html) => stripHtml(html).length >= ABOUT_MIN, `Tell the story in at least ${ABOUT_MIN} characters`),
});
export type BasicDetails = z.infer<typeof basicSchema>;

/* ---------- Tab 2: Beneficiary ---------- */
export const beneficiarySchema = z.object({
    raisingFor: z.enum(["self", "other"], { error: "Select who this cause is for" }),
    isOrphan: z.enum(["yes", "no"], { error: "Select Yes or No" }),
    beneficiaryCount: z
        .number({ error: "Enter the number of beneficiaries" })
        .int("Enter a whole number")
        .min(1, "At least 1 beneficiary"),
    fullName: requiredText("Full name", 3),
    dob: z
        .string()
        .min(1, "Select date of birth")
        .refine((d) => new Date(d) < new Date(), "Date of birth must be in the past"),
    gender: z.enum(["male", "female"], { error: "Select gender" }),
    maritalStatus: z.enum(["married", "unmarried"], { error: "Select marital status" }),
    email: requiredEmail,
    mobile,
    stateId: z.string().min(1, "Select a state"),
    districtId: z.string().min(1, "Select a district"),
    address: requiredText("Address", 10),
    pincode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
    accountHolderName: requiredText("Account holder name", 3),
    accountNumber: z.string().trim().regex(/^\d{9,18}$/, "Enter a valid account number (9 to 18 digits)"),
    bankName: requiredText("Bank name", 2),
    ifscCode: z.string().trim().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Enter a valid 11-character IFSC code"),
    bankProof: documentFile("Bank proof", true),
});
export type BeneficiaryDetails = z.infer<typeof beneficiarySchema>;

/* ---------- Tab 3: References ---------- */
export const referencesSchema = z.object({
    masjidName: requiredText("Masjid name"),
    imamName: requiredText("Imam's name"),
    imamMobile: mobile,
    imamEmail: optionalEmail,
    refName: requiredText("Reference name"),
    refDesignation: requiredText("Designation"),
    refMobile: mobile,
    refEmail: optionalEmail,
});
export type ReferencesDetails = z.infer<typeof referencesSchema>;

/* ---------- Tab 4: Documents (validated in the component, list depends on category) ---------- */
export type DocumentsValues = Record<string, File | null>;

/* ---------- Tab 5: KYC ---------- */
export const kycSchema = z.object({
    aadhaarNumber: z.string().regex(/^\d{12}$/, "Enter a valid 12-digit Aadhaar number"),
    aadhaarFile: documentFile("Aadhaar card", true),
    panNumber: z
        .string()
        .trim()
        .refine((v) => v === "" || /^[A-Z]{5}\d{4}[A-Z]$/.test(v), "Enter a valid PAN, e.g. ABCDE1234F"),
    panFile: documentFile("PAN card", false),
    otherKycFile: documentFile("Document", false),
    consentAadhaar: mustConfirm,
    consentTransfer: mustConfirm,
    consentDeclaration: mustConfirm,
});
export type KycDetails = z.infer<typeof kycSchema>;