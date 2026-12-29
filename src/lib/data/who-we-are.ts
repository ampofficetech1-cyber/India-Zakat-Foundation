import { getCategoryBySlug } from "@/lib/data/categories";
import type { Category } from "@/types";

export const whoWeAreHero = {
  eyebrow: "Collective Zakat · Shariah Compliant · Zero Commission",
  brand: "IndiaZakat",
  title: "India's 1st Zakat-based Crowd-funding Platform",
  description:
    "IndiaZakat is India’s 1st Zakat-based crowdfunding platform started by Association of Muslim Professionals (AMP), with a view to bringing the Zakat Seekers and Zakat Givers on a single digital platform. It mobilizes Zakat, Sadaqah, Fitrah, and other charitable contributions collectively and transparently, channelizing them effectively to support the poor and underprivileged.",
  ctaLabel: "Contribute Zakat",
  ctaHref: "/causes",
  trustBadge: "Since 2020 • 6 Years of Continued Trust",
} as const;

export const whoWeAreMetrics = [
  { value: "45,000+", label: "Beneficiaries Impacted", tone: "success" as const },
  { value: "100,000+", label: "Trusted Donors", tone: "gold" as const },
  { value: "1,300+", label: "No. of Cities Covered", tone: "navy" as const },
  { value: "0%", label: "Commission / Fees", tone: "success" as const },
] as const;

export const whoWeAreVerse = {
  arabic: "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنْفُسِهِمْ",
  translation:
    "Indeed, Allah will not change the condition of a people until they change what is in themselves.",
  reference: "Surah Ar-Ra'd (13:11)",
} as const;

export const whoWeArePillars = [
  {
    title: "Vision",
    description:
      "To create a society where every Muslim fulfills their Zakat obligation with complete transparency and trust. Empowering communities through systematic wealth redistribution and social justice.",
  },
  {
    title: "Mission",
    description:
      'Transform "Zakat Seekers" into "Zakat Givers" through education, skill development, and sustainable support. Creating a dignified pathway from dependency to self-sufficiency through institutional support.',
  },
  {
    title: "Values",
    description:
      "Integrity, Transparency, Compassion, and Accountability in every transaction and interaction. Rooted in Islamic principles, driven by modern governance standards.",
  },
] as const;

export const whoWeAreMilestones = [
  {
    year: "2007",
    title: "AMP Established",
    description:
      "A nationalist, non-sectarian & non-political organization which promotes social welfare, community spirit and knowledge, in our society and the nation.",
    tags: ["Registered", "Audited", "Compliant"],
  },
  {
    year: "2013",
    title: "AMP Zakat Fund Launched",
    description:
      "Dedicated Zakat collection and transparent disbursal mechanism implemented with ground-level verification protocols.",
    tags: ["Dedicated Fund", "Verified Distribution"],
  },
  {
    year: "2020",
    title: "IndiaZakat.com Launched",
    description:
      "Technology-driven collective Zakat management enabling scalable, transparent, and efficient nationwide network.",
    tags: ["Digital Platform", "National Scale"],
  },
] as const;

export const whoWeAreChallenges = [
  {
    title: "Fragmented Local Collection",
    description:
      "Zakat is largely collected and distributed at an individual or local level, without coordination or data sharing. This fragmentation limits scale, creates duplication, and prevents individual growth & empowerment.",
  },
  {
    title: "Unverified Beneficiary Screening",
    description:
      "In the absence of structured verification systems, beneficiary identification often relies on informal references. This increases the risk of errors, duplication, or funds not reaching the most deserving.",
  },
  {
    title: "Lack of Governance Standards",
    description:
      "In India, there are no widely adopted governance frameworks guiding Zakat collection, management, and disbursement. Without defined policies and oversight, consistency and accountability remain weak.",
  },
  {
    title: "Minimal Transparency",
    description:
      "Local Zakat distribution lacks systematic reporting and impact tracking. Donors often have limited visibility into how funds are being used and the outcomes achieved.",
  },
  {
    title: "No National Management",
    description:
      "India does not have a centralized or nationally coordinated Zakat management system. This results in uneven distribution, missed opportunities, and the absence of long-term strategic benefits.",
  },
] as const;

export const whoWeAreDistributionSteps = [
  {
    step: "01",
    title: "Zakat Submission",
    points: [
      "Safe & secure online collection with instant receipt",
      "Multiple payment methods with instant confirmation",
    ],
  },
  {
    step: "02",
    title: "Strict Verification",
    points: [
      "Local AMP network in 200+ cities validates beneficiary eligibility",
      "Ground-level verification by trained volunteers",
    ],
  },
  {
    step: "03",
    title: "Cause Promotion",
    points: [
      "Truthful yet donor-appealing narrative",
      "Promotion on social media profiles & individual references",
    ],
  },
  {
    step: "04",
    title: "Controlled Disbursement",
    points: [
      "0% commission – Full amount to final beneficiary only",
      "As per the cause category, funds are either transferred directly to the bank account or issued by cheque.",
    ],
  },
] as const;

export const whoWeAreGovernance = {
  items: [
    "Shariah & Ulema Compliant",
    "Zero Commission Policy",
    "Transparent Process, Live Updates",
    "Annual Audit Independently Verified",
    "80G Tax Exempt & IT Department Certified",
    "12A Registered under Income Tax Act",
  ],
  statement:
    "IndiaZakat is designed as a digital infrastructure, not just a campaign. Our systems prioritize transparency, compliance, documentation, and institutional accountability to ensure that every contribution fulfills its religious and legal responsibility.",
} as const;

const focusAreaOverrides = [
  {
    slug: "education",
    name: "Education Assistance",
    description: "Knowledge & Skill Development",
  },
  {
    slug: "healthcare",
    name: "Medical & Emergency Support",
    description: "Healthcare Access",
  },
  {
    slug: "livelihood-support",
    name: "Livelihood Restoration",
    description: "Economic Self-Sufficiency",
  },
  {
    slug: "women-empowerment",
    name: "Women Empowerment",
    description: "Helping Women Become Self-Reliant",
  },
  {
    slug: "relief-fund",
    name: "Relief Fund",
    description: "Support during Natural Emergencies",
  },
  {
    slug: "nikah",
    name: "Marriage Assistance",
    description: "Nikah Fund & Support",
  },
] as const;

// Reuse canonical category metadata (icon, accent, causeCount) so CategoryCard works unmodified.
// CategoryCard only renders category.name as display text; doc titles extend CauseCategoryName.
export const whoWeAreFocusAreas: Category[] = focusAreaOverrides.map((item) => {
  const base = getCategoryBySlug(item.slug);
  return {
    slug: item.slug,
    name: item.name as Category["name"],
    description: item.description,
    icon: base?.icon ?? "Heart",
    accent: base?.accent ?? "#16734B",
    causeCount: base?.causeCount ?? 0,
  };
});
