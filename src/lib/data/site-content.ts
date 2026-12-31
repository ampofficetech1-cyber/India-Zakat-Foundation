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
      "Zakat is generally 2.5% of qualifying wealth held for one lunar year above the nisab threshold. Our free Zakat Calculator under Explore walks you through gold, silver, cash, investments, business assets, and liabilities to estimate your exact due amount.",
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

export const successStories = [
  {
    id: "ss-6",
    title: "Your Generosity Helped Ishtekhar Move Towards Financial Independence",
    image: "/images/success-stories/ishtekhar.jpg",
    amountRaised: "₹1,00,105",
    paragraphs: [
      "Mohd Ishtekhar is a hardworking young man who carries the responsibility of supporting his entire family. With an ageing and ailing father, a mother working as a house help, and two younger sisters still studying, meeting the family's daily needs was a constant struggle.",
      "Ishtekhar relied on odd jobs to earn a living, but the uncertain income made it difficult to provide for his family. He wished to build a more secure future for them and dreamed of purchasing an E-Rickshaw so he could earn a stable and dignified livelihood.",
      "His dream received a helping hand through IndiaZakat.com. Generous donors came together and contributed ₹1,00,105, successfully completing his cause and bringing him closer to his goal.",
      "For Ishtekhar, this support represents an opportunity to move beyond the uncertainty of daily labour and work towards a more dependable source of income. It also brings him closer to his wish of providing his parents and sisters with a more secure future.",
    ],
    closing:
      "Your contributions have helped turn Ishtekhar's hope for a dignified livelihood into a step towards reality. A heartfelt thank you to every donor who believed in his journey.",
  },
  {
    id: "ss-1",
    title: "When Little Zofiya Needed Help, You Stepped Forward",
    image: "/images/success-stories/zofiya.jpg",
    amountRaised: "₹3,00,000",
    paragraphs: [
      "For eight long years, little Zofiya from Thane, Maharashtra, has been unable to walk due to blocked nerves in both her legs. While other children her age play, run and enjoy their childhood, Zofiya has spent her days bedridden, facing pain and immobility.",
      "Her prolonged condition also led to painful bedsores, making her struggle even harder. Her father, who works as an Uber driver, found it difficult to manage her medical expenses while supporting the family.",
      "But when Zofiya needed help, you stepped forward. Through IndiaZakat.com, generous donors came together and contributed ₹3,00,000, successfully completing her cause.",
      "Your generosity has provided much-needed financial support for Zofiya's medical needs and brought relief and hope to her family.",
    ],
    closing:
      "Your Zakat has reminded Zofiya's family that they are not alone in their difficult journey. Thank you for standing with little Zofiya and turning compassion into meaningful support.",
  },
  {
    id: "ss-2",
    title: "Together, We Stood by Sheik Munas in His Fight Against Cancer",
    image: "/images/success-stories/sheik-munas.jpg",
    amountRaised: "₹1,79,472",
    paragraphs: [
      "At just 32, Sheik Munas Rahuman from Chennai was diagnosed with Acute Leukemia, a serious form of blood and bone marrow cancer. As the only earning member of his family, his illness brought immense emotional and financial hardship to his loved ones.",
      "With chemotherapy and continuous medical treatment required, the family faced an extremely difficult time, struggling to manage the cost of his treatment while standing by him in his fight against cancer.",
      "But Munas was not alone. Through IndiaZakat.com, compassionate donors came forward to support him, raising ₹1,79,472 towards his medical treatment.",
      "Your generosity brought much-needed financial relief and gave his family hope and strength during this challenging journey.",
    ],
    closing:
      "Your Zakat became a source of support for Sheik Munas when he needed it most. Thank you for coming together and reminding his family that they are not alone.",
  },
  {
    id: "ss-3",
    title: "An Orphan's Dream of Becoming a Doctor, Made Stronger by Your Support",
    image: "/images/success-stories/fariyal.jpg",
    amountRaised: "₹1,00,000",
    paragraphs: [
      "Fariyal Salman Khan from Lucknow, Uttar Pradesh, is an orphan pursuing her second year of Bachelor of Ayurvedic Medicine and Surgery (BAMS) at I.A.M.S. Despite losing her father, she has remained determined to continue her education and fulfil her dream of becoming a doctor.",
      "However, her family's financial circumstances made it difficult to manage her college fees. Their only source of income comes from tuition classes, which is insufficient to meet her educational expenses. Continuing her medical studies without financial assistance had become a major challenge.",
      "But Fariyal's dream found support through IndiaZakat.com. Generous donors came forward and contributed ₹1,00,000, successfully completing her cause and supporting her second-year education.",
      "For Fariyal, this support is more than financial assistance; it is an opportunity to continue pursuing the profession she dreams of. She hopes to become a doctor one day and use her knowledge to serve those in need.",
    ],
    closing:
      "Behind every dream is a story of determination. Your generosity has helped Fariyal continue writing hers, bringing her one step closer to becoming the doctor she aspires to be.",
  },
  {
    id: "ss-4",
    title: "A Childhood of Courage, A Community of Compassion – Muskan's Story",
    image: "/images/success-stories/muskan.jpg",
    amountRaised: "₹4,04,250",
    paragraphs: [
      "At just 16, Muskan Mubarak Shaikh from Naldurg, Osmanabad, has spent almost her entire life battling Thalassemia Major. Diagnosed when she was only three months old, she has endured regular blood transfusions and medication for over 16 years.",
      "Her doctors recommended a Bone Marrow Transplant (BMT), offering her hope for a healthier future. However, her family struggled to arrange the funds needed for the treatment. Her father, a daily-wage labourer earning a modest income, found it difficult to bear the financial burden.",
      "But Muskan's struggle did not go unnoticed. Through IndiaZakat.com, generous donors came forward and contributed ₹4,04,250, successfully completing her cause.",
      "Your kindness brought hope to Muskan and her family, helping them move one step closer to the treatment she desperately needed.",
    ],
    closing:
      "Your Zakat has shown that when people come together with compassion, they can bring hope to someone else's life. Thank you for standing with Muskan and being part of her journey.",
  },
  {
    id: "ss-5",
    title: "Your Support Kept Kathija's Educational Dreams Alive",
    image: "/images/success-stories/kathija.jpg",
    amountRaised: "₹75,000",
    paragraphs: [
      "P.M. Kathija from Vellore, Tamil Nadu, is a dedicated student pursuing her second year of B.Sc. Medical Laboratory Technology at PRANA Institute of Allied Medical Sciences. She dreams of completing her education and building a career in the healthcare field.",
      "However, coming from a financially struggling family, continuing her studies was becoming difficult. Her father, the sole earning member of the family, struggled to manage household expenses along with her pending college fees of ₹75,000. Despite her determination to succeed, her education was at risk.",
      "Through IndiaZakat.com, generous donors came forward and contributed ₹75,000, successfully completing her cause and helping her continue her educational journey.",
      "For Kathija, this support means more than clearing her college fees; it means being able to pursue the career she has worked hard for. One day, she hopes to use her knowledge and skills to serve others in the healthcare field.",
    ],
    closing:
      "A student's dream can become a reality when a community believes in her potential. Your contributions have helped Kathija take another step towards a future built on education, independence and service.",
  },
  {
    id: "ss-7",
    title: "When Sultana Begum Needed Support, You Stood by Her",
    image: "/images/success-stories/sultana-begum.jpg",
    amountRaised: "₹4,91,681",
    paragraphs: [
      "Sultana Begum Barbhuiya has been battling cancer since 2022. Her journey has been filled with difficult challenges, made even harder by her husband's physical disability, which left the family struggling to manage her medical and hospitalization expenses.",
      "With limited financial resources and an urgent need for continued treatment, the family found themselves in a situation they could not overcome alone.",
      "Through IndiaZakat.com, generous donors came together and contributed ₹4,91,681 towards Sultana's medical treatment. Their kindness brought much-needed financial relief to her family and renewed their hope during this difficult journey.",
      "Her husband expressed his heartfelt gratitude to everyone who supported their family during this difficult time. Your kindness brought them much-needed financial relief and reminded them that they were not alone in this journey.",
    ],
    closing:
      "Behind every contribution was a prayer, an act of kindness and a family receiving support when they needed it most. Sultana's family will always be grateful for the compassion shown by every donor.",
  },
] as const;
