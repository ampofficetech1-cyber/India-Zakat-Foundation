// portal/src/app/(user)/profile/page.tsx
import type { Metadata } from "next";
import { ProfileView } from "@/components/profile/ProfileView";
import { MOCK_PROFILE } from "@/lib/mock/profile";

export const metadata: Metadata = { title: "My Profile | IndiaZakat" };

export default function ProfilePage() {
    return (
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 lg:px-12 lg:py-10">
            <div className="mb-8">
                <h1 className="text-display text-foreground">My Profile</h1>
                <p className="mt-2 text-body text-muted-foreground">Manage your details, preferences and account security.</p>
            </div>
            <ProfileView profile={MOCK_PROFILE} />
        </div>
    );
}