export type CauseCategoryName =
  | "Education"
  | "Healthcare"
  | "Livelihood Support"
  | "Relief Fund"
  | "Orphan Support"
  | "Scholarship"
  | "Women Empowerment"
  | "Poverty Alleviation"
  | "Nikah"
  | "Others";

export interface Category {
  name: CauseCategoryName;
  slug: string;
  icon: string; // lucide-react icon name
  description: string;
  causeCount: number;
  accent: string; // tailwind-safe hex used for the icon tile
}

export interface CauseUpdate {
  id: string;
  date: string; // ISO date
  title: string;
  body: string;
}

export interface CauseDocument {
  id: string;
  label: string;
  kind: "Verification" | "Medical" | "Financial" | "Identity";
}

export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  date: string; // ISO date
  message?: string;
  anonymous?: boolean;
}

export interface FundingPoint {
  label: string; // e.g. week label
  amount: number;
}

export interface Cause {
  id: string;
  slug: string;
  title: string;
  category: CauseCategoryName;
  coverImage: string;
  gallery: string[];
  verified: boolean;
  urgent?: boolean;
  featured?: boolean;
  raised: number;
  goal: number;
  daysLeft: number;
  location: string;
  beneficiary: string;
  summary: string;
  story: string[];
  timeline: { id: string; label: string; date: string; done: boolean }[];
  updates: CauseUpdate[];
  documents: CauseDocument[];
  donations: Donation[];
  fundingHistory: FundingPoint[];
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatarSeed: string;
  rating: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  group: "Zakat Basics" | "Donations" | "Trust & Compliance";
}

export interface Partner {
  id: string;
  name: string;
  category: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarSeed: string;
}

export interface SiteStats {
  totalCollections: number;
  causesFunded: number;
  donationsReceived: number;
  members: number;
}

export type UserRole = "donor" | "beneficiary" | "volunteer" | "ngo";
