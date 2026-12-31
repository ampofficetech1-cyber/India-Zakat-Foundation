import { ZakatCalculatorWidget } from "@/components/sections/zakat-calculator/zakat-calculator-widget";
import { ZakatGuidelines } from "@/components/sections/zakat-calculator/zakat-guidelines";
import { ZakatHero } from "@/components/sections/zakat-calculator/zakat-hero";

export const metadata = {
  title: "Zakat Calculator",
  description:
    "Calculate your annual Zakat obligation accurately across gold, silver, cash, investments, property, business, agriculture, and liabilities with IndiaZakat.",
};

export default function ZakatCalculatorPage() {
  return (
    <>
      <ZakatHero />
      <ZakatCalculatorWidget />
      <ZakatGuidelines />
    </>
  );
}
