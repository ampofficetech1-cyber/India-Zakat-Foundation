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
    { label: "Zakat Principles", href: "/about#zakat-principles" },
    { label: "Zakat Givers", href: "/causes" },
    { label: "Affiliations", href: "/about#affiliations" },
    { label: "Zakat FAQs", href: "/how-it-works#faq" },
    { label: "Volunteer", href: "/contact" },
  ],
};

export const SOCIALS = [
  { label: "Twitter", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
] as const;
