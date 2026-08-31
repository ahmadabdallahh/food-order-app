import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({ className = "", ...props }: InputProps) {
    return (
        <input
            className={`w-full bg-stone-900 border border-stone-800 rounded-lg px-3.5 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 text-sm ${className}`}
            {...props}
        />
    );
}
