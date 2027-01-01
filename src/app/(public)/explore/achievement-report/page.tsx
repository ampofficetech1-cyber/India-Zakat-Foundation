import { AchievementCta } from "@/components/sections/achievement-report/achievement-cta";
import { AchievementHero } from "@/components/sections/achievement-report/achievement-hero";
import { AchievementViewer } from "@/components/sections/achievement-report/achievement-viewer";

export const metadata = {
  title: "Achievement Report",
  description:
    "Watch IndiaZakat's 6-year impact film and read our annual Achievement Reports from Year 1 through Year 6.",
};

export default function AchievementReportPage() {
  return (
    <>
      <AchievementHero />
      <AchievementViewer />
      <AchievementCta />
    </>
  );
}
