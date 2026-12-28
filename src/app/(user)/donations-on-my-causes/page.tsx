// portal/src/app/(user)/donations-on-my-causes/page.tsx
import type { Metadata } from "next";
import { DonationsReceivedView } from "@/components/donations/DonationsReceivedView";
import { MOCK_DONATIONS_RECEIVED } from "@/lib/mock/donations-received";

export const metadata: Metadata = { title: "Donations On My Causes | IndiaZakat" };

export default function DonationsOnMyCausesPage() {
    return (
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 lg:px-12 lg:py-10">
            <div className="mb-8">
                <h1 className="text-display text-foreground">Donations On My Causes</h1>
                <p className="mt-2 text-body text-muted-foreground">
                    Every donation received on the causes you have raised.
                </p>
            </div>
            <DonationsReceivedView donations={MOCK_DONATIONS_RECEIVED} />
        </div>
    );
}