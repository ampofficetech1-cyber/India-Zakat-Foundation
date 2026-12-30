export interface AuditReport {
  id: string;
  tabLabel: string;
  title: string;
  financialYear: string;
  entity: string;
  fileId: string;
}

export function getDrivePreviewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

export function getDriveViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view?usp=drive_link`;
}

export function getDriveDownloadUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}

export const auditIntro = {
  eyebrow: "Audit Reports",
  heroDescription:
    "IndiaZakat.com is India’s first Zakat-based crowdfunding platform which seeks to centralise Zakat donations and bring Zakat Donors & Seekers on a single platform. It is the initiative of Association of Muslim Professionals (AMP), a non-profit organization of professional Muslims working for the welfare of society and the nation through Educational and Economic Empowerment.",
  facts: [
    { label: "Legal Status", value: "Section 8 Company (Non-Profit)" },
    { label: "Registration", value: "Companies Act 2013, MCA" },
    { label: "Filing Cadence", value: "Submitted Annually to Authorities" },
    { label: "Access", value: "Open to All Stakeholders" },
  ],
  overviewParagraphs: [
    "AMP is a Section 8 Company (Non-Profit) registered under the Companies Act 2013, with the Ministry of Corporate Affairs (MCA).",
    "Being a social welfare organisation, AMP considers it a duty to remain accountable to the community and society as a whole. AMP thus believes in transparency in all its activities and clarity in its vision and approach.",
    "These are the extracts of the Audited Reports, available for all our stakeholders — donors, volunteers, beneficiaries, and well-wishers. These are submitted to the compliance authorities every year.",
  ],
  extractNotice:
    "The AMP Audit Report for '23–'24 has already been uploaded. The IndiaZakat extract is currently in the works and will be uploaded as soon as it is ready.",
} as const;

export const auditReports: AuditReport[] = [
  {
    id: "fy-23-24",
    tabLabel: "FY 23–24",
    title: "F.Y. 23–24 Balance Sheet & Auditor’s Report",
    financialYear: "F.Y. 2023–24",
    entity: "AMP Audited Extract",
    fileId: "1pA-PUHFt8R1gSyJZHvOLZunoiwXtUlAa",
  },
  {
    id: "fy-22-23",
    tabLabel: "FY 22–23",
    title: "F.Y. 22–23 Balance Sheet & Auditor’s Report",
    financialYear: "F.Y. 2022–23",
    entity: "IndiaZakat Audited Extract",
    fileId: "1eM3nX7_dz-XCgUmsIrzCySa7Kxic6C1j",
  },
  {
    id: "fy-21-22-amp8",
    tabLabel: "FY 21–22 (AMP 8)",
    title: "IZC Audit Report — AMP Section 8 (2021–2022)",
    financialYear: "F.Y. 2021–22",
    entity: "AMP Section 8",
    fileId: "16x3-dWbzISZwSWCBw3zBVNPUzx-AIV89",
  },
  {
    id: "fy-21-22-trust",
    tabLabel: "FY 21–22 (Trust)",
    title: "IZC Audit Report — Trust (2021–2022)",
    financialYear: "F.Y. 2021–22",
    entity: "Trust",
    fileId: "1An64M6om37gSS7TyPCrprVZFANDyd8Mo",
  },
  {
    id: "fy-20-21",
    tabLabel: "FY 20–21",
    title: "F.Y. 20–21 Balance Sheet & Auditor’s Report",
    financialYear: "F.Y. 2020–21",
    entity: "IndiaZakat Audited Extract",
    fileId: "1GbLgngKcoNHxp7ACauTtb72qfvZFI9tE",
  },
];

export const auditNotes = {
  fullReportPrompt: "Those wishing to check the entire audit report of AMP can do so at:",
  ampWebsiteHref: "https://ampindia.org/audited_financial_reports",
  auditors: [
    {
      name: "Akbar & Associates",
      designation: "Chartered Accountants, Jogeshwari, Mumbai.",
    },
    {
      name: "QSA & Associates",
      designation: "Chartered Accountants, Jogeshwari, Mumbai.",
    },
  ],
} as const;
