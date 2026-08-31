import type { InputHTMLAttributes } from "react";
import Input from "./Input";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
};

export default function FormField({ label, id, ...props }: FormFieldProps) {
    return (
        <div>
            <label
                htmlFor={id}
                className="block text-xs font-semibold text-stone-300 uppercase tracking-wider mb-1"
            >
                {label}
            </label>
            <Input id={id} {...props} />
        </div>
    );
}
