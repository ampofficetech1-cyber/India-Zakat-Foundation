// portal/src/app/(user)/my-blogs/new/page.tsx
import type { Metadata } from "next";
import { BlogEditor } from "@/components/blogs/BlogEditor";

export const metadata: Metadata = { title: "Write a Blog | IndiaZakat" };

export default function NewBlogPage() {
    return (
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 lg:px-12 lg:py-10">
            <h1 className="mb-6 text-display text-foreground">Write a Blog</h1>
            <BlogEditor />
        </div>
    );
}