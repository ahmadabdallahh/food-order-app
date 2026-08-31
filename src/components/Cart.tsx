import { useMeals } from "../context/MealsConext";

type CartProps = {
    onClose: () => void;
};

export default function Cart({ onClose }: CartProps) {
    const { cart, handleIncreaseQuantity, handleDecreaseQuantity } = useMeals()

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/50 z-50 flex justify-center items-center p-4"
        >
            {/* Modal Container */}
            <div
                onClick={(e) => e.stopPropagation()}
                className="bg-[#1c1917] border border-stone-800/60 w-full max-w-lg rounded-2xl p-6 shadow-2xl text-stone-100 relative"
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-stone-100">
                        Your Cart : {cart.length ?? 0}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-8 h-8 rounded-full bg-stone-800/80 hover:bg-stone-700 text-stone-400 hover:text-stone-200 flex items-center justify-center transition-colors text-sm"
                    >
                        ✕
                    </button>
                </div>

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
                                    <button
                                        type="button"
                                        className="w-6 h-6 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-500 font-bold flex items-center justify-center transition-colors"
                                        onClick={() => handleDecreaseQuantity(item.id)}
                                    >
                                        -
                                    </button>

                                    <span className="w-6 text-center font-semibold">
                                        {item.quantity}
                                    </span>

                                    <button
                                        type="button"
                                        className="w-6 h-6 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-500 font-bold flex items-center justify-center transition-colors"
                                        onClick={() => handleIncreaseQuantity(item.id)}
                                    >
                                        +
                                    </button>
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
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2 rounded-lg border border-stone-600/80 text-stone-300 hover:bg-stone-800/50 transition-colors"
                    >
                        Close
                    </button>
                    <button
                        type="button"
                        className="bg-amber-500 hover:bg-amber-600 text-stone-950 px-5 py-2 rounded-lg shadow-md transition-colors"
                    >
                        Go to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
}
