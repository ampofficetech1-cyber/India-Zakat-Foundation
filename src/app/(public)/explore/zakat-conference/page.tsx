import { AudienceAndSessions } from "@/components/sections/zakat-conference/audience-and-sessions";
import { ConferenceHero } from "@/components/sections/zakat-conference/conference-hero";
import { ImpactAndCta } from "@/components/sections/zakat-conference/impact-and-cta";

export const metadata = {
  title: "International Zakat Conference 2026",
  description:
    "Reclaiming the True Purpose of Zakat & Organizing Zakat for Sustainable Impact — organized by IndiaZakat.com in association with AMP and AMU.",
};

export default function ZakatConferencePage() {
  return (
    <>
      <ConferenceHero />
      <AudienceAndSessions />
      <ImpactAndCta />
    </>
  );
}
