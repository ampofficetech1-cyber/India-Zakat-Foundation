import { GovernanceAndFocus } from "@/components/sections/who-we-are/governance-and-focus";
import { InfrastructureAndModel } from "@/components/sections/who-we-are/infrastructure-and-model";
import { PillarsAndJourney } from "@/components/sections/who-we-are/pillars-and-journey";
import { WhoWeAreHero } from "@/components/sections/who-we-are/who-we-are-hero";

export const metadata = {
  title: "Who We Are",
  description:
    "IndiaZakat is India's 1st Zakat-based crowdfunding platform initiated by AMP — collective Zakat, Shariah compliant, and zero commission.",
};

export default function WhoWeArePage() {
  return (
    <>
      <WhoWeAreHero />
      <PillarsAndJourney />
      <InfrastructureAndModel />
      <GovernanceAndFocus />
    </>
  );
}
