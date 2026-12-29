import { FinancialAndCompliance } from "@/components/sections/why-indiazakat/financial-and-compliance";
import { GovernanceAndVerification } from "@/components/sections/why-indiazakat/governance-and-verification";
import { WhyHero } from "@/components/sections/why-indiazakat/why-hero";

export const metadata = {
  title: "Why IndiaZakat",
  description:
    "Faith, governance, and transparency — a Shariah-compliant platform for structured Zakat distribution with 0% platform fees and 100% cause verification.",
};

export default function WhyIndiaZakatPage() {
  return (
    <>
      <WhyHero />
      <GovernanceAndVerification />
      <FinancialAndCompliance />
    </>
  );
}
