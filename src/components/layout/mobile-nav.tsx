"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { MAIN_NAV } from "@/lib/constants";
import { categories } from "@/lib/data/categories";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";
import { Separator } from "@/components/ui/separator";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col overflow-y-auto p-6">
        <SheetHeader>
          <SheetTitle>
            <Logo />
          </SheetTitle>
        </SheetHeader>

        <nav className="mt-6 flex flex-col gap-1">
          {MAIN_NAV.map((item) => (
            <SheetClose asChild key={item.href}>
              <Link
                href={item.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </nav>

        <div className="mt-4 flex flex-col gap-2">
          <SheetClose asChild>
            <Button asChild>
              <Link href="/causes">Donate Now</Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button variant="outline" asChild>
              <Link href="/raise-cause">Raise a Cause</Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button variant="outline" asChild>
              <Link href="/dashboard">User Portal</Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button variant="outline" asChild>
              <Link href="/login">Login</Link>
            </Button>
          </SheetClose>
          <SheetClose asChild>
            <Button variant="outline" asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </SheetClose>
        </div>

        <Separator className="my-4" />

        <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Categories</div>
        <nav className="mt-2 grid grid-cols-2 gap-1">
          {categories.map((c) => (
            <SheetClose asChild key={c.slug}>
              <Link
                href={`/causes?category=${c.slug}`}
                className="rounded-xl px-3 py-2 text-sm text-foreground hover:bg-muted"
              >
                {c.name}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
