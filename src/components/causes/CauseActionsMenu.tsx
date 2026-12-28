// portal/src/components/causes/CauseActionsMenu.tsx
"use client";

import { CalendarPlus, ChevronDown, CircleStop, Megaphone, Target, Wallet, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getAllowedActions, getCauseFinancials } from "@/lib/cause-calculations";
import type { CauseRequestType, MyCause } from "@/types/cause";

type CauseActionsMenuProps = {
    cause: MyCause;
    onRequest: (type: CauseRequestType) => void;
};

const REQUESTS: { type: CauseRequestType; label: string; icon: LucideIcon }[] = [
    { type: "changeGoal", label: "Change Goal", icon: Target },
    { type: "extendDate", label: "Extend Date", icon: CalendarPlus },
    { type: "withdrawal", label: "Make Withdrawal", icon: Wallet },
    { type: "postUpdate", label: "Post Update", icon: Megaphone },
];

export function CauseActionsMenu({ cause, onRequest }: CauseActionsMenuProps) {
    const allowed = getAllowedActions(cause, getCauseFinancials(cause));
    const anyAllowed = REQUESTS.some((r) => allowed[r.type]) || allowed.endCause;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    disabled={!anyAllowed}
                    className="h-8 rounded-lg border-foreground/20 px-2.5 text-xs text-foreground hover:border-foreground hover:bg-foreground hover:text-background"
                >
                    Requests <ChevronDown className="size-3.5" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
                {REQUESTS.map(({ type, label, icon: Icon }) => (
                    <DropdownMenuItem key={type} disabled={!allowed[type]} onSelect={() => onRequest(type)}>
                        <Icon className="size-4" /> {label}
                    </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    disabled={!allowed.endCause}
                    onSelect={() => onRequest("endCause")}
                    className="text-destructive focus:bg-destructive/10 focus:text-destructive"
                >
                    <CircleStop className="size-4" /> End Cause
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}