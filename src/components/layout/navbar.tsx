"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getIcon } from "@/components/shared/icon-map";
import {
  Bell,
  BookOpenText,
  Building2,
  Calculator,
  Calendar,
  ClipboardCheck,
  Compass,
  FileCheck2,
  HeartHandshake,
  HelpCircle,
  LayoutDashboard,
  LogIn,
  Phone,
  Search,
  ShieldCheck,
  UserPlus,
  UserRound,
  Users,
} from "lucide-react";

import { ABOUT_NAV, EXPLORE_NAV } from "@/lib/constants";
import { categories } from "@/lib/data/categories";
import { causes } from "@/lib/data/causes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/shared/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const aboutIcons = [Compass, ShieldCheck, ClipboardCheck, FileCheck2, Building2];
const exploreIcons = [HeartHandshake, Calculator, Phone, HelpCircle, BookOpenText, Users, Calendar];

export function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigateFromSearch = (href: string) => {
    setSearchOpen(false);
    router.push(href);
  };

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
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/"
                  className="inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
                >
                  Home
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>About Us</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[460px] grid-cols-1 gap-1 p-3">
                  {ABOUT_NAV.map((item, i) => {
                    const Icon = aboutIcons[i] ?? Building2;
                    return (
                      <NavigationMenuLink asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                            <Icon className="h-4.5 w-4.5" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-foreground">
                              {item.label}
                            </span>
                            <span className="block text-xs text-muted-foreground">
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    );
                  })}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/how-it-works"
                  className="inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
                >
                  How It Works
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Explore</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[420px] grid-cols-1 gap-1 p-3">
                  {EXPLORE_NAV.map((item, i) => {
                    const Icon = exploreIcons[i] ?? Compass;
                    return (
                      <NavigationMenuLink asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                            <Icon className="h-4.5 w-4.5" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-foreground">
                              {item.label}
                            </span>
                            <span className="block text-xs text-muted-foreground">
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      </NavigationMenuLink>
                    );
                  })}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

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
                    className="flex items-center justify-center rounded-xl py-2 text-sm font-semibold text-success hover:bg-muted"
                  >
                    View all categories
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
          >
            <Search />
          </Button>
          <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
            <CommandInput placeholder="Search causes by title, location, or category…" />
            <CommandList>
              <CommandEmpty>No matching causes or categories.</CommandEmpty>
              <CommandGroup heading="Causes">
                {causes.map((c) => (
                  <CommandItem
                    key={c.id}
                    value={`${c.title} ${c.location} ${c.category}`}
                    onSelect={() => navigateFromSearch(`/causes/${c.slug}`)}
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{c.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {c.category} · {c.location}
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Pages & Tools">
                {[...ABOUT_NAV, ...EXPLORE_NAV].map((page) => (
                  <CommandItem
                    key={page.href}
                    value={`${page.label} ${page.description}`}
                    onSelect={() => navigateFromSearch(page.href)}
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{page.label}</span>
                      <span className="text-xs text-muted-foreground">{page.description}</span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Categories">
                {categories.map((cat) => (
                  <CommandItem
                    key={cat.slug}
                    value={cat.name}
                    onSelect={() => navigateFromSearch(`/causes?category=${cat.slug}`)}
                  >
                    <span>{cat.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {cat.causeCount} causes
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </CommandDialog>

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
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem asChild>
                <Link href="/login">
                  <LogIn className="h-4 w-4" /> Login
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/signup">
                  <UserPlus className="h-4 w-4" /> Sign Up
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard">
                  <LayoutDashboard className="h-4 w-4" /> User Portal
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button asChild size="sm" variant="outline" className="hidden md:inline-flex">
            <Link href="/raise-cause">Raise a Cause</Link>
          </Button>

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/causes">Donate</Link>
          </Button>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
