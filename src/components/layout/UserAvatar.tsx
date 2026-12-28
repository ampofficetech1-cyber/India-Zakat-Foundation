// portal/src/components/layout/UserAvatar.tsx
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/mock/user";

export function UserAvatar({ name, className }: { name: string; className?: string }) {
    return (
        <Avatar className={cn("size-11", className)}>
            <AvatarFallback className="bg-primary text-base font-bold text-primary-foreground">{getInitials(name)}</AvatarFallback>
        </Avatar>
    );
}