// portal/src/lib/validation/blog.schema.ts
import { z } from "zod";
import { validateFile } from "@/lib/validation/raise-cause.schema";
import { IMAGE_TYPES, IMAGE_TYPES_LABEL } from "@/constants/raise-cause";

export const BLOG_TITLE_MAX = 120;
export const BLOG_EXCERPT_MAX = 200;
export const BLOG_CONTENT_MIN = 300;
export const BLOG_TAGS_MAX = 5;

const stripHtml = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").trim();

export const blogSchema = z
    .object({
        title: z
            .string()
            .trim()
            .min(10, "Title must be at least 10 characters")
            .max(BLOG_TITLE_MAX, `Title must be ${BLOG_TITLE_MAX} characters or fewer`),
        categoryId: z.string().min(1, "Select a category"),
        excerpt: z
            .string()
            .trim()
            .min(30, "Excerpt must be at least 30 characters")
            .max(BLOG_EXCERPT_MAX, `Excerpt must be ${BLOG_EXCERPT_MAX} characters or fewer`),
        content: z
            .string()
            .refine((html) => stripHtml(html).length >= BLOG_CONTENT_MIN, `Write at least ${BLOG_CONTENT_MIN} characters`),
        tags: z.array(z.string()).max(BLOG_TAGS_MAX, `Up to ${BLOG_TAGS_MAX} tags`),
        coverImage: z.custom<File | null>().superRefine((file, ctx) => {
            if (!(file instanceof File)) return; // optional
            const error = validateFile(file, IMAGE_TYPES, IMAGE_TYPES_LABEL);
            if (error) ctx.addIssue({ code: "custom", message: error });
        }),
        publishMode: z.enum(["now", "schedule"]),
        publishOn: z.string(), // datetime-local, used when scheduling
        expiresOn: z.string(), // date, optional
    })
    .superRefine((v, ctx) => {
        if (v.publishMode === "schedule") {
            if (!v.publishOn) {
                ctx.addIssue({ code: "custom", path: ["publishOn"], message: "Pick a date and time" });
            } else if (new Date(v.publishOn) <= new Date()) {
                ctx.addIssue({ code: "custom", path: ["publishOn"], message: "Schedule time must be in the future" });
            }
        }
        if (v.expiresOn) {
            const start = v.publishMode === "schedule" && v.publishOn ? new Date(v.publishOn) : new Date();
            if (new Date(`${v.expiresOn}T23:59:59`) <= start) {
                ctx.addIssue({ code: "custom", path: ["expiresOn"], message: "Expiry must be after the publish date" });
            }
        }
    });

export type BlogFormValues = z.infer<typeof blogSchema>;