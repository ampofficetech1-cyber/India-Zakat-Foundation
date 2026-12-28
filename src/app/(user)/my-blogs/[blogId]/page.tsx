// portal/src/app/(user)/my-blogs/[blogId]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogEditor } from "@/components/blogs/BlogEditor";
import { MOCK_MY_BLOGS } from "@/lib/mock/blogs";

export const metadata: Metadata = { title: "Edit Blog | IndiaZakat" };

export default async function EditBlogPage({ params }: { params: Promise<{ blogId: string }> }) {
    const { blogId } = await params;
    const blog = MOCK_MY_BLOGS.find((b) => b.blogId === blogId);
    if (!blog) notFound();

    return (
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 lg:px-12 lg:py-10">
            <h1 className="mb-6 text-display text-foreground">Edit Blog</h1>
            <BlogEditor blog={blog} />
        </div>
    );
}