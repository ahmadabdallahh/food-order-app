import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "icon" | "stepper";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    children: ReactNode;
};

const base =
    "inline-flex items-center justify-center transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
    primary:
        "bg-amber-500 hover:bg-amber-600 text-stone-950 px-5 py-2.5 rounded-lg shadow-md",
    secondary:
        "px-5 py-2.5 rounded-lg border border-stone-700 text-stone-300 hover:bg-stone-800",
    icon: "w-8 h-8 rounded-full bg-stone-800/80 hover:bg-stone-700 text-stone-400 hover:text-stone-200 text-sm",
    stepper:
        "w-6 h-6 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-500 font-bold text-sm",
};

export default function Button({
    variant = "primary",
    className = "",
    children,
    ...props
}: ButtonProps) {
    return (
        <button className={`${base} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
}
