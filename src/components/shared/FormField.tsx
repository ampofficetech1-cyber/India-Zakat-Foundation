// portal/src/components/shared/FormField.tsx
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";

type FormFieldProps = {
    id: string;
    label: string;
    required?: boolean;
    counter?: string;
    description?: React.ReactNode;
    error?: { message?: string };
    className?: string;
    children: React.ReactNode;
};

export function FormField({ id, label, required, counter, description, error, className, children }: FormFieldProps) {
    return (
        <Field data-invalid={!!error} className={className}>
            <div className="flex items-center justify-between gap-2">
                <FieldLabel htmlFor={id} className="text-body font-semibold text-brand-dark">
                    {label}
                    {required && <span className="text-destructive">*</span>}
                </FieldLabel>
                {counter && <span className="text-xs text-muted-foreground">{counter}</span>}
            </div>
            {children}
            {description && <FieldDescription>{description}</FieldDescription>}
            {error && <FieldError errors={[error]} />}
        </Field>
    );
}