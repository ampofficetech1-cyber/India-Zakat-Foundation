export interface UlemaScholar {
  ext: number;
  name: string;
  location: string;
  institution: string;
  image: string;
  isSilhouette?: boolean;
}

export const helplineInfo = {
  eyebrow: "Free Zakat Consultation · Available During Ramzan",
  title: "Ulema Zakat Helpline",
  subtitle:
    "Speak directly with learned Islamic scholars to clarify your Zakat queries this Ramzan. Guidance rooted in Fiqh, accessible to every Muslim.",
  phoneRaw: "02250333666",
  phoneFormatted: "022-50-333-666",
  telHref: "tel:02250333666",
  hours: "2:00 PM – 4:00 PM (IST)",
  windowLabel: "During Ramzan",
  ramzanLabel: "Zakat Helpline – Ramzan 2026",
  whatsappShareText:
    "Need guidance on Zakat this Ramzan? Call IndiaZakat's FREE Ulema Zakat Helpline at 022-50-333-666 (2:00 PM – 4:00 PM IST) and connect directly with 9 learned scholars (Ext 1–9).",
  stats: [
    { value: "100%", label: "Free Service" },
    { value: "9", label: "Ulema Available" },
    { value: "Ramzan", label: "Special Window" },
  ],
  introParagraphs: [
    "Zakat is one of the five pillars of Islam, yet determining the correct Nisab, eligible recipients, and calculation method can be very confusing. A mistake in Zakat is not merely a financial error — it may carry spiritual consequences.",
    "We are India's first Zakat-based crowdfunding platform, built to connect Zakat givers with verified causes across the community. This Ramzan, we are again pleased to offer a FREE helpline, helmed by eminent Ulema across the country, so that every Muslim can give Zakat with knowledge and confidence.",
    "No appointment needed. No charge. Just call, ask your question, and receive a scholarly answer grounded in authentic Islamic Fiqh and Shariah.",
  ],
} as const;

export const ulemaScholars: UlemaScholar[] = [
  {
    ext: 1,
    name: "Mufti Izaan Iqbal Naeeimi",
    location: "Baramula, Kashmir",
    institution: "Jamia Naeemia, Moradabad",
    image: "/images/ulema/ext-1.jpg",
  },
  {
    ext: 2,
    name: "Maulana Muhammad Mustafa Madni",
    location: "Lucknow, Uttar Pradesh",
    institution: "Madina University, Madina",
    image: "/images/ulema/ext-2.jpg",
  },
  {
    ext: 3,
    name: "Maulana Qazi Khateeb Alam Misbahi",
    location: "Lucknow, Uttar Pradesh",
    institution: "Al Jamiatul Ashrafia, Azamgarh",
    image: "/images/ulema/ext-3.jpg",
    isSilhouette: true,
  },
  {
    ext: 4,
    name: "Mufti Hasan Shabbir Kachba",
    location: "Godhra, Gujarat",
    institution: "Jamia e Islamiyah Taleemuddin",
    image: "/images/ulema/ext-4.jpg",
  },
  {
    ext: 5,
    name: "Mufti Rafeeq Ahmed Kolari Hudawi",
    location: "Mangalore, Karnataka",
    institution: "Darul Huda Islamic University",
    image: "/images/ulema/ext-5.jpg",
  },
  {
    ext: 6,
    name: "Mufti Muhammad Tahir Qasmi",
    location: "Jajpur, Odisha",
    institution: "Darul Uloom Deoband",
    image: "/images/ulema/ext-6.jpg",
  },
  {
    ext: 7,
    name: "Mufti Abdul Basit Qasmi",
    location: "Itawa, Uttar Pradesh",
    institution: "Darul Uloom Deoband",
    image: "/images/ulema/ext-7.jpg",
  },
  {
    ext: 8,
    name: "Allama Arshad Ali Jilani",
    location: "Jabalpur, Madhya Pradesh",
    institution: "Imam Malik University, Dubai",
    image: "/images/ulema/ext-8.jpg",
  },
  {
    ext: 9,
    name: "Mufti Rahmatullah Nadwi",
    location: "Lucknow, Uttar Pradesh",
    institution: "Darul Uloom Nadwatul Ulema",
    image: "/images/ulema/ext-9.jpg",
  },
];

export const helplineSteps = [
  {
    step: "01",
    title: "Dial the Number",
    description:
      "Call our free helpline at 022-50-333-666. Available 2:00 PM – 4:00 PM IST during Ramzan.",
    highlight: "022-50-333-666",
  },
  {
    step: "02",
    title: "Enter Extension",
    description:
      "When prompted, enter the scholar's extension number (Ext 1 through 9) to connect directly.",
    highlight: "Ext 1 to 9",
  },
  {
    step: "03",
    title: "Speak with the Scholar",
    description:
      "Ask your Zakat question directly. Receive guidance rooted in Islamic jurisprudence.",
    highlight: "Direct scholarly guidance",
  },
] as const;

export const helplineIntent = {
  teamNote:
    "We hope you will gain benefit and earn Ajr by disbursing your Zakat with the right information, Insha Allah.",
  teamAttribution: "Ulema Zakat Helpline Team",
  quote:
    "Zakat is the bridge between the wealthy and the needy, prescribed by Allah for the purification of wealth and the hearts of believers.",
  quoteSource: "Al-Quran & Sunnah",
} as const;
