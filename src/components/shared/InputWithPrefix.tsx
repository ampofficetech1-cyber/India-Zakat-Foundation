// portal/src/components/shared/InputWithPrefix.tsx
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { INPUT_CLASS } from "@/constants/form-styles";

type InputWithPrefixProps = React.ComponentProps<"input"> & { prefix: string };

export function InputWithPrefix({ prefix, className, ...props }: InputWithPrefixProps) {
    return (
        <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-body text-muted-foreground">
                {prefix}
            </span>
            <Input className={cn(INPUT_CLASS, prefix.length > 1 ? "pl-14" : "pl-9", className)} {...props} />
        </div>
    );
}