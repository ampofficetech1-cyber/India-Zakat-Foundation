// portal/src/components/shared/SelectInput.tsx
"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SELECT_CLASS } from "@/constants/form-styles";
import type { Option } from "@/types/master";

type SelectInputProps = {
    id: string;
    value?: string;
    onChange: (value: string) => void;
    options: Option[];
    placeholder?: string;
    invalid?: boolean;
    disabled?: boolean;
};

export function SelectInput({ id, value, onChange, options, placeholder = "- Select -", invalid, disabled }: SelectInputProps) {
    return (
        <Select value={value ?? ""} onValueChange={onChange} disabled={disabled}>
            <SelectTrigger id={id} className={SELECT_CLASS} aria-invalid={invalid}>
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                {options.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                        {o.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}