import { Category } from "@/types";

export const categories: Category[] = [
  {
    name: "Education",
    slug: "education",
    icon: "GraduationCap",
    description: "School fees, books, and uniforms.",
    causeCount: 214,
    accent: "#16734B",
  },
  {
    name: "Healthcare",
    slug: "healthcare",
    icon: "HeartPulse",
    description: "Surgeries and urgent medical care.",
    causeCount: 168,
    accent: "#EF4444",
  },
  {
    name: "Livelihood Support",
    slug: "livelihood-support",
    icon: "Briefcase",
    description: "Tools and capital to earn.",
    causeCount: 96,
    accent: "#3B82F6",
  },
  {
    name: "Relief Fund",
    slug: "relief-fund",
    icon: "LifeBuoy",
    description: "Rapid aid for emergencies.",
    causeCount: 54,
    accent: "#16734B",
  },
  {
    name: "Orphan Support",
    slug: "orphan-support",
    icon: "Users",
    description: "Care and schooling for orphans.",
    causeCount: 141,
    accent: "#14283F",
  },
  {
    name: "Scholarship",
    slug: "scholarship",
    icon: "Award",
    description: "Higher education for deserving students.",
    causeCount: 77,
    accent: "#16734B",
  },
  {
    name: "Women Empowerment",
    slug: "women-empowerment",
    icon: "Sparkles",
    description: "Skill training for self-reliance.",
    causeCount: 63,
    accent: "#EF4444",
  },
  {
    name: "Poverty Alleviation",
    slug: "poverty-alleviation",
    icon: "HandHeart",
    description: "Monthly rations and family essentials.",
    causeCount: 189,
    accent: "#3B82F6",
  },
  {
    name: "Nikah",
    slug: "nikah",
    icon: "Heart",
    description: "Marriage support for families in need.",
    causeCount: 38,
    accent: "#16734B",
  },
  {
    name: "Others",
    slug: "others",
    icon: "MoreHorizontal",
    description: "Verified community welfare causes.",
    causeCount: 22,
    accent: "#475569",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
