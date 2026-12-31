import { ApprovalSteps } from "@/components/sections/our-process/approval-steps";
import { CategoryDocuments } from "@/components/sections/our-process/category-documents";
import { NgoAndDisclaimers } from "@/components/sections/our-process/ngo-and-disclaimers";
import { ProcessHero } from "@/components/sections/our-process/process-hero";

export const metadata = {
  title: "Our Process",
  description:
    "IndiaZakat.com cause approval workflow, category-wise required documents, NGO cause guidelines, and verification disclaimers.",
};

export default function OurProcessPage() {
  return (
    <>
      <ProcessHero />
      <ApprovalSteps />
      <CategoryDocuments />
      <NgoAndDisclaimers />
    </>
  );
}
