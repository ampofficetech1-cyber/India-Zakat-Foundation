// portal/src/components/layout/AppShell.tsx
"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { AppHeader } from "./AppHeader";
import { SidebarContent } from "./SidebarContent";

export function AppShell({ children }: { children: React.ReactNode }) {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-muted">
            {/* Desktop sidebar: always open, full height, logo at the top */}
            <aside className="sticky top-0 hidden h-screen w-64 shrink-0 bg-sidebar lg:block">
                <SidebarContent />
            </aside>

            {/* Mobile sidebar */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetContent side="left" className="w-64 border-0 bg-sidebar p-0 text-sidebar-foreground">
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                    <SidebarContent onNavigate={() => setMobileOpen(false)} />
                </SheetContent>
            </Sheet>

            <div className="flex min-w-0 flex-1 flex-col">
                <AppHeader onMenuClick={() => setMobileOpen(true)} />
                <main className="min-w-0 flex-1">{children}</main>
            </div>
        </div>
    );
}