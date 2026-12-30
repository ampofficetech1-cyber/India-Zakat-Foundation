import { HowItWorksCta } from "@/components/sections/how-it-works/how-it-works-cta";
import { HowItWorksFaq } from "@/components/sections/how-it-works/how-it-works-faq";
import { HowItWorksHero } from "@/components/sections/how-it-works/how-it-works-hero";
import { ProcessAndGuides } from "@/components/sections/how-it-works/process-and-guides";

export const metadata = {
  title: "How It Works",
  description:
    "Learn how IndiaZakat.com works — raising a cause, KYC & Shariah verification, 0% platform fees, withdrawals, 80G tax exemptions, and bank transfer details.",
};

export default function HowItWorksPage() {
  return (
    <>
      <HowItWorksHero />
      <ProcessAndGuides />
      <HowItWorksFaq />
      <HowItWorksCta />
    </>
  );
}
