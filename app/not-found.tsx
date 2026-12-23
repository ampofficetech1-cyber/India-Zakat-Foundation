import Link from "next/link";
import { Compass, HandHeart } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[calc(100vh-4.5rem)] flex-col items-center justify-center py-20 text-center">
      <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-brand/10">
        <div className="absolute inset-4 rounded-full border-2 border-dashed border-brand/40" />
        <HandHeart className="h-14 w-14 text-brand-hover" strokeWidth={1.5} />
      </div>
      <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-brand-hover">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        This page went off on its own path
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        The page you're looking for may have been moved, renamed, or never existed. Let's get you back
        toward some good.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/">
            <Compass className="h-4 w-4" /> Back to home
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/causes">Explore causes</Link>
        </Button>
      </div>
    </div>
  );
}
