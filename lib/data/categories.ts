import { Category } from "@/types";

export const categories: Category[] = [
  {
    name: "Education",
    slug: "education",
    icon: "GraduationCap",
    description: "Full-year sponsorships and school fees for underprivileged students.",
    causeCount: 214,
    accent: "#F6C000",
  },
  {
    name: "Healthcare",
    slug: "healthcare",
    icon: "HeartPulse",
    description: "Surgeries, treatment, and medical emergencies for families who can't afford care.",
    causeCount: 168,
    accent: "#EF4444",
  },
  {
    name: "Livelihood Support",
    slug: "livelihood-support",
    icon: "Briefcase",
    description: "Tools, equipment, and micro-capital to help families earn independently.",
    causeCount: 96,
    accent: "#3B82F6",
  },
  {
    name: "Relief Fund",
    slug: "relief-fund",
    icon: "LifeBuoy",
    description: "Rapid response for floods, fires, and other emergencies.",
    causeCount: 54,
    accent: "#22C55E",
  },
  {
    name: "Orphan Support",
    slug: "orphan-support",
    icon: "Users",
    description: "Long-term care, schooling, and guardianship support for orphaned children.",
    causeCount: 141,
    accent: "#F59E0B",
  },
  {
    name: "Scholarship",
    slug: "scholarship",
    icon: "Award",
    description: "Higher-education scholarships for meritorious students in need.",
    causeCount: 77,
    accent: "#F6C000",
  },
  {
    name: "Women Empowerment",
    slug: "women-empowerment",
    icon: "Sparkles",
    description: "Skill training and self-sustenance programs for women.",
    causeCount: 63,
    accent: "#EF4444",
  },
  {
    name: "Poverty Alleviation",
    slug: "poverty-alleviation",
    icon: "HandHeart",
    description: "Ration, essentials, and direct support for families below the poverty line.",
    causeCount: 189,
    accent: "#3B82F6",
  },
  {
    name: "Nikah",
    slug: "nikah",
    icon: "Heart",
    description: "Marriage support for orphaned and financially unable girls.",
    causeCount: 38,
    accent: "#22C55E",
  },
  {
    name: "Others",
    slug: "others",
    icon: "MoreHorizontal",
    description: "Community and welfare causes outside the categories above.",
    causeCount: 22,
    accent: "#6B7280",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
