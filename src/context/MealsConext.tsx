import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { MealTypes, MealsContextType } from "../utils/types";

const MealsContext = createContext<MealsContextType | null>(null)

export function MealsProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<MealTypes[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const response = await fetch("http://localhost:3000/meals");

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

    return (
        <MealsContext.Provider value={{data, isLoading}}>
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
