// portal/src/lib/mock/blogs.ts
import type { Option } from "@/types/master";
import type { Blog } from "@/types/blog";

// Blog categories are still to be finalised by the client (BRD R36)
export const BLOG_CATEGORIES: Option[] = [
    { value: "zakat-guide", label: "Zakat Guide" },
    { value: "success-stories", label: "Success Stories" },
    { value: "education", label: "Education" },
    { value: "healthcare", label: "Healthcare" },
    { value: "community", label: "Community" },
    { value: "announcements", label: "Announcements" },
];

export const blogCategoryLabel = (id: string) => BLOG_CATEGORIES.find((c) => c.value === id)?.label ?? "";

export const MOCK_MY_BLOGS: Blog[] = [
    {
        blogId: "BL-1057",
        title: "Zakat on gold: a simple guide for families",
        categoryId: "zakat-guide",
        excerpt: "How to work out Zakat on household gold and silver, when it becomes due, and common mistakes to avoid.",
        content:
            "<p>Many families own gold jewellery but are unsure whether Zakat is due on it. This guide explains the nisab threshold, how to value gold at today's rate, and when the Zakat year begins.</p>",
        tags: ["zakat", "gold", "guide"],
        status: "Scheduled",
        views: 0,
        updatedOn: "2026-12-24T15:20:00Z",
        publishOn: "2027-01-05T04:30:00Z",
    },
    {
        blogId: "BL-1042",
        title: "How Ayesha's community helped her finish engineering",
        categoryId: "success-stories",
        excerpt: "A first-generation engineering student, a final-year fee gap, and 140 donors who stepped in within three weeks.",
        content:
            "<h2>The fee gap</h2><p>Ayesha had cleared every semester with distinction, but the final-year fee of ₹85,000 was beyond what her family could manage after her father's shop closed during the floods.</p><p>Her teacher suggested raising a cause on IndiaZakat. Within three weeks, 140 donors had contributed, and the fee was paid directly to her college.</p><h2>What's next</h2><p>Ayesha now mentors two juniors from her village and hopes to give back once she starts working.</p>",
        tags: ["education", "engineering", "success"],
        status: "Published",
        views: 1284,
        updatedOn: "2026-12-12T09:00:00Z",
        publishOn: "2026-12-12T11:30:00Z",
    },
    {
        blogId: "BL-1033",
        title: "Ramzan giving drive: thank you, donors",
        categoryId: "announcements",
        excerpt: "Our Ramzan drive funded 38 causes across Telangana and Andhra Pradesh. Here's where your Zakat went.",
        content:
            "<p>This Ramzan, donors on IndiaZakat funded 38 causes, from school fees to dialysis. Thank you to everyone who gave.</p>",
        tags: ["ramzan", "thank you"],
        status: "Published",
        views: 3421,
        updatedOn: "2026-04-15T08:00:00Z",
        publishOn: "2026-04-15T10:00:00Z",
    },
    {
        blogId: "BL-1049",
        title: "Winter blanket drive 2026: volunteers needed",
        categoryId: "community",
        excerpt: "Help us distribute 2,000 blankets across Old City and Secunderabad this winter.",
        content: "<p>We are looking for volunteers to help distribute blankets on weekends in November.</p>",
        tags: ["volunteer", "winter"],
        status: "Expired",
        views: 812,
        updatedOn: "2026-10-01T10:10:00Z",
        publishOn: "2026-10-01T12:00:00Z",
        expiresOn: "2026-12-01",
    },
    {
        blogId: "BL-1061",
        title: "Why I raise causes for patients in my area",
        categoryId: "healthcare",
        excerpt: "Notes from a volunteer who has helped twelve families get treatment in the last two years.",
        content: "<p>Draft notes on why local volunteers matter for medical causes…</p>",
        tags: ["volunteer", "healthcare"],
        status: "Draft",
        views: 0,
        updatedOn: "2026-12-26T18:05:00Z",
    },
];