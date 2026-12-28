// portal/src/components/profile/ProfileView.tsx
"use client";

import { Bell, Lock, SlidersHorizontal, UserRound } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileSummaryCard } from "./ProfileSummaryCard";
import { PersonalDetailsForm } from "./PersonalDetailsForm";
import { PreferencesForm } from "./PreferencesForm";
import { NotificationsForm } from "./NotificationsForm";
import { SecurityForm } from "./SecurityForm";
import type { UserProfile } from "@/lib/mock/profile";

const TABS = [
    { value: "personal", label: "Personal Details", icon: UserRound },
    { value: "preferences", label: "Preferences", icon: SlidersHorizontal },
    { value: "notifications", label: "Notifications", icon: Bell },
    { value: "security", label: "Security", icon: Lock },
];

export function ProfileView({ profile }: { profile: UserProfile }) {
    return (
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
            <aside>
                <div className="lg:sticky lg:top-28">
                    <ProfileSummaryCard profile={profile} />
                </div>
            </aside>

            <Tabs defaultValue="personal" className="gap-6">
                <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-2xl border bg-card p-1.5 shadow-sm">
                    {TABS.map(({ value, label, icon: Icon }) => (
                        <TabsTrigger
                            key={value}
                            value={value}
                            className="h-10 flex-none gap-2 rounded-xl px-4 text-sm text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-brand"
                        >
                            <Icon className="size-4" /> {label}
                        </TabsTrigger>
                    ))}
                </TabsList>

                <TabsContent value="personal">
                    <PersonalDetailsForm profile={profile} />
                </TabsContent>
                <TabsContent value="preferences">
                    <PreferencesForm profile={profile} />
                </TabsContent>
                <TabsContent value="notifications">
                    <NotificationsForm profile={profile} />
                </TabsContent>
                <TabsContent value="security">
                    <SecurityForm />
                </TabsContent>
            </Tabs>
        </div>
    );
}