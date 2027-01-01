export const SITE = {
  name: "IndiaZakat",
  domain: "indiazakat.com",
  tagline: "On the path of self-sustenance.",
  initiative: "An Initiative of Association of Muslim Professionals",
  description:
    "India's Zakat-based crowdfunding platform connecting verified causes with generous givers — Shari'ah compliant, transparent, and 12A/80G compliant.",
  email: "info@indiazakat.com",
  phone: "+91 86575 06906",
  address: "52/58, Halima Manzil, 1st Floor, Room 8 & 9, Opp. H. P. Petrol Pump, Mirza Ghalib Marg (Clare Road), Byculla, Mumbai – 400008",
};

export const MAIN_NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Explore", href: "/causes" },
  { label: "Blogs", href: "/blogs" },
] as const;

export const ABOUT_NAV = [
  {
    label: "Who We Are",
    href: "/about/who-we-are",
    description: "Our mission, journey & Zakat model",
  },
  {
    label: "Why IndiaZakat",
    href: "/about/why-indiazakat",
    description: "Governance, verification & 0% fees",
  },
  {
    label: "Our Process",
    href: "/about/our-process",
    description: "Cause approval workflow & required documents",
  },
  {
    label: "Audit Reports",
    href: "/about/audit-reports",
    description: "Annual balance sheets & auditor reports",
  },
  {
    label: "About Us",
    href: "/about",
    description: "Overview & Zakat Council leadership",
  },
] as const;

export const EXPLORE_NAV = [
  {
    label: "All Causes",
    href: "/causes",
    description: "Browse verified Zakat & Sadaqah causes",
  },
  {
    label: "Zakat Calculator",
    href: "/explore/zakat-calculator",
    description: "Calculate your 2.5% annual obligation",
  },
  {
    label: "Ulema Zakat Helpline",
    href: "/explore/ulema-helpline",
    description: "Free Ramzan guidance from 9 scholars",
  },
  {
    label: "Questions on Zakat",
    href: "/explore/questions-on-zakat",
    description: "108 curated Shariah Q&As & scholarly rulings",
  },
  {
    label: "Articles on Zakat",
    href: "/explore/articles-on-zakat",
    description: "109 curated research papers & Zakat insights",
  },
  {
    label: "Achievement Report",
    href: "/explore/achievement-report",
    description: "6-year impact video & annual achievement PDFs",
  },
  {
    label: "Volunteer with Us",
    href: "/explore/volunteer-with-us",
    description: "Join our volunteer team or IZC internship",
  },
  {
    label: "Zakat Conference 2026",
    href: "/explore/zakat-conference",
    description: "International Zakat Conference with AMP & AMU",
  },
] as const;

export const FOOTER_LINKS = {
  explore: [
    { label: "Terms of Use", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Pricing & Refund Policy", href: "/refund-policy" },
    { label: "Our Policies", href: "/policies" },
  ],
  library: [
    { label: "Zakat Calculator", href: "/explore/zakat-calculator" },
    { label: "Ulema Helpline", href: "/explore/ulema-helpline" },
    { label: "Audit Reports", href: "/about/audit-reports" },
    { label: "Zakat FAQs", href: "/how-it-works#faq" },
    { label: "Volunteer", href: "/explore/volunteer-with-us" },
  ],
};

export const SOCIALS = [
  { label: "Twitter", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
] as const;
