import { FAQ, Partner, SiteStats, TeamMember, Testimonial } from "@/types";
import { getCategoryBySlug } from "@/lib/data/categories";
import type { Category } from "@/types";

export const siteStats: SiteStats = {
  totalCollections: 384217650,
  causesFunded: 11240,
  donationsReceived: 118460,
  members: 37820,
};

export const testimonials: Testimonial[] = [
  {
    id: "tm1",
    name: "Farhana Sheikh",
    role: "Monthly donor since 2023",
    quote:
      "I can see exactly which cause my Zakat went to and get updates on the child's progress. That transparency is why I keep coming back.",
    avatarSeed: "farhana",
    rating: 5,
  },
  {
    id: "tm2",
    name: "Imran Qureshi",
    role: "Corporate CSR partner",
    quote:
      "We route part of our company's CSR budget through IndiaZakat because the verification process is thorough and the reporting is audit-ready.",
    avatarSeed: "imran",
    rating: 5,
  },
  {
    id: "tm3",
    name: "Ayesha Malik",
    role: "First-time donor",
    quote:
      "The checkout took less than a minute and I got a proper 80G receipt by email immediately. Made giving Zakat this year effortless.",
    avatarSeed: "ayesha",
    rating: 5,
  },
  {
    id: "tm4",
    name: "Dr. Salim Ansari",
    role: "Physician & recurring donor",
    quote:
      "The medical cause verification is genuinely rigorous — as a doctor I appreciate that every case comes with real diagnostic documentation.",
    avatarSeed: "salim",
    rating: 5,
  },
];

export const faqs: FAQ[] = [
  {
    id: "f1",
    group: "Zakat Basics",
    question: "How is my Zakat calculated?",
    answer:
      "Zakat is generally 2.5% of qualifying wealth held for one lunar year above the nisab threshold. Our Zakat calculator (available after login) walks you through savings, gold, business assets, and liabilities to estimate your due amount.",
  },
  {
    id: "f2",
    group: "Zakat Basics",
    question: "Can Zakat be given to any cause on the platform?",
    answer:
      "No — causes are tagged either 'Zakat eligible' or 'Sadaqah/general donation'. Our Zakat Council reviews eligibility against the eight categories of Zakat recipients before a cause is tagged.",
  },
  {
    id: "f3",
    group: "Donations",
    question: "Do I get a tax receipt?",
    answer:
      "Yes. IndiaZakat is registered under 12A/80G, and every donation above ₹1 automatically generates a receipt you can download from your dashboard or find in your email.",
  },
  {
    id: "f4",
    group: "Donations",
    question: "Is my payment information secure?",
    answer:
      "All payments are processed through a PCI-DSS compliant gateway. We never store your card or bank details on our servers.",
  },
  {
    id: "f5",
    group: "Trust & Compliance",
    question: "How are causes verified before going live?",
    answer:
      "Every cause passes through field verification, document review by our compliance team, and — for medical cases — a review by our medical panel, before it's published.",
  },
  {
    id: "f6",
    group: "Trust & Compliance",
    question: "What percentage of my donation reaches the cause?",
    answer:
      "100% of your donation to a specific cause is disbursed toward that cause. Platform operations are funded separately through dedicated admin-fund contributions, never deducted from your donation.",
  },
];

export const partners: Partner[] = [
  { id: "p1", name: "Al-Falah Welfare Trust", category: "NGO Partner" },
  { id: "p2", name: "Noor Education Society", category: "NGO Partner" },
  { id: "p3", name: "Sehat Community Clinic", category: "Healthcare Partner" },
  { id: "p4", name: "Umeed Skilling Foundation", category: "NGO Partner" },
  { id: "p5", name: "Rahat Relief Network", category: "Disaster Response" },
  { id: "p6", name: "Bright Future Scholars", category: "Education Partner" },
];

export const team: TeamMember[] = [
  {
    id: "tm-1",
    name: "Zainab Hussain",
    role: "Chairperson",
    bio: "Leads the Zakat Council and sets strategic direction for the platform's compliance framework.",
    avatarSeed: "zainab-lead",
  },
  {
    id: "tm-2",
    name: "Arif Kagalwala",
    role: "Executive Director",
    bio: "Oversees day-to-day operations, NGO partnerships, and field verification standards.",
    avatarSeed: "arif-lead",
  },
  {
    id: "tm-3",
    name: "Sumaiya Vora",
    role: "Head of Programs",
    bio: "Designs and monitors education, healthcare, and livelihood programme structures.",
    avatarSeed: "sumaiya-lead",
  },
  {
    id: "tm-4",
    name: "Rizwan Attari",
    role: "Head of Compliance",
    bio: "Manages 12A/80G compliance, audits, and donor reporting standards.",
    avatarSeed: "rizwan-lead",
  },
];

export const howItWorksSteps = [
  {
    id: "s1",
    title: "Raise a Cause",
    description:
      "NGOs, beneficiaries, or verified individuals submit basic information about the applicant and the cause requiring support.",
  },
  {
    id: "s2",
    title: "Verification & Due Diligence",
    description:
      "Our field and compliance teams verify documents, and medical cases pass through an additional medical panel review.",
  },
  {
    id: "s3",
    title: "Zakat Council Approval",
    description:
      "The Zakat Council confirms eligibility for Zakat funds against the platform's Shari'ah compliance framework.",
  },
  {
    id: "s4",
    title: "Promote & Fund the Cause",
    description:
      "The cause goes live for donors to discover, share, and fund — with real-time progress tracking.",
  },
  {
    id: "s5",
    title: "Fund Disbursement",
    description:
      "Funds are disbursed directly to the institution, hospital, or vendor — never as unverified cash handouts.",
  },
  {
    id: "s6",
    title: "Impact Reporting",
    description:
      "Donors receive updates, photos, and outcome reports as the cause progresses toward its goal.",
  },
];

export const raiseACauseSteps = [
  {
    id: "r1",
    title: "Basic Details",
    description:
      "Add the cause title, summary, category, amount to be raised, Zakat eligibility, end date, and cover image.",
  },
  {
    id: "r2",
    title: "Beneficiary & Bank Details",
    description:
      "Share beneficiary information, address, and the institution, hospital, or vendor bank details with bank proof.",
  },
  {
    id: "r3",
    title: "Masjid & Local References",
    description:
      "Provide your local Masjid and Imam Sahab details along with a community reference for ground verification.",
  },
  {
    id: "r4",
    title: "Category Documents",
    description:
      "Upload category-based mandatory and supporting documents (PDF, DOC, JPG, or PNG up to 5 MB each).",
  },
  {
    id: "r5",
    title: "KYC & Declarations",
    description:
      "Submit beneficiary Aadhaar (and optional PAN), confirm all three verification and transfer consents, and submit.",
  },
];

export const whyIndiaZakat = [
  { icon: "ScrollText", title: "Shari'ah Compliant", description: "Every Zakat-tagged cause is reviewed by our Zakat Council." },
  { icon: "BadgeCheck", title: "Genuine and Verified Causes", description: "Field verification and document review before any cause goes live." },
  { icon: "HandCoins", title: "Full Amount Disbursement", description: "100% of your donation reaches the cause you chose." },
  { icon: "ShieldCheck", title: "Safe and Secure Payment Gateway", description: "PCI-DSS compliant gateway, encrypted end to end." },
  { icon: "FileCheck2", title: "12A/80G Compliance", description: "Instant, valid tax receipts for every donation." },
];

export const homeHowItWorksSteps = [
  {
    id: "h1",
    title: "Raise a Cause",
    description:
      "Give some basic information about the applicant and cause raiser.",
    linkLabel: "Watch the video",
    linkHref: "https://youtu.be/AEkg49c_6fc",
    external: true,
  },
  {
    id: "h2",
    title: "Promote the Cause",
    description:
      "Share the cause with family, friends, and other contacts so funds can pour in. Start promoting your cause.",
  },
  {
    id: "h3",
    title: "Make a Withdrawal",
    description:
      "Simply submit the beneficiary or applicant's bank details and withdraw partial or full funds.",
    linkLabel: "Click here",
    linkHref: "/my-withdrawals",
    external: false,
  },
];

const homeCategoryOverrides = [
  {
    slug: "education",
    name: "Education & Scholarship Support",
    description:
      "Support meritorious but needy students to pursue their dreams. Poor students should not drop out of education because of weak financial condition.",
  },
  {
    slug: "healthcare",
    name: "Medical Treatment",
    description:
      "Support needy patients for life-threatening illnesses, conditions, or diseases. No one should suffer gravely for lack of financial support in their medical treatment.",
  },
  {
    slug: "livelihood-support",
    name: "Livelihood Support",
    description:
      "Support individuals (preferably women and elderly people) with initial capital to start a small source of livelihood for themselves, mainly focusing on people from rural areas.",
  },
  {
    slug: "relief-fund",
    name: "Disaster Relief",
    description:
      "Support those affected by natural calamities who have lost their near ones, homes, or livelihoods. Help them return to normal life through rehabilitation.",
  },
  {
    slug: "orphan-support",
    name: "Orphan Support",
    description:
      "Support the educational and other expenses of needy orphan children so the child is not deprived of even the basic needs for want of a guardian.",
  },
] as const;

export const homeCategories: Category[] = homeCategoryOverrides.map((item) => {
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
