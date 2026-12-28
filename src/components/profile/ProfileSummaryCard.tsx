// portal/src/components/profile/ProfileSummaryCard.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { BadgeCheck, Camera, Clock, HeartHandshake, HandHeart, ShieldCheck, CalendarDays } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate, formatDateTime } from "@/lib/format";
import { getInitials } from "@/lib/mock/user";
import { IMAGE_TYPES, MAX_FILE_SIZE } from "@/constants/raise-cause";
import type { UserProfile } from "@/lib/mock/profile";

export function ProfileSummaryCard({ profile }: { profile: UserProfile }) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [photo, setPhoto] = useState<File | null>(null);
    const photoUrl = useMemo(() => (photo ? URL.createObjectURL(photo) : profile.photoUrl), [photo, profile.photoUrl]);

    useEffect(() => {
        return () => {
            if (photo && photoUrl) URL.revokeObjectURL(photoUrl);
        };
    }, [photo, photoUrl]);

    const onPick = (file: File | undefined) => {
        if (!file) return;
        if (!IMAGE_TYPES.includes(file.type)) return toast.error("Only JPG or PNG images are allowed");
        if (file.size > MAX_FILE_SIZE) return toast.error("Image must be 5 MB or smaller");
        setPhoto(file);
        toast.success("Profile photo updated");
    };

    const facts = [
        { icon: ShieldCheck, label: "Role", value: profile.role },
        { icon: CalendarDays, label: "Member since", value: formatDate(profile.memberSince) },
        { icon: Clock, label: "Last login", value: formatDateTime(profile.lastLogin) },
    ];

    return (
        <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="relative h-24 bg-foreground">
                <div aria-hidden className="absolute -right-10 -top-16 size-48 rounded-full bg-primary/30 blur-2xl" />
            </div>

            <div className="-mt-12 flex flex-col items-center px-6 pb-6 text-center">
                <div className="relative">
                    <Avatar className="size-24 border-4 border-card shadow-md">
                        {photoUrl && <AvatarImage src={photoUrl} alt={profile.fullName} className="object-cover" />}
                        <AvatarFallback className="bg-primary text-2xl font-bold text-primary-foreground">
                            {getInitials(profile.fullName)}
                        </AvatarFallback>
                    </Avatar>
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        aria-label="Change profile photo"
                        className="absolute bottom-0 right-0 flex size-8 items-center justify-center rounded-full border-2 border-card bg-foreground text-background shadow transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                        <Camera className="size-4" />
                    </button>
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/jpeg,image/png"
                        className="sr-only"
                        onChange={(e) => {
                            onPick(e.target.files?.[0]);
                            e.target.value = "";
                        }}
                    />
                </div>

                <h2 className="mt-3 text-subheading font-bold text-foreground">{profile.fullName}</h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                    {profile.email}
                    {profile.emailVerified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-semibold text-success">
                            <BadgeCheck className="size-3.5" /> Verified
                        </span>
                    )}
                </p>

                <div className="mt-5 grid w-full grid-cols-2 gap-3">
                    <div className="rounded-xl bg-muted p-3">
                        <HeartHandshake className="mx-auto size-5 text-foreground" />
                        <p className="mt-1 text-xl font-bold text-foreground">{profile.stats.causesRaised}</p>
                        <p className="text-xs text-muted-foreground">Causes raised</p>
                    </div>
                    <div className="rounded-xl bg-muted p-3">
                        <HandHeart className="mx-auto size-5 text-success" />
                        <p className="mt-1 text-xl font-bold text-foreground">{profile.stats.donationsMade}</p>
                        <p className="text-xs text-muted-foreground">Donations made</p>
                    </div>
                </div>

                <dl className="mt-5 w-full space-y-3 border-t pt-5 text-left text-sm">
                    {facts.map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex items-center gap-3">
                            <Icon className="size-4 shrink-0 text-muted-foreground" />
                            <dt className="text-muted-foreground">{label}</dt>
                            <dd className="ml-auto font-medium text-foreground">{value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
}