// portal/src/app/(user)/raise-cause/page.tsx
import type { Metadata } from "next";
import { RaiseCauseWizard } from "@/components/raise-cause/RaiseCauseWizard";

export const metadata: Metadata = { title: "Raise a Cause | IndiaZakat" };

export default function RaiseCausePage() {
    return (
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 lg:px-12 lg:py-10">
            <h1 className="text-display text-foreground">Raise a Cause</h1>
            <p className="mt-2 text-body text-muted-foreground">
                Complete all five sections. Your cause stays a draft until you submit it.
            </p>
            <div className="mt-8">
                <RaiseCauseWizard />
            </div>
        </div>
    );
}