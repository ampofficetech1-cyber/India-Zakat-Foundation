"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";

const HIDDEN_PREFIXES = ["/login", "/signup", "/forgot-password"];

export function MobileDonateBar() {
  const pathname = usePathname();
  // Cause detail page already renders its own sticky donate bar; auth pages need unobstructed submit buttons.
  const isCauseDetail = pathname.startsWith("/causes/") && pathname.length > "/causes/".length;
  if (isCauseDetail || HIDDEN_PREFIXES.some((p) => pathname.startsWith(p))) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 py-3 shadow-lift backdrop-blur md:hidden">
      <Button asChild size="lg" className="w-full shadow-glow">
        <Link href="/causes">
          <Heart className="h-4 w-4" /> Donate Now
        </Link>
      </Button>
    </div>
  );
}
