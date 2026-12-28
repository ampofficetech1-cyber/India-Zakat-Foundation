// portal/src/types/blog.ts
export const BLOG_STATUSES = ["Draft", "Scheduled", "Published", "Expired"] as const;
export type BlogStatus = (typeof BLOG_STATUSES)[number];

export type Blog = {
    blogId: string;
    title: string;
    categoryId: string;
    excerpt: string;
    content: string; // HTML
    tags: string[];
    coverUrl?: string;
    status: BlogStatus;
    views: number;
    updatedOn: string; // ISO
    publishOn?: string; // ISO – when it goes / went live
    expiresOn?: string; // ISO date – optional
};