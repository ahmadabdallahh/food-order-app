import { useMeals } from "../context/MealsConext";
import Button from "./ui/Button";
import Modal from "./ui/Modal";
import ModalHeader from "./ui/ModalHeader";

type CartProps = {
    onClose: () => void;
    onGoToCheckout: () => void;
};

export default function Cart({ onClose, onGoToCheckout }: CartProps) {
    const { cart, handleIncreaseQuantity, handleDecreaseQuantity } = useMeals()

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    return (
        <Modal onClose={onClose}>
            <ModalHeader title={`Your Cart : ${cart.length ?? 0}`} onClose={onClose} />

            {/* Cart Items List */}
            <ul className="space-y-4 max-h-60 overflow-y-auto pr-2 mb-6">
                {cart.length === 0 ? (
                    <li className="text-stone-400 text-sm text-center">
                        Your cart is empty.
                    </li>
                ) : (
                    cart.map((item) => (
                        <li key={item.id} className="flex justify-between items-center text-sm">
                            <div>
                                <span className="font-medium text-stone-200 block">
                                    {item.name}
                                </span>
                                <span className="text-stone-400 text-xs">
                                    ${item.price} each
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button
                                    variant="stepper"
                                    type="button"
                                    onClick={() => handleDecreaseQuantity(item.id)}
                                >
                                    -
                                </Button>

                                <span className="w-6 text-center font-semibold">
                                    {item.quantity}
                                </span>

                                <Button
                                    variant="stepper"
                                    type="button"
                                    onClick={() => handleIncreaseQuantity(item.id)}
                                >
                                    +
                                </Button>
                            </div>
                        </li>
                    ))
                )}
            </ul>

            {/* Divider Line */}
            <hr className="border-stone-800/80 my-4" />

            {/* Total Section */}
            <div className="flex justify-end text-lg font-bold mb-6">
                <span className="text-stone-300 mr-2">Total:</span>
                <span className="text-amber-500">
                    ${total.toFixed(2)}
                </span>
            </div>

            {/* Footer Action Buttons */}
            <div className="flex justify-end gap-3 text-sm font-semibold">
                <Button variant="secondary" type="button" onClick={onClose}>
                    Close
                </Button>
                <Button variant="primary" type="button" onClick={onGoToCheckout}>
                    Go to Checkout
                </Button>
            </div>
        </Modal>
    );
}
