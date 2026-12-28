// portal/src/components/layout/SidebarContent.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { USER_NAV, type NavBadge } from "@/constants/navigation";

function Badge({ badge, active }: { badge: NavBadge; active: boolean }) {
    const shape =
        badge.tone === "count"
            ? "flex size-6 items-center justify-center rounded-full"
            : "rounded-full px-2.5 py-0.5";

    const colour = active
        ? "bg-sidebar-primary-foreground text-sidebar-primary"
        : badge.tone === "count"
            ? "bg-sidebar-accent text-sidebar-foreground"
            : "bg-sidebar-primary/15 text-sidebar-primary";

    return <span className={cn(shape, colour, "text-xs font-semibold")}>{badge.label}</span>;
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname();

    return (
        <div className="flex h-full flex-col">
            {/* Logo – same height as the header so the two line up */}
            <div className="flex h-20 shrink-0 items-center border-b border-sidebar-border px-5">
                <Logo variant="dark" />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto p-3 pt-5">
                <nav className="flex flex-col gap-1">
                    <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-sidebar-muted">Menu</p>
                    {USER_NAV.map(({ label, href, icon: Icon, badge }) => {
                        const active = pathname === href || pathname.startsWith(`${href}/`);
                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={onNavigate}
                                className={cn(
                                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-body font-medium transition-all",
                                    active
                                        ? "bg-sidebar-primary font-semibold text-sidebar-primary-foreground shadow-brand"
                                        : "text-sidebar-foreground hover:bg-sidebar-accent"
                                )}
                            >
                                <Icon
                                    className={cn(
                                        "size-5 shrink-0 transition-colors",
                                        active ? "text-sidebar-primary-foreground" : "text-sidebar-foreground group-hover:text-sidebar-primary"
                                    )}
                                />
                                <span className="flex-1 leading-tight">{label}</span>
                                {badge && <Badge badge={badge} active={active} />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="rounded-2xl border border-success/30 bg-success/15 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-sidebar-foreground">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-success text-success-foreground">
                            <ShieldCheck className="size-4" />
                        </span>
                        Verified causes only
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-sidebar-muted">
                        Every cause is checked by our team before it goes live to donors.
                    </p>
                </div>
            </div>
        </div>
    );
}