import { Hero } from "@/components/sections/hero";
import { ImpactStats } from "@/components/sections/impact-stats";
import { FeaturedCauses } from "@/components/sections/featured-causes";
import { CategoriesPreview } from "@/components/sections/categories-preview";
import { HowItWorksPreview } from "@/components/sections/how-it-works-preview";
import { SuccessStories } from "@/components/sections/success-stories";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyIndiaZakat } from "@/components/sections/why-indiazakat";
import { Partners } from "@/components/sections/partners";
import { VolunteerCta } from "@/components/sections/volunteer-cta";
import { FaqSection } from "@/components/sections/faq-section";
import { Newsletter } from "@/components/sections/newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactStats />
      <FeaturedCauses />
      <CategoriesPreview />
      <HowItWorksPreview />
      <SuccessStories />
      <Testimonials />
      <WhyIndiaZakat />
      <Partners />
      <VolunteerCta />
      <FaqSection />
      <Newsletter />
    </>
  );
}
