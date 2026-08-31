import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CartItemType } from "../utils/types";

type CheckoutContextType = {
    cartItems: CartItemType[] | null;
}

const CheckoutContext = createContext<CheckoutContextType | null>(null);

export const CheckoutProvider = ({ children }: { children: ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItemType[] | null>(null);

    useEffect(() => {
        const fetchCheckoutData = async () => {
            const response = await fetch('http://localhost:3000/orders', { method: 'POST' });
            const data = await response.json();
            setCartItems(data);
        };

        fetchCheckoutData();
    }, []);

    const checkoutValues: CheckoutContextType = {
        cartItems
    }

    return (
        <CheckoutContext.Provider value={checkoutValues}>
            {children}
        </CheckoutContext.Provider>
    )
};

// eslint-disable-next-line react-refresh/only-export-components
export function useCheckout() {
    const context = useContext(CheckoutContext)
    if (!context) {
        throw new Error('useCheckout must be used within a CheckoutProvider')
    }

    return context
}
