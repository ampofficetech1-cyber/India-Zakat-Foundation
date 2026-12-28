// portal/src/app/(user)/my-donations/page.tsx
import type { Metadata } from "next";
import { MyDonationsView } from "@/components/donations/MyDonationsView";
import { MOCK_MY_DONATIONS } from "@/lib/mock/donations";

export const metadata: Metadata = { title: "My Donations | IndiaZakat" };
export const dynamic = "force-dynamic"; // financial-year totals use today's date

export default function MyDonationsPage() {
    return (
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 lg:px-12 lg:py-10">
            <div className="mb-8">
                <h1 className="text-display text-foreground">My Donations</h1>
                <p className="mt-2 text-body text-muted-foreground">
                    Every donation you have made, with receipts and your yearly giving summary.
                </p>
            </div>
            <MyDonationsView initialDonations={MOCK_MY_DONATIONS} />
        </div>
    );
}