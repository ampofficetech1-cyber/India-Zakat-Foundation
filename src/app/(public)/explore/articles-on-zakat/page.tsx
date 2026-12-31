import { ArticlesCta } from "@/components/sections/articles-on-zakat/articles-cta";
import { ArticlesExplorer } from "@/components/sections/articles-on-zakat/articles-explorer";
import { ArticlesHero } from "@/components/sections/articles-on-zakat/articles-hero";

export const metadata = {
  title: "Articles on Zakat",
  description:
    "Explore 109 curated articles, academic papers, and expert insights on Zakat covering poverty alleviation, governance, Islamic fintech, and community impact.",
};

export default function ArticlesOnZakatPage() {
  return (
    <>
      <ArticlesHero />
      <ArticlesExplorer />
      <ArticlesCta />
    </>
  );
}
