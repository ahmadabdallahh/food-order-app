type CartProps = {
    onClose?: () => void;
};

export default function Cart({ onClose }: CartProps) {

    return (
        <div className="fixed inset-0 z-50 flex justify-center items-center p-4">
            <div className="absolute inset-0 bg-stone-950/30" />
            <div className="relative bg-[#1c1917]/95 border border-stone-800/80 w-full max-w-lg rounded-2xl p-6 shadow-2xl text-stone-100">

                <button
                    type="button"
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-amber-500 flex items-center justify-center transition-colors"
                    onClick={onClose}
                >
                    ✕
                </button>

                {/* Modal Title */}
                <h2 className="text-2xl font-bold mb-6 text-stone-100 border-b border-stone-800 pb-3">
                    Your Cart
                </h2>

                {/* Cart Items List */}
                <ul className="space-y-4 max-h-60 overflow-y-auto pr-2 mb-6">
                    <li className="flex justify-between items-center text-sm">
                        <span className="font-medium text-stone-200">
                            Steak Frites - 1 x $17.99
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                className="w-6 h-6 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-500 font-bold flex items-center justify-center transition-colors"
                            >
                                -
                            </button>
                            <span className="w-4 text-center font-semibold">1</span>
                            <button
                                type="button"
                                className="w-6 h-6 rounded-full bg-stone-800 hover:bg-stone-700 text-amber-500 font-bold flex items-center justify-center transition-colors"
                            >
                                +
                            </button>
                        </div>
                    </li>
                </ul>

                {/* Total Price Section */}
                <div className="flex justify-end text-lg font-bold border-t border-stone-800 pt-4 mb-6">
                    <span className="text-stone-300 mr-2">Total:</span>
                    <span className="text-amber-500">$39.97</span>
                </div>

                {/* Modal Action Buttons */}
                <div className="flex justify-end gap-3 text-sm font-semibold">
                    <button
                        type="button"
                        className="border-2 rounded-2xl px-4 py-2 text-stone-400 hover:text-amber-500 hover:border-amber-500 transition-colors"
                        onClick={onClose}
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
