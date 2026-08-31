import type { ReactNode, MouseEvent } from "react";

type ModalProps = {
    onClose?: () => void;
    children: ReactNode;
};

export default function Modal({ onClose, children }: ModalProps) {
    return (
        <div
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4"
        >
            <div
                onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
                className="bg-[#1c1917] border border-stone-800/60 w-full max-w-lg rounded-2xl p-6 shadow-2xl text-stone-100 relative"
            >
                {children}
            </div>
        </div>
    );
}
