// portal/src/app/(user)/my-blogs/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MyBlogsView } from "@/components/blogs/MyBlogsView";
import { MOCK_MY_BLOGS } from "@/lib/mock/blogs";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "My Blogs | IndiaZakat" };

export default function MyBlogsPage() {
    return (
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 lg:px-12 lg:py-10">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-display text-foreground">My Blogs</h1>
                    <p className="mt-2 text-body text-muted-foreground">
                        Share stories, guides and updates with the IndiaZakat community.
                    </p>
                </div>
                <Button asChild className="h-12 rounded-xl px-5 text-body font-semibold shadow-brand">
                    <Link href={`${ROUTES.myBlogs}/new`}>
                        <PenSquare className="size-5" /> Write a Blog
                    </Link>
                </Button>
            </div>
            <MyBlogsView initialBlogs={MOCK_MY_BLOGS} />
        </div>
    );
}