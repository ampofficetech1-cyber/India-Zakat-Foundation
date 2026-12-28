// portal/src/components/profile/ProfileSection.tsx
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProfileSectionProps = {
    title: string;
    description: string;
    onSubmit: (e: React.FormEvent) => void;
    isSubmitting?: boolean;
    submitLabel?: string;
    children: React.ReactNode;
};

export function ProfileSection({
    title,
    description,
    onSubmit,
    isSubmitting,
    submitLabel = "Save Changes",
    children,
}: ProfileSectionProps) {
    return (
        <form onSubmit={onSubmit} noValidate className="rounded-2xl border bg-card shadow-sm">
            <header className="border-b px-6 py-5">
                <h2 className="text-subheading text-foreground">{title}</h2>
                <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
            </header>
            <div className="p-6">{children}</div>
            <footer className="flex justify-end border-t px-6 py-4">
                <Button type="submit" disabled={isSubmitting} className="h-11 rounded-xl px-6 text-body font-semibold shadow-brand">
                    {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} {submitLabel}
                </Button>
            </footer>
        </form>
    );
}