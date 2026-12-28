// portal/src/components/dashboard/DashboardCard.tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type DashboardCardProps = {
    title: string;
    href?: string;
    linkLabel?: string;
    className?: string;
    children: React.ReactNode;
};

export function DashboardCard({ title, href, linkLabel = "View all", className, children }: DashboardCardProps) {
    return (
        <section className={cn("flex flex-col rounded-2xl border bg-card shadow-sm", className)}>
            <header className="flex items-center justify-between border-b px-5 py-4">
                <h2 className="text-subheading text-foreground">{title}</h2>
                {href && (
                    <Link
                        href={href}
                        className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        {linkLabel} <ArrowRight className="size-3.5" />
                    </Link>
                )}
            </header>
            <div className="flex-1 p-5">{children}</div>
        </section>
    );
}