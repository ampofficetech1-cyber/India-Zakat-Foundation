export interface ProcessHighlight {
  title: string;
  description: string;
}

export interface ApprovalStep {
  number: string;
  title: string;
  description: string;
}

export interface CategoryDocumentItem {
  label: string;
  mandatory: boolean;
}

export interface CategoryDocumentGroup {
  id: "education" | "medical" | "livelihood" | "marriage" | "rent";
  tabLabel: string;
  title: string;
  documents: CategoryDocumentItem[];
}

export interface NgoRationItem {
  label: string;
  tag?: "Mandatory" | "Preferred" | "Mandatory Post-Disbursal";
}

export const processHeroData = {
  eyebrow: "For Cause Approvers & Applicants",
  titlePrefix: "IndiaZakat",
  titleHighlight: "Approval Process",
  description:
    "Every cause on IndiaZakat.com undergoes strict KYC, Imam Tasdeek Nama, and institutional bank verification before going live — ensuring Zakat reaches genuine, deserving beneficiaries with complete accountability.",
  highlights: [
    {
      title: "9-Step Verification Flow",
      description: "Cause ID check, KYC cross-verification, and direct phone confirmation with institutions.",
    },
    {
      title: "5 Category Checklists",
      description: "Mandatory document rules tailored to Education, Medical, Livelihood, Marriage, and Rent.",
    },
    {
      title: "NGO Vetting & Physical Check",
      description: "Strict eligibility criteria, past ground-work proof, and post-disbursal distribution bills.",
    },
    {
      title: "Direct Institutional Payouts",
      description: "Funds go directly to colleges, hospitals, or vendors — personal accounts are restricted.",
    },
  ] satisfies ProcessHighlight[],
};

export const generalApprovalSteps: ApprovalStep[] = [
  {
    number: "01",
    title: "Verify Cause ID & Category",
    description: "Review the Cause ID and verify the cause category.",
  },
  {
    number: "02",
    title: "Audit Mandatory Documents",
    description: "Check that all mandatory documents specific to the category are uploaded.",
  },
  {
    number: "03",
    title: "Confirm Imam’s Zakat Letter",
    description: "Ensure that the Zakat eligibility letter from the local Masjid Imam is present.",
  },
  {
    number: "04",
    title: "Cross-Check Beneficiary KYC",
    description: "Cross-check beneficiary KYC documents with submitted forms.",
  },
  {
    number: "05",
    title: "Validate Official Bank Letterhead",
    description:
      "Confirm that bank details (of college/hospital/vendor) are on official letterhead and duly signed/stamped.",
  },
  {
    number: "06",
    title: "Direct Institution Verification",
    description:
      "Contact the school or vendor to check the account details and make sure they are correct.",
  },
  {
    number: "07",
    title: "Mark Approved Post-Verification",
    description: "Only upon complete verification should the cause be marked as Approved.",
  },
  {
    number: "08",
    title: "Leadership Sign-Off for Exceptions",
    description:
      "Any exceptions, like paying the beneficiary directly, need approval from AMP leadership.",
  },
  {
    number: "09",
    title: "System Update & Finance Handoff",
    description:
      "After approval, update the system and tell the finance team to process the payment.",
  },
];

export const categoryDocumentGroups: CategoryDocumentGroup[] = [
  {
    id: "education",
    tabLabel: "Education",
    title: "Education Cause",
    documents: [
      { label: "Aadhaar Card and PAN Card", mandatory: true },
      { label: "Ration Card / Family details", mandatory: false },
      { label: "Admission Letter or Bonafide Certificate", mandatory: true },
      { label: "Fee Structure and Pending Fees Letter", mandatory: true },
      { label: "ID Card of School/College", mandatory: false },
      { label: "School/College Bank Details on Letterhead with Sign/Stamp", mandatory: true },
      { label: "Previous Year Marksheet", mandatory: false },
      { label: "Imam's Zakat Eligibility Letter – Tasdeek Nama", mandatory: true },
    ],
  },
  {
    id: "medical",
    tabLabel: "Medical",
    title: "Medical Cause",
    documents: [
      { label: "Aadhaar Card and PAN Card", mandatory: true },
      { label: "Hospital Admission Letter", mandatory: false },
      { label: "Cost Estimate Letter signed by Head Doctor", mandatory: true },
      { label: "Hospital Bank Details on Letterhead with Sign/Stamp", mandatory: true },
      { label: "Medicine Bills", mandatory: true },
      { label: "Imam's Zakat Eligibility Letter – Tasdeek Nama", mandatory: true },
    ],
  },
  {
    id: "livelihood",
    tabLabel: "Livelihood",
    title: "Livelihood Cause",
    documents: [
      { label: "Aadhaar Card and PAN Card", mandatory: true },
      { label: "Ration Card", mandatory: false },
      { label: "Vendor Quotation on Letterhead", mandatory: true },
      { label: "Vendor Bank Details + Name & Contact", mandatory: true },
      { label: "Imam's Zakat Eligibility Letter – Tasdeek Nama", mandatory: true },
    ],
  },
  {
    id: "marriage",
    tabLabel: "Marriage",
    title: "Marriage Cause",
    documents: [
      { label: "Aadhaar Card and PAN Card", mandatory: true },
      { label: "Ration Card", mandatory: false },
      { label: "Aadhaar of Father (mandatory) and Mother", mandatory: true },
      { label: "Marriage Invitation Card", mandatory: true },
      { label: "Imam's Zakat Eligibility Letter – Tasdeek Nama", mandatory: true },
      { label: "Beneficiary's Bank Account Details", mandatory: false },
    ],
  },
  {
    id: "rent",
    tabLabel: "Rent",
    title: "Rent Cause",
    documents: [
      { label: "Aadhaar Card and PAN Card", mandatory: true },
      { label: "Ration Card / Family Register", mandatory: true },
      { label: "Rent Agreement", mandatory: true },
      { label: "House Owner's Aadhaar Card & Bank Details", mandatory: true },
      { label: "Imam's Zakat Eligibility Letter – Tasdeek Nama", mandatory: true },
    ],
  },
];

export const ngoGuidelines = {
  eligibilityCriteria: [
    "NGO must be 1.5 to 2 years old.",
    "Should be recognized or well-known in their locality.",
    "Must submit proof of past ground-level social work (photos, letters, reports).",
    "NGO must be officially registered with valid documents.",
  ],
  rationKitDocuments: [
    { label: "NGO PAN and President’s Aadhaar", tag: "Mandatory" },
    { label: "Vendor Quotation with per kit cost", tag: "Mandatory" },
    { label: "NGO or Vendor Bank Details" },
    { label: "Masjid Letter in NGO’s Favor – Tasdeek Nama" },
    { label: "Beneficiary List with Names, Contacts, Aadhaar Numbers" },
    { label: "NGO Audit Report", tag: "Preferred" },
    { label: "Distribution Pictures, Videos, and Bills", tag: "Mandatory Post-Disbursal" },
  ] satisfies NgoRationItem[],
};

export const processDisclaimers: string[] = [
  "If documents are not submitted after funds are given, future funds will be stopped and the person may be disqualified from future help.",
  "Personal bank accounts are not allowed, except for Nikah (marriage) causes.",
  "For education help, only school or college fees are covered. Hostel, bus, and food fees are not included.",
  "New NGO causes will not be approved unless a physical check is done.",
];
