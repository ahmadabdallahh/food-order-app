import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CartItemType, MealTypes, MealsContextType } from "../utils/types";

const MealsContext = createContext<MealsContextType | null>(null)

export function MealsProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<MealTypes[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [cart, setCart] = useState<CartItemType[]>([]);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/meals`);

                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }

                const responseData = await response.json();
                setData(responseData);
            } catch (error) {
                console.error("Error fetching meals:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchAllData();
    }, []);

    const addToCart = (meal: MealTypes) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === meal.id);

            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === meal.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prevCart, { ...meal, quantity: 1 }];
        });
    };

    const handleIncreaseQuantity = (id: number | string | undefined) => {
        setCart(prev =>
            prev.map(item =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    }

    const handleDecreaseQuantity = (id: number | string | undefined) => {
        setCart(prevCart => (
            prevCart.map(item => (
                item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            )).filter(item => (item.quantity > 0))
        ))
    };

    const contextData = {
        data, isLoading, cart, addToCart, handleIncreaseQuantity, handleDecreaseQuantity
    }

    return (
        <MealsContext.Provider value={contextData}>
            {children}
        </MealsContext.Provider>
    )
}

function useMeals() {
    const context = useContext(MealsContext);

    if (context === null) {
        throw new Error("useMeals must be used within a FoodProvider");
    }

    return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export { useMeals }
