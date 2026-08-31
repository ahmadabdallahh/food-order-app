// INFO: All Types

type MealTypes = {
    id?: number;
    name: string;
    price: number;
    description: string;
    image: string;
}

type MealsContextType = {
    data: MealTypes[];
    isLoading: boolean;
    cart: CartItemType[];
    addToCart: (meal: MealTypes) => void;
    handleIncreaseQuantity: (id: number | string | undefined) => void;
    handleDecreaseQuantity: (id: number | string | undefined) => void;
};

type CartItemType = MealTypes & {
    quantity: number;
};

export type { MealTypes, MealsContextType, CartItemType }
