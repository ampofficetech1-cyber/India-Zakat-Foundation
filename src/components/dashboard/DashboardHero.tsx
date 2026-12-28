// portal/src/components/dashboard/DashboardHero.tsx
import Link from "next/link";
import { CirclePlus, Gift, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export function DashboardHero({ name }: { name: string }) {
    const firstName = name.split(" ")[0];
    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
    });

    return (
        <div className="relative overflow-hidden rounded-2xl bg-foreground px-6 py-8 text-background shadow-sm sm:px-10">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-primary/25 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/3 size-80 rounded-full bg-success/20 blur-3xl" />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <p className="text-sm text-background/60">{today}</p>
                    <h1 className="mt-1 text-display">Hello, {firstName}</h1>
                    <p className="mt-2 max-w-xl text-body text-background/70">
                        Here is how your causes and your giving are doing.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <Button asChild className="h-12 rounded-xl px-5 text-body font-semibold shadow-brand">
                        <Link href={ROUTES.raiseCause}>
                            <CirclePlus className="size-5" /> Raise a Cause
                        </Link>
                    </Button>
                    {[
                        { href: ROUTES.myWithdrawals, label: "My Withdrawals", icon: Landmark },
                        { href: ROUTES.myDonations, label: "My Donations", icon: Gift },
                    ].map(({ href, label, icon: Icon }) => (
                        <Button
                            key={href}
                            asChild
                            variant="outline"
                            className="h-12 rounded-xl border-background/25 bg-transparent px-5 text-body text-background hover:border-background hover:bg-background hover:text-foreground"
                        >
                            <Link href={href}>
                                <Icon className="size-5" /> {label}
                            </Link>
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    );
}