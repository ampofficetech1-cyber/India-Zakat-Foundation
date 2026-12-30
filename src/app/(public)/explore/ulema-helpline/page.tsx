import { HelplineHero } from "@/components/sections/ulema-helpline/helpline-hero";
import { HowToReachAndCta } from "@/components/sections/ulema-helpline/how-to-reach-and-cta";
import { ScholarsPanel } from "@/components/sections/ulema-helpline/scholars-panel";

export const metadata = {
  title: "Ulema Zakat Helpline",
  description:
    "Call IndiaZakat's FREE Ulema Zakat Helpline at 022-50-333-666 (2:00 PM – 4:00 PM IST during Ramzan) to speak directly with 9 learned Islamic scholars.",
};

export default function UlemaHelplinePage() {
  return (
    <>
      <HelplineHero />
      <ScholarsPanel />
      <HowToReachAndCta />
    </>
  );
}
