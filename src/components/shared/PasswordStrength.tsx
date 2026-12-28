// portal/src/components/shared/PasswordStrength.tsx
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { PASSWORD_RULES } from "@/lib/validation/profile.schema";

export function PasswordStrength({ value }: { value: string }) {
    const passed = PASSWORD_RULES.filter((r) => r.test(value)).length;
    const level = passed <= 2 ? "Weak" : passed <= 4 ? "Medium" : "Strong";
    const barColour = passed <= 2 ? "bg-destructive" : passed <= 4 ? "bg-primary" : "bg-success";

    return (
        <div className="space-y-3">
            <div className="flex items-center gap-3">
                <div className="flex flex-1 gap-1.5">
                    {PASSWORD_RULES.map((_, i) => (
                        <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors", i < passed ? barColour : "bg-muted")} />
                    ))}
                </div>
                {value && <span className="w-16 text-right text-xs font-semibold text-muted-foreground">{level}</span>}
            </div>
            <ul className="grid gap-1.5 sm:grid-cols-2">
                {PASSWORD_RULES.map((rule) => {
                    const ok = rule.test(value);
                    return (
                        <li key={rule.label} className={cn("flex items-center gap-1.5 text-xs", ok ? "text-success" : "text-muted-foreground")}>
                            {ok ? <Check className="size-3.5" /> : <X className="size-3.5" />}
                            {rule.label}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}