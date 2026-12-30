import { AuditHero } from "@/components/sections/audit-reports/audit-hero";
import { AuditNotes } from "@/components/sections/audit-reports/audit-notes";
import { AuditViewer } from "@/components/sections/audit-reports/audit-viewer";

export const metadata = {
  title: "Audit Reports",
  description:
    "View and download IndiaZakat and AMP audited balance sheets and auditor's reports across financial years — transparent, MCA-registered Section 8 governance.",
};

export default function AuditReportsPage() {
  return (
    <>
      <AuditHero />
      <AuditViewer />
      <AuditNotes />
    </>
  );
}
