import { QuestionsExplorer } from "@/components/sections/questions-on-zakat/questions-explorer";
import { QuestionsHero } from "@/components/sections/questions-on-zakat/questions-hero";

export const metadata = {
  title: "Questions on Zakat",
  description:
    "Explore 108 curated questions and Shariah-compliant answers on Zakat covering Nisab, gold, property, investments, family eligibility, timing, and Zakat al-Fitr.",
};

export default function QuestionsOnZakatPage() {
  return (
    <>
      <QuestionsHero />
      <QuestionsExplorer />
    </>
  );
}
