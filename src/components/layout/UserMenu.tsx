// portal/src/components/layout/UserMenu.tsx
"use client";

import Link from "next/link";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "./UserAvatar";
import { MOCK_USER } from "@/lib/mock/user";
import { ROUTES } from "@/constants/routes";

export function UserMenu() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    className="flex items-center gap-3 rounded-2xl border bg-card p-2 pr-4 text-left transition-colors hover:border-primary/50 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <UserAvatar name={MOCK_USER.name} />
                    <span className="hidden min-w-0 md:block">
                        <span className="block max-w-44 truncate text-body font-semibold text-foreground">{MOCK_USER.name}</span>
                        <span className="block max-w-44 truncate text-sm text-muted-foreground">{MOCK_USER.email}</span>
                    </span>
                    <ChevronDown className="hidden size-4 text-muted-foreground md:block" />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem asChild>
                    <Link href={ROUTES.profile}>
                        <UserRound className="size-4" /> My Profile
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href={ROUTES.login}>
                        <LogOut className="size-4" /> Logout
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}