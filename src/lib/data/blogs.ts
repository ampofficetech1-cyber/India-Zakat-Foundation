export interface BlogCategoryOption {
  slug: string;
  label: string;
}

export interface PublicBlogPost {
  id: string;
  slug: string;
  title: string;
  categorySlug: string;
  categoryLabel: string;
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  tags: string[];
}

export const PUBLIC_BLOG_CATEGORIES: BlogCategoryOption[] = [
  { slug: "all", label: "All" },
  {
    slug: "distribution-and-impact",
    label: 'Distribution and Impact (The "Heart" Series)',
  },
  { slug: "education-and-learning", label: "Education & Learning" },
  { slug: "faith-and-spirituality", label: "Faith & Spirituality" },
  { slug: "health-and-wellness", label: "Health & Wellness" },
  {
    slug: "inspiration-and-personal-growth",
    label: "Inspiration & Personal Growth",
  },
  {
    slug: "investments-and-business-assets",
    label: "Investments & Business Assets",
  },
  {
    slug: "professional-and-salaried-class",
    label: "Professional & Salaried Class",
  },
  { slug: "seasonal-and-spiritual", label: "Seasonal & Spiritual" },
  {
    slug: "success-stories-and-case-studies",
    label: "Success Stories & Case Studies",
  },
  { slug: "the-basics-zakat-101", label: "The Basics (Zakat 101)" },
  { slug: "travel-and-lifestyles", label: "Travel & Lifestyles" },
  {
    slug: "women-and-childrens-empowerment",
    label: "Women and Children's Empowerment",
  },
  {
    slug: "women-and-wealth",
    label: 'Women & Wealth (The "Nisa" Series)',
  },
];

export const publicBlogs: PublicBlogPost[] = [
  {
    id: "BL-2001",
    slug: "understanding-nisab-and-zakat-101",
    title: "The Basics of Zakat: Understanding Nisab, Hawl, and Your 2.5% Obligation",
    categorySlug: "the-basics-zakat-101",
    categoryLabel: "The Basics (Zakat 101)",
    excerpt:
      "A clear beginner-friendly guide to how Nisab works in gold and silver, when your lunar Zakat year starts, and which everyday assets are Zakatable.",
    content: [
      "Zakat is the third pillar of Islam and an act of both worship and social solidarity. Every adult Muslim whose net Zakatable wealth remains above the Nisab threshold for one full lunar year (Hawl) is obligated to give 2.5% to eligible recipients.",
      "Nisab is benchmarked to 87.48 grams of gold (7.5 tolas) or 612.36 grams of silver (52.5 tolas). Once your cash, gold, silver, business inventory, and qualifying investments cross that mark, note the Islamic calendar date and calculate annually on the same lunar date.",
      "Personal-use items such as your primary residence, family vehicle, clothing, and household appliances are exempt. Deduct immediate due liabilities, calculate 2.5% of the remaining net wealth, and channel it to verified, deserving beneficiaries.",
    ],
    author: "IndiaZakat Editorial Team",
    authorRole: "Zakat Education Desk",
    publishedAt: "2026-12-18",
    readTime: "4 min read",
    coverImage: "/images/causes/c1.jpg",
    tags: ["zakat 101", "nisab", "hawl", "basics"],
  },
  {
    id: "BL-2002",
    slug: "from-recipient-to-giver-heart-of-collective-zakat",
    title: "From Recipient to Zakat Giver: The Heart of Collective Impact",
    categorySlug: "distribution-and-impact",
    categoryLabel: 'Distribution and Impact (The "Heart" Series)',
    excerpt:
      "Why structured, verified Zakat disbursement transforms families from short-term relief into long-term self-sustenance across India.",
    content: [
      "When Zakat is distributed without verification or structure, it often meets only a single day's need. When pooled thoughtfully and disbursed directly to verified colleges, hospitals, and small livelihood vendors, it changes the trajectory of an entire household.",
      "Through our Heart Series, we examine how direct institutional transfers and zero platform fees ensure every single Rupee reaches its intended cause with full transparency and dignity.",
      "The highest goal of Zakat is not dependency — it is empowerment so that today's Mustahiq (recipient) stands on their own feet and becomes tomorrow's Muzakki (giver).",
    ],
    author: "AMP Impact Desk",
    authorRole: "Community Distribution Team",
    publishedAt: "2026-12-10",
    readTime: "5 min read",
    coverImage: "/images/causes/c2.jpg",
    tags: ["distribution", "impact", "heart series", "transparency"],
  },
  {
    id: "BL-2003",
    slug: "sponsoring-higher-education-through-zakat",
    title: "How One Year of Zakat Scholarship Unlocks Generations of Opportunity",
    categorySlug: "education-and-learning",
    categoryLabel: "Education & Learning",
    excerpt:
      "See how direct school and college fee disbursements keep bright first-generation students in classrooms across India.",
    content: [
      "Countless talented students across India are forced to drop out in their final year of college or professional studies because of a sudden family medical emergency or loss of livelihood.",
      "Paying tuition fees directly to schools and universities through verified Zakat causes preserves a student's dignity while guaranteeing that funds are used strictly for academic continuity.",
      "When one student graduates into a stable profession, they lift not just themselves but younger siblings and aging parents out of vulnerability.",
    ],
    author: "Farhan Shaikh",
    authorRole: "Education Programs Lead",
    publishedAt: "2026-11-28",
    readTime: "4 min read",
    coverImage: "/images/causes/c3.jpg",
    tags: ["education", "scholarships", "students"],
  },
  {
    id: "BL-2004",
    slug: "zakat-on-gold-jewelry-nisa-series",
    title: "Gold Jewelry, Mehr, and Personal Savings: A Zakat Guide for Muslim Women",
    categorySlug: "women-and-wealth",
    categoryLabel: 'Women & Wealth (The "Nisa" Series)',
    excerpt:
      "Practical answers on calculating Zakat on personal jewelry, gifted gold, and independent savings under the Nisa Series.",
    content: [
      "Islam granted women independent financial ownership over fourteen centuries ago. Because a woman's wealth — including jewelry, Mehr, salary, and savings — belongs exclusively to her, her Zakat obligation is calculated independently from her husband's.",
      "To calculate Zakat on gold jewelry, weigh only the pure gold content (excluding stones or gems) at today's local market rate per gram for its carat purity (24K, 22K, or 18K).",
      "If a woman does not have liquid cash on hand to pay her Zakat, her husband or family member may pay it on her behalf with her consent, or she may set aside a small monthly amount through the year.",
    ],
    author: "Dr. Amina Qureshi",
    authorRole: "Islamic Finance Contributor",
    publishedAt: "2026-11-19",
    readTime: "5 min read",
    coverImage: "/images/causes/c4.jpg",
    tags: ["women", "gold", "jewelry", "nisa series"],
  },
  {
    id: "BL-2005",
    slug: "zakat-for-salaried-professionals-pf-and-bonuses",
    title: "Salaried Professionals & Zakat: Handling Monthly Income, PF, and Annual Bonuses",
    categorySlug: "professional-and-salaried-class",
    categoryLabel: "Professional & Salaried Class",
    excerpt:
      "Do you pay Zakat every month on your salary, or once a year? Here is how to account for savings, Provident Fund, and EMIs.",
    content: [
      "One of the most common misconceptions among salaried professionals is that Zakat must be paid on every monthly paycheck. In reality, Zakat is calculated once per lunar year on the net savings remaining in your possession on your Zakat anniversary date.",
      "Money already spent on rent, groceries, school fees, or utilities before your Zakat date is not Zakatable. However, unspent savings, fixed deposits, and bonuses held on your Zakat date are included.",
      "For Provident Fund (PF) balances, scholarly guidance generally distinguishes between accessible balances and locked employer contributions — review our Questions on Zakat library or consult the Ulema Helpline for your specific fund structure.",
    ],
    author: "Imran Siddiqui",
    authorRole: "Chartered Accountant & Volunteer",
    publishedAt: "2026-11-08",
    readTime: "6 min read",
    coverImage: "/images/causes/c5.jpg",
    tags: ["salary", "provident fund", "professionals", "savings"],
  },
  {
    id: "BL-2006",
    slug: "calculating-zakat-on-stocks-mutual-funds-and-inventory",
    title: "Zakat on Business Inventory, Shares, and Shariah-Compliant Investments",
    categorySlug: "investments-and-business-assets",
    categoryLabel: "Investments & Business Assets",
    excerpt:
      "How founders, shopkeepers, and retail investors distinguish between trading stock, fixed business assets, and long-term equity.",
    content: [
      "For business owners, fixed operational assets such as machinery, shop furniture, office laptops, and delivery vehicles are exempt from Zakat. Goods held for sale (inventory), cash in business accounts, and recoverable receivables are Zakatable at current market value.",
      "For stock market investors, short-term trading shares are Zakatable at full market value, while long-term dividend investments are calculated on the Zakatable asset proportion of the underlying company.",
      "Deduct genuine business payables that are currently due, keep clean annual records, and treat your Zakat calculation with the same rigor as a statutory financial audit.",
    ],
    author: "Tariq Merchant",
    authorRole: "Islamic Finance Advisor",
    publishedAt: "2026-10-25",
    readTime: "6 min read",
    coverImage: "/images/causes/c6.jpg",
    tags: ["business", "stocks", "inventory", "investments"],
  },
  {
    id: "BL-2007",
    slug: "medical-emergencies-and-dignified-healthcare-zakat",
    title: "Standing With Families in Crisis: How Verified Medical Zakat Saves Lives",
    categorySlug: "health-and-wellness",
    categoryLabel: "Health & Wellness",
    excerpt:
      "Behind every hospital bill is a family fighting to stay afloat. Learn how doctor-verified estimates and direct hospital transfers protect patients.",
    content: [
      "A single unexpected surgery, dialysis regimen, or pediatric hospitalization can push a low-income family into years of high-interest debt.",
      "Before any medical cause goes live on IndiaZakat, our approvers verify the head doctor's signed cost estimate, hospital bank details on official letterhead, and local Masjid Imam's Tasdeek Nama.",
      "Direct disbursement to the hospital ensures treatment starts without delay while giving donors complete confidence that their Zakat brought immediate relief.",
    ],
    author: "Dr. Salman Ansari",
    authorRole: "Healthcare Advisory Volunteer",
    publishedAt: "2026-10-14",
    readTime: "4 min read",
    coverImage: "/images/causes/c7.jpg",
    tags: ["medical", "healthcare", "verification"],
  },
  {
    id: "BL-2008",
    slug: "purifying-wealth-spiritual-wisdom-of-zakat",
    title: "Purifying the Heart and Wealth: The Spiritual Essence of Giving Zakat",
    categorySlug: "faith-and-spirituality",
    categoryLabel: "Faith & Spirituality",
    excerpt:
      "Linguistically, Zakat means both purification and growth. Reflect on how mindful giving reshapes our relationship with Rizq.",
    content: [
      "In the Qur'an, Zakat is paired again and again with Salah — reminding believers that our connection with Allah is inseparable from our compassion for His creation.",
      "Giving 2.5% does not diminish wealth; it removes greed from the heart, invites Barakah into what remains, and reminds us that we are trustees rather than absolute owners of our sustenance.",
      "Approaching Zakat with humility, gratitude, and care for the recipient's dignity turns an annual calculation into a deeply transformative act of worship.",
    ],
    author: "Maulana Khalid Nadwi",
    authorRole: "Guest Scholar",
    publishedAt: "2026-10-02",
    readTime: "4 min read",
    coverImage: "/images/causes/c8.jpg",
    tags: ["spirituality", "faith", "barakah", "purification"],
  },
  {
    id: "BL-2009",
    slug: "preparing-your-zakat-before-ramzan",
    title: "Why Planning Your Zakat Before Ramzan Multiplies Both Reward and Impact",
    categorySlug: "seasonal-and-spiritual",
    categoryLabel: "Seasonal & Spiritual",
    excerpt:
      "Avoid last-minute calculations during the last ten nights by auditing assets early and supporting year-round community needs.",
    content: [
      "Many Muslims choose to pay their annual Zakat during the blessed month of Ramzan for its multiplied rewards. Yet rushing calculations in the final days often leads to rough estimates rather than thoughtful giving.",
      "Preparing your asset sheet in Sha'ban gives you time to verify Nisab rates, clarify fiqh questions with scholars, and choose high-impact causes across education, medical relief, and livelihoods.",
      "Remember too that Zakat is due on your lunar anniversary date — and needs exist across all twelve months of the year.",
    ],
    author: "IndiaZakat Editorial Team",
    authorRole: "Seasonal Giving Desk",
    publishedAt: "2026-09-20",
    readTime: "4 min read",
    coverImage: "/images/causes/c9.jpg",
    tags: ["ramzan", "planning", "seasonal"],
  },
  {
    id: "BL-2010",
    slug: "empowering-widows-and-children-through-livelihood-support",
    title: "Empowering Widows and Single Mothers Through Micro-Livelihood Grants",
    categorySlug: "women-and-childrens-empowerment",
    categoryLabel: "Women and Children's Empowerment",
    excerpt:
      "How sewing machines, small shops, and verified skill tools help mothers earn with dignity while keeping children in school.",
    content: [
      "When a family loses its primary breadwinner, mothers face the dual challenge of putting food on the table and keeping their children's education uninterrupted.",
      "Targeted livelihood Zakat — such as funding a tailoring unit, home-based food venture, or small neighborhood store via verified vendor quotations — builds recurring monthly income.",
      "Empowering a mother with sustainable tools creates ripple effects that protect her children's health, schooling, and future independence.",
    ],
    author: "Zainab Patel",
    authorRole: "Women's Livelihood Coordinator",
    publishedAt: "2026-09-08",
    readTime: "5 min read",
    coverImage: "/images/causes/c10.jpg",
    tags: ["women empowerment", "children", "livelihood", "widows"],
  },
  {
    id: "BL-2011",
    slug: "case-study-small-shop-revived-after-medical-crisis",
    title: "Case Study: How 112 Donors Helped Rebuild a Family's Livelihood in 18 Days",
    categorySlug: "success-stories-and-case-studies",
    categoryLabel: "Success Stories & Case Studies",
    excerpt:
      "Inside a verified livelihood cause where direct vendor payments helped a father restart his workshop and return to self-reliance.",
    content: [
      "After an extended hospitalization wiped out his savings, a small-town craftsman found himself unable to purchase basic raw materials or pay his children's school dues.",
      "Verified through local AMP volunteers and his neighbourhood Masjid Imam, his livelihood cause went live with transparent vendor quotations. Within 18 days, 112 donors collectively funded 100% of the requirement.",
      "Six months later, his workshop is thriving again — demonstrating how transparent crowdfunding restores dignity faster than debt ever could.",
    ],
    author: "AMP Field Verification Team",
    authorRole: "Success Stories Desk",
    publishedAt: "2026-08-26",
    readTime: "4 min read",
    coverImage: "/images/causes/c11.jpg",
    tags: ["case study", "success story", "livelihood"],
  },
  {
    id: "BL-2012",
    slug: "building-a-generosity-habit-all-year-round",
    title: "Beyond Annual Obligation: Cultivating a Mindset of Intentional Generosity",
    categorySlug: "inspiration-and-personal-growth",
    categoryLabel: "Inspiration & Personal Growth",
    excerpt:
      "Simple weekly habits — from automated Sadaqah jars to volunteering your professional skills — that keep gratitude alive all year.",
    content: [
      "Generosity is a muscle that grows stronger with consistency. While Zakat sets a sacred annual floor of 2.5%, pairing it with small regular acts of Sadaqah and skill-based volunteering deepens empathy.",
      "Involve your children when selecting causes to support — reading verified stories together teaches financial responsibility and compassion far better than lectures alone.",
      "Over time, intentional giving shifts how we measure success: from what we accumulate to how many lives we help steady.",
    ],
    author: "Sanaullah Khan",
    authorRole: "Volunteer Mentor",
    publishedAt: "2026-08-12",
    readTime: "4 min read",
    coverImage: "/images/causes/c12.jpg",
    tags: ["personal growth", "inspiration", "generosity", "habits"],
  },
  {
    id: "BL-2013",
    slug: "mindful-living-and-travel-with-purpose",
    title: "Mindful Lifestyles & Purposeful Travel: Remembering the Ibn al-Sabil",
    categorySlug: "travel-and-lifestyles",
    categoryLabel: "Travel & Lifestyles",
    excerpt:
      "Exploring the Qur'anic category of the stranded traveler and how simplified modern lifestyles free more resources for meaningful charity.",
    content: [
      "Among the eight Qur'anic categories of Zakat recipients is Ibn al-Sabil — the wayfarer or stranded traveler cut off from their resources far from home. It is a timeless reminder that hospitality and care for travelers sit at the heart of Islamic ethics.",
      "In modern life, choosing intentional spending over excess in our everyday routines and travels naturally leaves more room for both obligatory Zakat and voluntary Sadaqah.",
      "Whether visiting a new city or simplifying monthly expenses, mindful living connects personal well-being directly to community upliftment.",
    ],
    author: "Nadia Siddiqui",
    authorRole: "Lifestyle & Community Writer",
    publishedAt: "2026-07-30",
    readTime: "4 min read",
    coverImage: "/images/causes/c1.jpg",
    tags: ["lifestyle", "travel", "ibn al-sabil", "mindful living"],
  },
];

export function getBlogBySlug(slug: string): PublicBlogPost | undefined {
  return publicBlogs.find((post) => post.slug === slug);
}
