// portal/src/components/raise-cause/SectionHeading.tsx
import type { LucideIcon } from "lucide-react";

type SectionHeadingProps = {
    icon: LucideIcon;
    title: string;
    description?: string;
    action?: React.ReactNode;
};

export function SectionHeading({ icon: Icon, title, description, action }: SectionHeadingProps) {
    return (
        <div className="flex items-start justify-between gap-4 border-b pb-4">
            <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-foreground">
                    <Icon className="size-5" />
                </span>
                <div>
                    <h3 className="text-subheading text-foreground">{title}</h3>
                    {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
                </div>
            </div>
            {action}
        </div>
    );
}