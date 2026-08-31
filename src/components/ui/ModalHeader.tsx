import Button from "./Button";

type ModalHeaderProps = {
    title: string;
    onClose: () => void;
};

export default function ModalHeader({ title, onClose }: ModalHeaderProps) {
    return (
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-stone-100">{title}</h2>
            <Button variant="icon" type="button" onClick={onClose} aria-label="Close">
                ✕
            </Button>
        </div>
    );
}
