import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

import type { PublicBlogPost } from "@/lib/data/blogs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function BlogCard({ post }: { post: PublicBlogPost }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-medium">
      <Link
        href={`/blogs/${post.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-muted"
      >
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="success"
            className="h-auto max-w-full whitespace-normal py-0.5 text-left text-[11px] leading-snug"
          >
            {post.categoryLabel}
          </Badge>
        </div>

        <Link href={`/blogs/${post.slug}`} className="mt-3 block">
          <h2 className="line-clamp-2 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-success sm:text-xl">
            {post.title}
          </h2>
        </Link>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <Link
            href={`/blogs/${post.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-success transition-colors hover:underline"
          >
            Read More <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
