// portal/src/lib/mock/masters.ts
import type { Option } from "@/types/master";

// Final category list is still open with the client (BRD open point 31)
export const CATEGORIES: Option[] = [
    { value: "1", label: "Education & Scholarship" },
    { value: "2", label: "Healthcare" },
    { value: "3", label: "Livelihood Support" },
    { value: "4", label: "Orphan Support" },
    { value: "5", label: "Nikah" },
    { value: "6", label: "Other Causes" },
];

export const YES_NO: Option[] = [
    { value: "yes", label: "Yes" },
    { value: "no", label: "No" },
];

export const RAISING_FOR: Option[] = [
    { value: "self", label: "Self" },
    { value: "other", label: "Other" },
];

export const GENDERS: Option[] = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
];

export const MARITAL_STATUSES: Option[] = [
    { value: "married", label: "Married" },
    { value: "unmarried", label: "Unmarried" },
];

// Sample data until the masters API is ready
export const STATES: Option[] = [
    { value: "AP", label: "Andhra Pradesh" },
    { value: "DL", label: "Delhi" },
    { value: "KA", label: "Karnataka" },
    { value: "MH", label: "Maharashtra" },
    { value: "TN", label: "Tamil Nadu" },
    { value: "TG", label: "Telangana" },
    { value: "UP", label: "Uttar Pradesh" },
];

export const DISTRICTS: Record<string, Option[]> = {
    AP: [
        { value: "AP-GNT", label: "Guntur" },
        { value: "AP-KNL", label: "Kurnool" },
        { value: "AP-VSP", label: "Visakhapatnam" },
    ],
    DL: [
        { value: "DL-CEN", label: "Central Delhi" },
        { value: "DL-STH", label: "South Delhi" },
    ],
    KA: [
        { value: "KA-BLR", label: "Bengaluru Urban" },
        { value: "KA-GLB", label: "Kalaburagi" },
        { value: "KA-MYS", label: "Mysuru" },
    ],
    MH: [
        { value: "MH-AUR", label: "Chhatrapati Sambhajinagar" },
        { value: "MH-MUM", label: "Mumbai" },
        { value: "MH-PUN", label: "Pune" },
    ],
    TN: [
        { value: "TN-CHN", label: "Chennai" },
        { value: "TN-MDU", label: "Madurai" },
    ],
    TG: [
        { value: "TG-HYD", label: "Hyderabad" },
        { value: "TG-MDL", label: "Medchal–Malkajgiri" },
        { value: "TG-RRD", label: "Ranga Reddy" },
        { value: "TG-NZB", label: "Nizamabad" },
    ],
    UP: [
        { value: "UP-LKO", label: "Lucknow" },
        { value: "UP-ALG", label: "Aligarh" },
    ],
};

export type DocumentRequirement = { id: string; name: string; mandatory: boolean };

// From BRD section 7.4, mapped to the revised category list
export const DOCUMENT_REQUIREMENTS: Record<string, DocumentRequirement[]> = {
    "1": [
        { id: "edu-student-id", name: "Student identity proof", mandatory: true },
        { id: "edu-fee-structure", name: "Latest fee structure", mandatory: true },
        { id: "edu-result", name: "Latest academic result", mandatory: true },
        { id: "edu-guardian-id", name: "Parent / guardian ID (Aadhaar, Voter ID, Passport, DL or PAN)", mandatory: true },
        { id: "edu-ration", name: "Family ration card", mandatory: false },
        { id: "edu-income", name: "Parents' income proof", mandatory: false },
        { id: "edu-masjid-letter", name: "Zakat eligibility letter from local Masjid", mandatory: false },
        { id: "edu-fee-notice", name: "Fee notification", mandatory: false },
        { id: "edu-other-academic", name: "Other academic documents", mandatory: false },
    ],
    "2": [
        { id: "med-estimate", name: "Cost estimate from doctor / hospital", mandatory: true },
        { id: "med-reports", name: "Medical investigation reports", mandatory: true },
        { id: "med-ration", name: "Family ration card", mandatory: false },
        { id: "med-income", name: "Patient's or parents' income proof", mandatory: false },
        { id: "med-guardian-aadhaar", name: "Parent / guardian Aadhaar", mandatory: false },
        { id: "med-other", name: "Other medical documents", mandatory: false },
    ],
    "3": [
        { id: "liv-quotation", name: "Quotation for the livelihood to start, resume or revive", mandatory: true },
        { id: "liv-aadhaar", name: "Aadhaar", mandatory: true },
        { id: "liv-ration", name: "Family ration card", mandatory: false },
        { id: "liv-income", name: "Applicant's or parents' income proof", mandatory: false },
        { id: "liv-certificate", name: "Qualification or experience certificate", mandatory: false },
    ],
    "4": [{ id: "orp-death-cert", name: "Death certificate of parent(s)", mandatory: true }],
    "5": [
        { id: "nik-parent-aadhaar", name: "Parent's Aadhaar card", mandatory: true },
        { id: "nik-zakat-letter", name: "Zakat letter", mandatory: true },
        { id: "nik-wedding-card", name: "Wedding card", mandatory: false },
        { id: "nik-ration", name: "Ration card", mandatory: false },
    ],
    "6": [],
};

export const EDUCATION_NOTES = [
    "Disclose any other scholarship or crowdfunding help already received, including earlier IndiaZakat funds.",
    "For new admissions, upload the admission card and the result or counselling letter.",
    "If income proof is not available, a signed letter from the local Masjid, Madarasa or Shariah Committee is accepted.",
    "Funds are paid directly to the institution or vendor, never to a personal account.",
    "Our team may ask for more documents. Approval is at the discretion of the Operations Team.",
];