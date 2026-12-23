"use client";

import * as React from "react";
import Link from "next/link";
import { getIcon } from "@/components/shared/icon-map";
import { Bell, LogIn, Search, UserRound } from "lucide-react";

import { MAIN_NAV } from "@/lib/constants";
import { categories } from "@/lib/data/categories";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Logo } from "@/components/shared/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled
          ? "border-border bg-background/85 backdrop-blur-lg"
          : "border-transparent bg-background"
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4 py-3">
        <Logo />

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {MAIN_NAV.map((item) => (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink asChild>
                  <Link
                    href={item.href}
                    className="inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
            <NavigationMenuItem>
              <NavigationMenuTrigger>Category</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[520px] grid-cols-2 gap-1 p-4">
                  {categories.map((c) => {
                    const Icon = getIcon(c.icon);
                    return (
                      <NavigationMenuLink asChild key={c.slug}>
                        <Link
                          href={`/causes?category=${c.slug}`}
                          className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted"
                        >
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                            style={{ backgroundColor: `${c.accent}1A`, color: c.accent }}
                          >
                            <Icon className="h-4.5 w-4.5" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-foreground">{c.name}</span>
                            <span className="block text-xs text-muted-foreground">{c.causeCount} causes</span>
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    );
                  })}
                </div>
                <div className="border-t border-border p-3">
                  <Link
                    href="/categories"
                    className="flex items-center justify-center rounded-xl py-2 text-sm font-semibold text-brand-hover hover:bg-muted"
                  >
                    View all categories
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1.5">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Search">
                <Search />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>Search causes</DialogTitle>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  autoFocus
                  placeholder="Search by title, location, or category…"
                  className="pl-10"
                />
              </div>
            </DialogContent>
          </Dialog>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Notifications" className="relative hidden sm:inline-flex">
                <Bell />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-danger" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex-col items-start gap-0.5">
                <span className="text-sm font-medium">Your sponsored cause hit 90% funding</span>
                <span className="text-xs text-muted-foreground">Sponsor Zainab's Full-Year Education</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex-col items-start gap-0.5">
                <span className="text-sm font-medium">New receipt available</span>
                <span className="text-xs text-muted-foreground">80G receipt for your July donation</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Account" className="hidden sm:inline-flex">
                <UserRound />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/login">
                  <LogIn className="h-4 w-4" /> Login
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/signup">Create an account</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/signup">Sign Up</Link>
          </Button>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
