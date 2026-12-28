import { Cause } from "@/types";

export const causes: Cause[] = [
  {
    id: "c1",
    slug: "sponsor-zainabs-full-year-education",
    title: "Sponsor Zainab's Full-Year School Education",
    category: "Education",
    coverImage: "/images/causes/c1.jpg",
    gallery: ["/images/causes/c1.jpg", "/images/causes/c1.jpg", "/images/causes/c1.jpg"],
    verified: true,
    featured: true,
    raised: 215000,
    goal: 250000,
    daysLeft: 42,
    location: "Mumbai, Maharashtra",
    beneficiary: "Zainab, age 11",
    summary:
      "Zainab lost her father last year. Her mother works as domestic help and cannot cover school fees, books, and uniforms for the coming year.",
    story: [
      "Zainab is in the 6th grade and has consistently ranked among the top three students in her class. After her father's passing, her mother took up additional cleaning work across three households to keep the family afloat, but school fees remain out of reach.",
      "Your Zakat contribution covers Zainab's full academic year — tuition, textbooks, a uniform, and transport — through a verified local school partner in Mumbai.",
      "IndiaZakat's field team visits the school each term to confirm attendance and performance before releasing the next tranche of funds.",
    ],
    timeline: [
      { id: "t1", label: "Cause verified by field team", date: "2026-04-02", done: true },
      { id: "t2", label: "First tranche disbursed to school", date: "2026-04-18", done: true },
      { id: "t3", label: "Mid-year progress report", date: "2026-08-10", done: false },
      { id: "t4", label: "Full year fees settled", date: "2027-02-01", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-06-20",
        title: "Zainab topped her mid-term exams",
        body: "Zainab scored 92% in her mid-term assessments and was recognised in her school assembly. Thank you for making this possible.",
      },
      {
        id: "u2",
        date: "2026-04-18",
        title: "First term fees paid",
        body: "The first tranche was disbursed directly to the school administration. Receipts are available on request.",
      },
    ],
    documents: [
      { id: "d1", label: "School admission letter", kind: "Verification" },
      { id: "d2", label: "Fee structure", kind: "Financial" },
      { id: "d3", label: "Guardian ID proof", kind: "Identity" },
    ],
    donations: [
      { id: "dn1", donorName: "Fatima R.", amount: 5000, date: "2026-07-14", message: "May Allah reward you, Zainab." },
      { id: "dn2", donorName: "Anonymous", amount: 2500, date: "2026-07-12", anonymous: true },
      { id: "dn3", donorName: "Imran S.", amount: 10000, date: "2026-07-05" },
      { id: "dn4", donorName: "Sana K.", amount: 1000, date: "2026-07-01", message: "For a brighter future." },
    ],
    fundingHistory: [
      { label: "Wk 1", amount: 32000 },
      { label: "Wk 2", amount: 71000 },
      { label: "Wk 3", amount: 118000 },
      { label: "Wk 4", amount: 156000 },
      { label: "Wk 5", amount: 189000 },
      { label: "Wk 6", amount: 215000 },
    ],
    tags: ["Zakat", "Education", "Girl Child"],
  },
  {
    id: "c2",
    slug: "ramzan-ration-kits-200-families",
    title: "Ramzan Ration Kits for 200 Families",
    category: "Relief Fund",
    coverImage: "/images/causes/c2.jpg",
    gallery: ["/images/causes/c2.jpg", "/images/causes/c2.jpg", "/images/causes/c2.jpg"],
    verified: true,
    featured: true,
    urgent: true,
    raised: 298000,
    goal: 400000,
    daysLeft: 12,
    location: "Hyderabad, Telangana",
    beneficiary: "200 families in the Old City",
    summary:
      "Essential ration kits — flour, rice, oil, dates, and lentils — for 200 daily-wage families during Ramzan.",
    story: [
      "Each kit is built to last a family of five for two to three weeks and is distributed through a local welfare partner with door-to-door verification.",
      "Priority is given to households with no earning adult, widows, and families supporting a member with a disability.",
    ],
    timeline: [
      { id: "t1", label: "Beneficiary list verified", date: "2026-06-01", done: true },
      { id: "t2", label: "First 100 kits distributed", date: "2026-06-15", done: true },
      { id: "t3", label: "Remaining kits distributed", date: "2026-07-25", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-06-16",
        title: "100 kits delivered",
        body: "Half of the target kits have reached families across four neighbourhoods. Photos and signed receipts are on file.",
      },
    ],
    documents: [
      { id: "d1", label: "Beneficiary verification list", kind: "Verification" },
      { id: "d2", label: "Vendor quotation", kind: "Financial" },
    ],
    donations: [
      { id: "dn1", donorName: "Ahmed T.", amount: 15000, date: "2026-07-15" },
      { id: "dn2", donorName: "Anonymous", amount: 5000, date: "2026-07-13", anonymous: true },
      { id: "dn3", donorName: "Naaz P.", amount: 3000, date: "2026-07-10" },
    ],
    fundingHistory: [
      { label: "Wk 1", amount: 61000 },
      { label: "Wk 2", amount: 142000 },
      { label: "Wk 3", amount: 231000 },
      { label: "Wk 4", amount: 298000 },
    ],
    tags: ["Ramzan", "Ration", "Emergency"],
  },
  {
    id: "c3",
    slug: "mission-12000-orphan-education",
    title: "Mission 12,000: Orphan Education Sponsorship",
    category: "Orphan Support",
    coverImage: "/images/causes/c3.jpg",
    gallery: ["/images/causes/c3.jpg", "/images/causes/c3.jpg", "/images/causes/c3.jpg"],
    verified: true,
    featured: true,
    raised: 16490000,
    goal: 24000000,
    daysLeft: 75,
    location: "Mumbai, Maharashtra",
    beneficiary: "12,000 orphaned children nationwide",
    summary:
      "A yearly sponsorship of ₹10,000 covers one orphaned child's full education for a year — this is our largest-scale programme.",
    story: [
      "For twelve years, this programme has supported orphaned and poor children through structured, monitored education sponsorships.",
      "Every sponsored child is tracked through a case file: enrolment proof, attendance, and an annual report shared with the sponsoring donor.",
    ],
    timeline: [
      { id: "t1", label: "Enrolment drive completed", date: "2026-05-01", done: true },
      { id: "t2", label: "6,000 children sponsored", date: "2026-06-20", done: true },
      { id: "t3", label: "9,000 children sponsored", date: "2026-07-10", done: true },
      { id: "t4", label: "12,000 target", date: "2026-09-30", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-07-10",
        title: "9,000 children now sponsored",
        body: "We've crossed 9,000 sponsorships this cycle — 3,000 to go before the academic year begins.",
      },
    ],
    documents: [
      { id: "d1", label: "Programme audit report", kind: "Financial" },
      { id: "d2", label: "Partner school MOUs", kind: "Verification" },
    ],
    donations: [
      { id: "dn1", donorName: "Yusuf M.", amount: 50000, date: "2026-07-15" },
      { id: "dn2", donorName: "Anonymous", amount: 10000, date: "2026-07-14", anonymous: true },
      { id: "dn3", donorName: "Ayesha B.", amount: 10000, date: "2026-07-13" },
      { id: "dn4", donorName: "Kareem F.", amount: 20000, date: "2026-07-11" },
    ],
    fundingHistory: [
      { label: "Apr", amount: 3200000 },
      { label: "May", amount: 7400000 },
      { label: "Jun", amount: 12100000 },
      { label: "Jul", amount: 16490000 },
    ],
    tags: ["Zakat", "Orphans", "Flagship"],
  },
  {
    id: "c4",
    slug: "emergency-dialysis-support-yusuf",
    title: "Emergency Dialysis Support for Yusuf",
    category: "Healthcare",
    coverImage: "/images/causes/c4.jpg",
    gallery: ["/images/causes/c4.jpg", "/images/causes/c4.jpg", "/images/causes/c4.jpg"],
    verified: true,
    urgent: true,
    raised: 184000,
    goal: 350000,
    daysLeft: 9,
    location: "Lucknow, Uttar Pradesh",
    beneficiary: "Yusuf, age 34",
    summary:
      "Yusuf requires thrice-weekly dialysis after kidney failure. His family has exhausted savings covering three months of treatment.",
    story: [
      "Yusuf was the sole earner for his household of five before his diagnosis. He is currently on the transplant waiting list, and dialysis is required to keep him stable until a match is found.",
      "Funds raised go directly to the empanelled hospital's billing department — IndiaZakat does not disburse cash directly to beneficiaries for medical causes.",
    ],
    timeline: [
      { id: "t1", label: "Medical case verified", date: "2026-06-10", done: true },
      { id: "t2", label: "Hospital empanelled for direct billing", date: "2026-06-14", done: true },
      { id: "t3", label: "3 months of dialysis funded", date: "2026-09-14", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-07-01",
        title: "One month of dialysis covered",
        body: "The first month of thrice-weekly sessions has been paid directly to the hospital.",
      },
    ],
    documents: [
      { id: "d1", label: "Nephrologist's diagnosis report", kind: "Medical" },
      { id: "d2", label: "Hospital cost estimate", kind: "Financial" },
      { id: "d3", label: "Patient ID proof", kind: "Identity" },
    ],
    donations: [
      { id: "dn1", donorName: "Anonymous", amount: 25000, date: "2026-07-16", anonymous: true },
      { id: "dn2", donorName: "Zara N.", amount: 5000, date: "2026-07-15" },
      { id: "dn3", donorName: "Bilal H.", amount: 15000, date: "2026-07-12" },
    ],
    fundingHistory: [
      { label: "Wk 1", amount: 42000 },
      { label: "Wk 2", amount: 98000 },
      { label: "Wk 3", amount: 151000 },
      { label: "Wk 4", amount: 184000 },
    ],
    tags: ["Medical Emergency", "Dialysis"],
  },
  {
    id: "c5",
    slug: "sewing-machines-widowed-mothers",
    title: "Sewing Machines for Widowed Mothers",
    category: "Livelihood Support",
    coverImage: "/images/causes/c5.jpg",
    gallery: ["/images/causes/c5.jpg", "/images/causes/c5.jpg", "/images/causes/c5.jpg"],
    verified: true,
    raised: 138000,
    goal: 180000,
    daysLeft: 30,
    location: "Bhopal, Madhya Pradesh",
    beneficiary: "18 widowed mothers",
    summary:
      "Each ₹10,000 provides one widow with a sewing machine, a starter fabric kit, and a two-week tailoring refresher course.",
    story: [
      "Rather than one-time cash aid, this programme is designed for lasting income — recipients are connected to a local tailoring cooperative that sources them steady stitching work.",
      "18 women have already completed the refresher training and are on the waitlist for machines as funds are confirmed.",
    ],
    timeline: [
      { id: "t1", label: "Cooperative partnership signed", date: "2026-05-20", done: true },
      { id: "t2", label: "12 machines distributed", date: "2026-07-01", done: true },
      { id: "t3", label: "18 machines distributed", date: "2026-08-15", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-07-02",
        title: "12 machines distributed",
        body: "Twelve women have received their machines and started their first paid stitching orders through the cooperative.",
      },
    ],
    documents: [
      { id: "d1", label: "Beneficiary list", kind: "Verification" },
      { id: "d2", label: "Vendor invoice", kind: "Financial" },
    ],
    donations: [
      { id: "dn1", donorName: "Rukhsar A.", amount: 10000, date: "2026-07-09" },
      { id: "dn2", donorName: "Anonymous", amount: 2000, date: "2026-07-04", anonymous: true },
    ],
    fundingHistory: [
      { label: "Wk 1", amount: 28000 },
      { label: "Wk 2", amount: 61000 },
      { label: "Wk 3", amount: 102000 },
      { label: "Wk 4", amount: 138000 },
    ],
    tags: ["Livelihood", "Widows", "Self-sustenance"],
  },
  {
    id: "c6",
    slug: "nikah-fund-orphan-girls",
    title: "Nikah Fund: Marriage Support for Orphan Girls",
    category: "Nikah",
    coverImage: "/images/causes/c6.jpg",
    gallery: ["/images/causes/c6.jpg", "/images/causes/c6.jpg"],
    verified: true,
    raised: 412000,
    goal: 600000,
    daysLeft: 55,
    location: "Delhi",
    beneficiary: "6 orphaned girls",
    summary:
      "Covers essential nikah expenses — mehr contribution, basic household items, and ceremony costs — for orphaned girls with no family support.",
    story: [
      "This fund follows a strict simplicity guideline in line with Shari'ah — no extravagant spending is funded, only the essentials a young woman needs to begin her married life with dignity.",
      "Each case is reviewed by IndiaZakat's Zakat Council before approval.",
    ],
    timeline: [
      { id: "t1", label: "Council approval for 6 cases", date: "2026-05-10", done: true },
      { id: "t2", label: "3 nikah ceremonies supported", date: "2026-06-30", done: true },
      { id: "t3", label: "Remaining 3 ceremonies", date: "2026-09-30", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-07-01",
        title: "Three ceremonies completed",
        body: "Three of the six cases have been fully supported this quarter.",
      },
    ],
    documents: [
      { id: "d1", label: "Zakat Council approval", kind: "Verification" },
      { id: "d2", label: "Guardian affidavit", kind: "Identity" },
    ],
    donations: [
      { id: "dn1", donorName: "Anonymous", amount: 21000, date: "2026-07-11", anonymous: true },
      { id: "dn2", donorName: "Farhan Z.", amount: 11000, date: "2026-07-06" },
    ],
    fundingHistory: [
      { label: "Wk 1", amount: 90000 },
      { label: "Wk 2", amount: 210000 },
      { label: "Wk 3", amount: 340000 },
      { label: "Wk 4", amount: 412000 },
    ],
    tags: ["Nikah", "Zakat", "Orphan Girls"],
  },
  {
    id: "c7",
    slug: "skill-training-center-young-women",
    title: "Skill Training Center for Young Women",
    category: "Women Empowerment",
    coverImage: "/images/causes/c7.jpg",
    gallery: ["/images/causes/c7.jpg", "/images/causes/c7.jpg", "/images/causes/c7.jpg"],
    verified: true,
    raised: 512000,
    goal: 900000,
    daysLeft: 60,
    location: "Bengaluru, Karnataka",
    beneficiary: "60 young women per cohort",
    summary:
      "Funds a 12-week digital skills and tailoring training center running two cohorts of 30 women each year.",
    story: [
      "The center offers basic computer literacy, spoken English, and tailoring tracks, with placement support at the end of each cohort.",
      "The first cohort of 28 women graduated in June, with 19 already placed in paid roles or self-employed.",
    ],
    timeline: [
      { id: "t1", label: "Center space secured", date: "2026-03-15", done: true },
      { id: "t2", label: "Cohort 1 graduated (28 women)", date: "2026-06-25", done: true },
      { id: "t3", label: "Cohort 2 begins", date: "2026-08-01", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-06-26",
        title: "First cohort graduates",
        body: "28 women completed the programme; 19 have already secured employment or started micro-enterprises.",
      },
    ],
    documents: [
      { id: "d1", label: "Center registration", kind: "Verification" },
      { id: "d2", label: "Curriculum & budget", kind: "Financial" },
    ],
    donations: [
      { id: "dn1", donorName: "Nadia Q.", amount: 25000, date: "2026-07-08" },
      { id: "dn2", donorName: "Anonymous", amount: 8000, date: "2026-07-02", anonymous: true },
    ],
    fundingHistory: [
      { label: "Apr", amount: 120000 },
      { label: "May", amount: 260000 },
      { label: "Jun", amount: 410000 },
      { label: "Jul", amount: 512000 },
    ],
    tags: ["Women Empowerment", "Skilling"],
  },
  {
    id: "c8",
    slug: "cardiac-surgery-ayaan",
    title: "Cardiac Surgery for 6-Year-Old Ayaan",
    category: "Healthcare",
    coverImage: "/images/causes/c8.jpg",
    gallery: ["/images/causes/c8.jpg", "/images/causes/c8.jpg"],
    verified: true,
    featured: true,
    urgent: true,
    raised: 612000,
    goal: 850000,
    daysLeft: 18,
    location: "Chennai, Tamil Nadu",
    beneficiary: "Ayaan, age 6",
    summary:
      "Ayaan was born with a congenital heart defect and needs corrective surgery before it becomes inoperable.",
    story: [
      "His parents run a small tea stall and could not afford the cardiologist's recommended surgery date. IndiaZakat's medical panel verified the case and empanelled the operating hospital.",
      "Surgery is scheduled once 100% of funds are secured, with all payments made directly to the hospital.",
    ],
    timeline: [
      { id: "t1", label: "Medical panel review", date: "2026-06-05", done: true },
      { id: "t2", label: "Hospital pre-admission cleared", date: "2026-06-20", done: true },
      { id: "t3", label: "Surgery date", date: "2026-08-05", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-07-10",
        title: "72% funded",
        body: "We're close to the target — the hospital has provisionally reserved a surgery slot for early August.",
      },
    ],
    documents: [
      { id: "d1", label: "Cardiologist report", kind: "Medical" },
      { id: "d2", label: "Hospital cost estimate", kind: "Financial" },
      { id: "d3", label: "Birth certificate", kind: "Identity" },
    ],
    donations: [
      { id: "dn1", donorName: "Anonymous", amount: 50000, date: "2026-07-16", anonymous: true },
      { id: "dn2", donorName: "Salma I.", amount: 15000, date: "2026-07-15" },
      { id: "dn3", donorName: "Tariq W.", amount: 25000, date: "2026-07-13" },
    ],
    fundingHistory: [
      { label: "Wk 1", amount: 110000 },
      { label: "Wk 2", amount: 280000 },
      { label: "Wk 3", amount: 460000 },
      { label: "Wk 4", amount: 612000 },
    ],
    tags: ["Medical Emergency", "Child Health"],
  },
  {
    id: "c9",
    slug: "scholarship-fund-engineering-medical",
    title: "Scholarship Fund: Engineering & Medical Aspirants",
    category: "Scholarship",
    coverImage: "/images/causes/c9.jpg",
    gallery: ["/images/causes/c9.jpg", "/images/causes/c9.jpg"],
    verified: true,
    raised: 890000,
    goal: 1500000,
    daysLeft: 48,
    location: "Pune, Maharashtra",
    beneficiary: "24 first-year students",
    summary:
      "Merit-cum-means scholarships for students who cleared engineering or medical entrance exams but can't afford admission fees.",
    story: [
      "Each scholarship covers tuition for the first year, with renewal contingent on maintaining a minimum academic standard.",
      "This year's cohort includes 14 engineering and 10 medical entrants across five states.",
    ],
    timeline: [
      { id: "t1", label: "Entrance results verified", date: "2026-06-01", done: true },
      { id: "t2", label: "14 engineering seats funded", date: "2026-06-28", done: true },
      { id: "t3", label: "10 medical seats funded", date: "2026-08-20", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-06-29",
        title: "Engineering cohort fully funded",
        body: "All 14 engineering scholarships have been disbursed directly to the respective institutions.",
      },
    ],
    documents: [
      { id: "d1", label: "Entrance exam scorecards", kind: "Verification" },
      { id: "d2", label: "Institution fee structure", kind: "Financial" },
    ],
    donations: [
      { id: "dn1", donorName: "Anonymous", amount: 30000, date: "2026-07-14", anonymous: true },
      { id: "dn2", donorName: "Waseem D.", amount: 20000, date: "2026-07-09" },
    ],
    fundingHistory: [
      { label: "Apr", amount: 210000 },
      { label: "May", amount: 480000 },
      { label: "Jun", amount: 710000 },
      { label: "Jul", amount: 890000 },
    ],
    tags: ["Scholarship", "Higher Education"],
  },
  {
    id: "c10",
    slug: "flood-relief-assam-emergency",
    title: "Flood Relief: Assam Emergency Response",
    category: "Relief Fund",
    coverImage: "/images/causes/c10.jpg",
    gallery: ["/images/causes/c10.jpg", "/images/causes/c10.jpg", "/images/causes/c10.jpg"],
    verified: true,
    urgent: true,
    raised: 724000,
    goal: 1000000,
    daysLeft: 15,
    location: "Guwahati, Assam",
    beneficiary: "450+ displaced families",
    summary:
      "Emergency shelter kits, clean drinking water, and essential medicine for families displaced by seasonal flooding.",
    story: [
      "IndiaZakat's rapid-response partner on the ground is currently running distribution camps across three affected districts.",
      "Funds are being deployed in real time — every batch of kits is photographed and logged before dispatch.",
    ],
    timeline: [
      { id: "t1", label: "Emergency response activated", date: "2026-07-01", done: true },
      { id: "t2", label: "250 families reached", date: "2026-07-10", done: true },
      { id: "t3", label: "450+ families target", date: "2026-07-30", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-07-11",
        title: "250 families reached so far",
        body: "Distribution camps are active in Kamrup and Barpeta districts, with a third camp opening this week.",
      },
    ],
    documents: [
      { id: "d1", label: "District administration NOC", kind: "Verification" },
      { id: "d2", label: "Relief kit costing", kind: "Financial" },
    ],
    donations: [
      { id: "dn1", donorName: "Anonymous", amount: 40000, date: "2026-07-16", anonymous: true },
      { id: "dn2", donorName: "Hina L.", amount: 10000, date: "2026-07-15" },
    ],
    fundingHistory: [
      { label: "Wk 1", amount: 180000 },
      { label: "Wk 2", amount: 420000 },
      { label: "Wk 3", amount: 724000 },
    ],
    tags: ["Disaster Relief", "Emergency"],
  },
  {
    id: "c11",
    slug: "livelihood-kits-daily-wage-workers",
    title: "Livelihood Kits for Daily Wage Workers",
    category: "Poverty Alleviation",
    coverImage: "/images/causes/c11.jpg",
    gallery: ["/images/causes/c11.jpg", "/images/causes/c11.jpg"],
    verified: true,
    raised: 96000,
    goal: 220000,
    daysLeft: 40,
    location: "Kolkata, West Bengal",
    beneficiary: "40 daily-wage families",
    summary:
      "Handcart, tool, or vending-kit support for daily-wage workers to restart or stabilise their income.",
    story: [
      "Each kit is tailored to the recipient's trade — a fruit vendor might receive a handcart and initial stock, while a mason may receive a basic toolkit.",
      "Recipients are selected in partnership with a local community welfare committee.",
    ],
    timeline: [
      { id: "t1", label: "Committee shortlisting complete", date: "2026-06-15", done: true },
      { id: "t2", label: "15 kits distributed", date: "2026-07-05", done: true },
      { id: "t3", label: "40 kits distributed", date: "2026-08-25", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-07-06",
        title: "15 kits distributed",
        body: "The first batch of vending and tool kits has reached families across two neighbourhoods.",
      },
    ],
    documents: [
      { id: "d1", label: "Committee shortlist", kind: "Verification" },
      { id: "d2", label: "Kit costing sheet", kind: "Financial" },
    ],
    donations: [
      { id: "dn1", donorName: "Anonymous", amount: 5000, date: "2026-07-12", anonymous: true },
      { id: "dn2", donorName: "Kabir E.", amount: 3000, date: "2026-07-07" },
    ],
    fundingHistory: [
      { label: "Wk 1", amount: 21000 },
      { label: "Wk 2", amount: 48000 },
      { label: "Wk 3", amount: 74000 },
      { label: "Wk 4", amount: 96000 },
    ],
    tags: ["Livelihood", "Poverty Alleviation"],
  },
  {
    id: "c12",
    slug: "wheelchair-mobility-aid-drive",
    title: "Wheelchair & Mobility Aid Drive",
    category: "Healthcare",
    coverImage: "/images/causes/c12.jpg",
    gallery: ["/images/causes/c12.jpg", "/images/causes/c12.jpg"],
    verified: true,
    raised: 61000,
    goal: 150000,
    daysLeft: 35,
    location: "Hyderabad, Telangana",
    beneficiary: "25 individuals with mobility impairments",
    summary:
      "Wheelchairs, walkers, and mobility aids for individuals who cannot afford assistive devices.",
    story: [
      "Devices are fitted and handed over in person by a partner physiotherapy clinic, which also provides a basic mobility assessment.",
      "Priority is given to elderly beneficiaries and post-accident cases with no other support.",
    ],
    timeline: [
      { id: "t1", label: "Clinic partnership confirmed", date: "2026-06-10", done: true },
      { id: "t2", label: "10 devices distributed", date: "2026-07-08", done: true },
      { id: "t3", label: "25 devices distributed", date: "2026-08-20", done: false },
    ],
    updates: [
      {
        id: "u1",
        date: "2026-07-09",
        title: "10 wheelchairs handed over",
        body: "Ten beneficiaries received custom-fitted wheelchairs this month at the partner clinic.",
      },
    ],
    documents: [
      { id: "d1", label: "Clinic partnership letter", kind: "Verification" },
      { id: "d2", label: "Device costing", kind: "Financial" },
    ],
    donations: [
      { id: "dn1", donorName: "Anonymous", amount: 6000, date: "2026-07-11", anonymous: true },
      { id: "dn2", donorName: "Rehan V.", amount: 2500, date: "2026-07-06" },
    ],
    fundingHistory: [
      { label: "Wk 1", amount: 14000 },
      { label: "Wk 2", amount: 33000 },
      { label: "Wk 3", amount: 61000 },
    ],
    tags: ["Healthcare", "Disability Support"],
  },
];

export function getFeaturedCauses(): Cause[] {
  return causes.filter((c) => c.featured);
}

// shortcut: sorts by numeric id until API provides createdAt, replace when backend connects
export function getLatestCauses(limit = 6): Cause[] {
  return [...causes]
    .sort((a, b) => Number(b.id.slice(1)) - Number(a.id.slice(1)))
    .slice(0, limit);
}

export function getCauseBySlug(slug: string): Cause | undefined {
  return causes.find((c) => c.slug === slug);
}

export function getCausesByCategory(categoryName: string): Cause[] {
  return causes.filter(
    (c) => c.category.toLowerCase() === categoryName.toLowerCase()
  );
}

export function getSimilarCauses(cause: Cause, limit = 3): Cause[] {
  return causes
    .filter((c) => c.id !== cause.id && c.category === cause.category)
    .slice(0, limit);
}