// portal/src/components/shared/Callout.tsx
import { Info, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutProps = {
    title?: string;
    tone?: "info" | "success";
    icon?: LucideIcon;
    children: React.ReactNode;
};

export function Callout({ title, tone = "info", icon: Icon = Info, children }: CalloutProps) {
    return (
        <div
            className={cn(
                "flex gap-3 rounded-xl border p-4 text-sm",
                tone === "info" ? "border-primary/40 bg-primary/10" : "border-success/30 bg-success/10"
            )}
        >
            <Icon className={cn("mt-0.5 size-5 shrink-0", tone === "info" ? "text-foreground" : "text-success")} />
            <div className="space-y-1">
                {title && <p className="font-semibold text-foreground">{title}</p>}
                <div className="leading-relaxed text-muted-foreground">{children}</div>
            </div>
        </div>
    );
}