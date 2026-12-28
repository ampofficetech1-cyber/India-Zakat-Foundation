// portal/src/components/layout/AppHeader.tsx
"use client";

import Link from "next/link";
import { CirclePlus, Globe, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { UserMenu } from "./UserMenu";
import { ROUTES } from "@/constants/routes";

export function AppHeader({ onMenuClick }: { onMenuClick: () => void }) {
    return (
        <header className="sticky top-0 z-40 flex h-20 items-center gap-4 border-b bg-white px-4 lg:px-8">
            {/* Mobile only: the sidebar is hidden on small screens, so this opens it */}
            <Button variant="ghost" size="icon" onClick={onMenuClick} aria-label="Open menu" className="lg:hidden">
                <Menu className="size-6" />
            </Button>

            {/* On desktop the logo lives in the sidebar; show it here only on mobile */}
            <Logo variant="light" className="lg:hidden" />

            <div className="ml-auto flex items-center gap-3">
                <Button asChild className="hidden h-12 rounded-xl px-5 text-body font-semibold shadow-sm sm:inline-flex">
                    <Link href={ROUTES.raiseCause}>
                        <CirclePlus className="size-5" /> Raise a Cause
                    </Link>
                </Button>
                <Button asChild variant="secondary" className="hidden h-12 rounded-xl px-5 text-body md:inline-flex">
                    <a href={ROUTES.website} target="_blank" rel="noopener noreferrer">
                        <Globe className="size-5" /> Go to Website
                    </a>
                </Button>
                <UserMenu />
            </div>
        </header>
    );
}