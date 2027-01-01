"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";

import { ABOUT_NAV, EXPLORE_NAV } from "@/lib/constants";
import { categories } from "@/lib/data/categories";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";
import { Separator } from "@/components/ui/separator";

type MobileGroup = "about" | "explore" | null;

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const [openGroup, setOpenGroup] = React.useState<MobileGroup>(null);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setOpenGroup(null);
  };

  const toggleGroup = (group: Exclude<MobileGroup, null>) =>
    setOpenGroup((prev) => (prev === group ? null : group));

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="xl:hidden">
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
          <SheetClose asChild>
            <Link
              href="/"
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              Home
            </Link>
          </SheetClose>

          <div>
            <button
              type="button"
              aria-expanded={openGroup === "about"}
              onClick={() => toggleGroup("about")}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              <span>About Us</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-muted-foreground transition-transform duration-200",
                  openGroup === "about" && "rotate-180"
                )}
              />
            </button>
            {openGroup === "about" && (
              <div className="mt-1 ml-3 flex flex-col gap-0.5 border-l border-border pl-3">
                {ABOUT_NAV.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>
            )}
          </div>

          <SheetClose asChild>
            <Link
              href="/how-it-works"
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              How It Works
            </Link>
          </SheetClose>

          <div>
            <button
              type="button"
              aria-expanded={openGroup === "explore"}
              onClick={() => toggleGroup("explore")}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              <span>Explore</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-muted-foreground transition-transform duration-200",
                  openGroup === "explore" && "rotate-180"
                )}
              />
            </button>
            {openGroup === "explore" && (
              <div className="mt-1 ml-3 flex flex-col gap-0.5 border-l border-border pl-3">
                {EXPLORE_NAV.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>
            )}
          </div>

          <SheetClose asChild>
            <Link
              href="/blogs"
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              Blogs
            </Link>
          </SheetClose>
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

        <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Categories
        </div>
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
