import { useState } from "react";
import { useMeals } from "../context/MealsConext";
import Cart from "./Cart";
import { ShoppingCart } from "lucide-react";
import Checkout from "./CheckOut";

export default function Cards() {
    const { data, isLoading, addToCart, cart } = useMeals();
    const [isShowCart, setIsShowCart] = useState<boolean>(false);
    const [isShowCheckout, setIsShowCheckout] = useState<boolean>(false);

    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    if (isLoading) {
        return (
            <div className="bg-[#12100e] min-h-screen p-8 text-amber-500 text-center font-bold text-lg">
                Loading delicious meals... ⏳
            </div>
        );
    }

    return (
        <section className="bg-[#12100e] min-h-screen p-6 sm:p-10">
            <div className="flex justify-end mb-5">
                <div className="relative inline-block cursor-pointer" onClick={() => setIsShowCart(true)}>

                    <ShoppingCart width={30} height={30} className="text-amber-500 hover:scale-105 transition-transform" />

                    {totalItems > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-stone-950 font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-lg border border-stone-900 pointer-events-none">
                            {totalItems}
                        </span>
                    )}

                </div>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {data.map((meal) => (
                    <div
                        key={meal.id}
                        className="bg-[#1c1917] rounded-2xl overflow-hidden shadow-xl border border-stone-800/50 flex flex-col justify-between p-5 text-center transition-transform duration-300 hover:-translate-y-1"
                    >
                        {meal.image && (
                            <div className="w-full h-48 overflow-hidden rounded-xl mb-4">
                                <img
                                    src={meal.image.startsWith('http') ? meal.image : `${import.meta.env.VITE_API_URL}/${meal.image.replace(/^\//, '')}`}
                                    alt={meal.name}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                        )}

                        <div className="flex-1 flex flex-col items-center">
                            <h3 className="text-xl font-bold text-stone-100 mb-2">
                                {meal.name}
                            </h3>

                            <span className="inline-block bg-[#322814] text-[#eab308] text-xs font-semibold px-3 py-1 rounded-md mb-3 border border-[#483916]">
                                ${meal.price}
                            </span>

                            <p className="text-stone-400 text-xs leading-relaxed mb-6 px-2 line-clamp-3">
                                {meal.description}
                            </p>
                        </div>

                        <button
                            type="button"
                            className="w-full mx-auto bg-[#eab308] hover:bg-[#d97706] text-stone-950 font-semibold text-xs py-2 px-5 rounded-lg transition-colors duration-200 shadow-md active:scale-95"
                            onClick={() => addToCart(meal)}
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>

            {isShowCart && <Cart onClose={() => setIsShowCart(false)} onGoToCheckout={() => setIsShowCheckout(true)} />}

            {isShowCheckout && <Checkout onClose={() => setIsShowCheckout(false)} />}
        </section>
    );
}
