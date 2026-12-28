// portal/src/constants/raise-cause.ts
import { ClipboardList, FileText, HeartHandshake, ShieldCheck, Users, type LucideIcon } from "lucide-react";

export type RaiseCauseStep = { key: string; label: string; icon: LucideIcon };

export const RAISE_CAUSE_STEPS = [
    { key: "basic", label: "Basic", icon: ClipboardList },
    { key: "beneficiary", label: "Beneficiary Details", icon: HeartHandshake },
    { key: "references", label: "References", icon: Users },
    { key: "documents", label: "Documents", icon: FileText },
    { key: "kyc", label: "KYC Details", icon: ShieldCheck },
] as const satisfies readonly RaiseCauseStep[];

export type StepKey = (typeof RAISE_CAUSE_STEPS)[number]["key"];

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
export const IMAGE_TYPES = ["image/jpeg", "image/png"];
export const DOCUMENT_TYPES = [
    "image/jpeg",
    "image/png",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const DOCUMENT_ACCEPT = ".pdf,.doc,.docx,.jpg,.jpeg,.png";
export const IMAGE_TYPES_LABEL = "Only JPG, JPEG or PNG files are allowed";
export const DOCUMENT_TYPES_LABEL = "Only PDF, DOC, DOCX, JPG or PNG files are allowed";
export const OTHERS_DOCUMENT_ID = "others";

export const TITLE_MAX = 100;
export const SUMMARY_MAX = 250;
export const ABOUT_MIN = 50;