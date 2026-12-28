// portal/src/components/dashboard/AttentionCard.tsx
import Link from "next/link";
import { CircleAlert, CircleCheck, FilePen, Hourglass, Wallet, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { DashboardCard } from "./DashboardCard";
import { formatINR } from "@/lib/format";
import { getAllowedActions, getCauseFinancials } from "@/lib/cause-calculations";
import { ROUTES } from "@/constants/routes";
import type { MyCause } from "@/types/cause";

type AttentionItem = {
    key: string;
    icon: LucideIcon;
    tone: "danger" | "gold" | "success" | "navy";
    title: string;
    detail: string;
    href: string;
    action: string;
};

const TONES = {
    danger: "bg-destructive/10 text-destructive",
    gold: "bg-primary/20 text-foreground",
    success: "bg-success/10 text-success",
    navy: "bg-foreground/10 text-foreground",
};

function buildItems(causes: MyCause[]): AttentionItem[] {
    const items: AttentionItem[] = [];

    for (const c of causes) {
        const f = getCauseFinancials(c);
        const allowed = getAllowedActions(c, f);
        const editHref = `${ROUTES.raiseCause}/${c.causeId}`;

        if (c.status === "Returned") {
            items.push({ key: `${c.causeId}-ret`, icon: CircleAlert, tone: "danger", title: "Cause returned for corrections", detail: `${c.causeId} · ${c.statusReason}`, href: editHref, action: "Fix now" });
        }
        if (c.status === "Draft") {
            items.push({ key: `${c.causeId}-draft`, icon: FilePen, tone: "gold", title: "Draft not submitted", detail: `${c.causeId} · ${c.title}`, href: editHref, action: "Continue" });
        }
        if (allowed.withdrawal) {
            items.push({ key: `${c.causeId}-wd`, icon: Wallet, tone: "success", title: `${formatINR(f.currentPayout)} ready to withdraw`, detail: `${c.causeId} · ${c.title}`, href: ROUTES.myCauses, action: "Withdraw" });
        }
        if (c.hasPendingWithdrawal) {
            items.push({ key: `${c.causeId}-wdp`, icon: Hourglass, tone: "navy", title: "Withdrawal in process", detail: `${c.causeId} · ${c.title}`, href: ROUTES.myWithdrawals, action: "Track" });
        }
    }

    return items;
}

export function AttentionCard({ causes }: { causes: MyCause[] }) {
    const items = buildItems(causes);

    return (
        <DashboardCard title="Needs your attention">
            {items.length === 0 ? (
                <div className="flex flex-col items-center py-10 text-center">
                    <span className="flex size-12 items-center justify-center rounded-full bg-success/10 text-success">
                        <CircleCheck className="size-6" />
                    </span>
                    <p className="mt-3 font-semibold text-foreground">All caught up</p>
                    <p className="text-sm text-muted-foreground">Nothing needs your action right now.</p>
                </div>
            ) : (
                <ul className="space-y-3">
                    {items.map(({ key, icon: Icon, tone, title, detail, href, action }) => (
                        <li key={key} className="flex items-start gap-3 rounded-xl border p-3">
                            <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg", TONES[tone])}>
                                <Icon className="size-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-foreground">{title}</p>
                                <p className="truncate text-xs text-muted-foreground" title={detail}>
                                    {detail}
                                </p>
                            </div>
                            <Link
                                href={href}
                                className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-foreground underline-offset-2 transition-colors hover:bg-primary/15"
                            >
                                {action}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </DashboardCard>
    );
}