// portal/src/app/(user)/my-causes/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { CirclePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MyCausesView } from "@/components/causes/MyCausesView";
import { MOCK_MY_CAUSES } from "@/lib/mock/causes";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = { title: "My Causes | IndiaZakat" };

export default function MyCausesPage() {
    return (
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 lg:px-12 lg:py-10">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-display text-foreground">My Causes</h1>
                    <p className="mt-2 text-[15px] text-muted-foreground">
                        Track status, collections and payouts, and send requests for your causes.
                    </p>
                </div>
                <Button asChild className="h-12 rounded-xl px-5 text-[15px] font-semibold shadow-brand sm:hidden">
                    <Link href={ROUTES.raiseCause}>
                        <CirclePlus className="size-5" /> Raise a Cause
                    </Link>
                </Button>
            </div>
            <MyCausesView initialCauses={MOCK_MY_CAUSES} />
        </div>
    );
}