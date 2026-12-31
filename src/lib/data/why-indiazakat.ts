export const whyHero = {
  eyebrow: "Why IndiaZakat",
  subtitle: "A Shariah-Compliant Platform for Structured Zakat Distribution.",
  description:
    "IndiaZakat is built on Islamic principles and professional governance. Every donation is reported, every cause is screened, every beneficiary verified, and every rupee is accounted for — combining faith-based obligation with institutional accountability.",
  primaryCta: { label: "Explore Verified Causes", href: "/causes" },
  secondaryCta: { label: "How IndiaZakat Works", href: "/how-it-works" },
  snapshotTitle: "Platform Trust Snapshot",
} as const;

export const whyTrustSnapshot = [
  { value: "0%", label: "Platform Fees", tone: "success" as const },
  { value: "200+", label: "AMP Chapters", tone: "gold" as const },
  { value: "100%", label: "Cause Verification", tone: "success" as const },
  { value: "12A & 80G", label: "Certified", tone: "navy" as const },
] as const;

export const whyVerse = {
  arabic:
    "إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ",
  translation:
    "Zakah expenditures are only for the poor and for the needy and for those employed to collect [zakah] and for bringing hearts together [for Islam] and for freeing captives [or slaves] and for those in debt and for the cause of Allah and for the [stranded] traveler...",
  reference: "Surah At-Tawbah (9:60)",
  footnote:
    "IndiaZakat operates strictly within the Shariah framework. Every beneficiary has to fulfill eligibility, ensuring your Zakat fulfills its sacred purpose.",
} as const;

export const governanceFramework = [
  {
    title: "Document Verification",
    primary:
      "KYC verification is conducted by dynamically assigned Cause Managers to ensure timely, structured, and documented review of every application.",
    secondary: "Field investigations are undertaken where additional scrutiny is required.",
  },
  {
    title: "Reference Check",
    primary:
      "Cause Managers conduct structured confirmation calls with applicants and listed references to validate submitted information.",
    secondary:
      "Where required, clarifications, document resubmissions, or Ulema confirmations are obtained to ensure compliance with Zakat eligibility guidelines.",
  },
  {
    title: "Physical Verification",
    primary:
      "The local AMP network validates beneficiary eligibility through ground-level assessment.",
    secondary:
      "Trained volunteers conduct on-site verification, where necessary, to confirm authenticity and financial need.",
  },
  {
    title: "Controlled Disbursement",
    primary:
      "Funds are disbursed through direct bank transfer to the verified beneficiary account, ensuring transparency and traceability.",
    secondary:
      "Partial disbursements may be facilitated in documented cases of urgency, subject to internal approval protocols.",
  },
] as const;

export const transparencyPillars = [
  {
    title: "Documented Verification Process",
    points: ["3-level verification process", "Verification by trained volunteers"],
  },
  {
    title: "Regular Internal Reviews",
    points: ["Daily & weekly operations team meetings", "Donor interaction & feedback meets"],
  },
  {
    title: "Clear Reporting Mechanisms",
    points: [
      "Report Fundraiser option for donor feedback",
      "Category-wise cause-raiser groups for communication",
    ],
  },
  {
    title: "AMP Supervision & Governance",
    points: ["Advisory Board for time-to-time guidance", "Regular audits from Compliance team"],
  },
] as const;

export const verificationSteps = [
  {
    step: "01",
    title: "Application Submission",
    description:
      "A formal application is submitted along with complete supporting documentation, financial disclosures, and verifiable proof of need.",
  },
  {
    step: "02",
    title: "KYC & Shariah Eligibility Review",
    description:
      "Identity verification (KYC) is conducted, followed by a structured eligibility assessment in accordance with established Shariah principles governing Zakat and charitable disbursement.",
  },
  {
    step: "03",
    title: "Field & Community Validation",
    description:
      "Where required, on-ground verification is conducted through the AMP chapter network to authenticate beneficiary details and confirm factual accuracy.",
  },
  {
    step: "04",
    title: "Approval & Compliance Classification",
    description:
      "Upon successful review, the cause is approved and published on the platform, clearly classified as Zakat-Eligible or Non-Zakat in accordance with Shariah and internal compliance standards.",
  },
] as const;

export const financialModel = {
  paragraphs: [
    "IndiaZakat follows the Fee-sabilillah model. All operational costs including platform maintenance, backend teams, and administrative expenses are borne separately by the Association of Muslim Professionals (AMP).",
    "This ensures that every rupee you contribute goes directly to the beneficiary, with zero deductions. Your trust is not optional; it is fundamental to our operations.",
    "All transactions are digitally recorded for complete auditability; detailed financial reports are available to donors on request.",
  ],
  highlights: [
    "0% Platform Fees",
    "100% Donor Funds Disbursed",
    "Admin Costs Covered by AMP",
    "No Hidden Deductions",
  ],
} as const;

export const securityFeatures = {
  description:
    "Your data and donations are protected by bank-level encryption and secure payment gateways. Our IT infrastructure is professionally maintained and continuously monitored to ensure maximum security and uptime.",
  items: [
    "Encrypted Transactions",
    "Secure Payment Gateway",
    "Professional IT Team Maintained Platform",
    "Continuous Monitoring",
  ],
} as const;

export const complianceCredentials = [
  "Non-Profit Registration",
  "12A Certified",
  "80G Eligible",
  "PAN & Registration Verified",
  "Legal Audit Framework",
  "Regulatory Alignment",
] as const;

export const whyClosingCta = {
  headingLine1: "Zakat is an Obligation.",
  headingLine2: "Trust is a Responsibility.",
  description:
    "IndiaZakat combines faith, compliance, and professional governance so your Zakat fulfills both its spiritual and social purpose. When you give through IndiaZakat, you're not just fulfilling an obligation — you're participating in a system built on integrity and transparency.",
  primaryCta: { label: "Calculate your Zakat Today", href: "/explore/zakat-calculator" },
  secondaryCta: { label: "Explore Active Causes", href: "/causes" },
} as const;
