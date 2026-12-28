// portal/src/components/profile/NotificationsForm.tsx
"use client";

import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Cake, Mail, Megaphone, MessageCircle, Receipt, type LucideIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { ProfileSection } from "./ProfileSection";
import type { NotificationSettings, UserProfile } from "@/lib/mock/profile";

const ITEMS: { key: keyof NotificationSettings; icon: LucideIcon; title: string; description: string; locked?: boolean }[] = [
    {
        key: "causeUpdatesEmail",
        icon: Mail,
        title: "Cause updates by email",
        description: "Status changes, approvals, payouts and requests from the team on your causes.",
    },
    {
        key: "causeUpdatesWhatsApp",
        icon: MessageCircle,
        title: "Cause updates on WhatsApp",
        description: "The same updates on your registered mobile number.",
    },
    {
        key: "donationReceipts",
        icon: Receipt,
        title: "Donation receipts",
        description: "Receipts are always emailed after every donation.",
        locked: true,
    },
    {
        key: "newsletters",
        icon: Megaphone,
        title: "Newsletters and campaigns",
        description: "Urgent causes, Ramzan drives and impact stories. You can turn this off at any time.",
    },
    {
        key: "birthdayGreetings",
        icon: Cake,
        title: "Birthday greetings",
        description: "A short message from IndiaZakat on your birthday.",
    },
];

export function NotificationsForm({ profile }: { profile: UserProfile }) {
    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<NotificationSettings>({ defaultValues: profile.notifications });

    return (
        <ProfileSection
            title="Notifications & Consent"
            description="Choose how we contact you. Important account and payment messages are always sent."
            onSubmit={handleSubmit(() => toast.success("Notification settings saved"))}
            isSubmitting={isSubmitting}
        >
            <ul className="divide-y rounded-xl border">
                {ITEMS.map(({ key, icon: Icon, title, description, locked }) => (
                    <li key={key} className="flex items-center gap-4 p-4">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-foreground">
                            <Icon className="size-5" />
                        </span>
                        <label htmlFor={`n-${key}`} className="min-w-0 flex-1 cursor-pointer">
                            <span className="block text-sm font-semibold text-foreground">{title}</span>
                            <span className="block text-xs text-muted-foreground">{description}</span>
                        </label>
                        <Controller
                            name={key}
                            control={control}
                            render={({ field }) => (
                                <Switch
                                    id={`n-${key}`}
                                    checked={locked ? true : field.value}
                                    onCheckedChange={field.onChange}
                                    disabled={locked}
                                    className="data-[state=checked]:bg-success"
                                />
                            )}
                        />
                    </li>
                ))}
            </ul>
        </ProfileSection>
    );
}