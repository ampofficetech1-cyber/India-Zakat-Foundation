import { BlogsCta } from "@/components/sections/blogs/blogs-cta";
import { BlogsExplorer } from "@/components/sections/blogs/blogs-explorer";
import { BlogsHero } from "@/components/sections/blogs/blogs-hero";

export const metadata = {
  title: "Blogs",
  description:
    "Explore IndiaZakat blogs across Zakat 101, distribution impact, education, healthcare, women & wealth, investments, and inspiring community stories.",
};

export default function BlogsPage() {
  return (
    <>
      <BlogsHero />
      <BlogsExplorer />
      <BlogsCta />
    </>
  );
}
