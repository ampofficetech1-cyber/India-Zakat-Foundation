import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, UserRound } from "lucide-react";

import { getBlogBySlug, publicBlogs } from "@/lib/data/blogs";
import { BlogCard } from "@/components/sections/blogs/blog-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function generateStaticParams() {
  return publicBlogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Blog Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const relatedPosts = publicBlogs
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <article className="py-10 sm:py-14">
        <div className="container-page max-w-3xl">
          <Button variant="ghost" size="sm" asChild className="-ml-3 mb-6">
            <Link href="/blogs">
              <ArrowLeft className="h-4 w-4" /> Back to Blogs
            </Link>
          </Button>

          <Badge
            variant="success"
            className="h-auto max-w-full whitespace-normal py-0.5 text-left text-xs leading-snug"
          >
            {post.categoryLabel}
          </Badge>

          <h1 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground sm:text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <UserRound className="h-4 w-4 text-success" />
              {post.author}
              <span className="font-normal text-muted-foreground">
                · {post.authorRole}
              </span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <div className="relative mt-7 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-muted">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground/90">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <Separator className="my-8" />

          <div className="flex flex-wrap items-center gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      </article>

      <section className="border-t border-border bg-muted/40 py-12 sm:py-16">
        <div className="container-page max-w-5xl">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              More from IndiaZakat Blogs
            </h2>
            <Button variant="outline" size="sm" asChild>
              <Link href="/blogs">View All</Link>
            </Button>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {relatedPosts.map((related) => (
              <BlogCard key={related.id} post={related} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
