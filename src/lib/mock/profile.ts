// portal/src/lib/mock/profile.ts
import type { Option } from "@/types/master";

export const COUNTRIES: Option[] = [
    { value: "IN", label: "India" },
    { value: "AE", label: "United Arab Emirates" },
    { value: "SA", label: "Saudi Arabia" },
    { value: "QA", label: "Qatar" },
    { value: "KW", label: "Kuwait" },
    { value: "GB", label: "United Kingdom" },
    { value: "US", label: "United States" },
];

export const LANGUAGES: Option[] = [
    { value: "en", label: "English" },
    { value: "hi", label: "Hindi" },
    { value: "ur", label: "Urdu" },
    { value: "te", label: "Telugu" },
];

export const PROFILE_GENDERS: Option[] = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "na", label: "Prefer not to say" },
];

export type NotificationSettings = {
    causeUpdatesEmail: boolean;
    causeUpdatesWhatsApp: boolean;
    donationReceipts: boolean;
    newsletters: boolean;
    birthdayGreetings: boolean;
};

export type UserProfile = {
    fullName: string;
    email: string;
    emailVerified: boolean;
    mobile: string;
    country: string;
    stateId: string;
    districtId: string;
    dob: string;
    gender: "male" | "female" | "na";
    role: string;
    memberSince: string; // ISO
    lastLogin: string; // ISO
    photoUrl?: string;
    language: string;
    preferredCategories: string[];
    notifications: NotificationSettings;
    stats: { causesRaised: number; donationsMade: number };
};

export const MOCK_PROFILE: UserProfile = {
    fullName: "Aisha Khan",
    email: "aisha.khan@example.com",
    emailVerified: true,
    mobile: "9876543210",
    country: "IN",
    stateId: "TG",
    districtId: "TG-HYD",
    dob: "1994-06-18",
    gender: "female",
    role: "Basic User",
    memberSince: "2025-03-11T10:00:00Z",
    lastLogin: "2026-12-28T05:42:00Z",
    language: "en",
    preferredCategories: ["1", "2"],
    notifications: {
        causeUpdatesEmail: true,
        causeUpdatesWhatsApp: true,
        donationReceipts: true,
        newsletters: false,
        birthdayGreetings: true,
    },
    stats: { causesRaised: 8, donationsMade: 8 },
};