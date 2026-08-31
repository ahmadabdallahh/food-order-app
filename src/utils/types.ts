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

type OrderItemType = {
    id?: number | string;
    name: string;
    price: number | string;
    quantity: number;
};

type CustomerType = {
    email: string;
    name: string;
    street: string;
    'postal-code': string;
    city: string;
};

type OrderTypes = {
    id?: string | number;
    items: OrderItemType[];
    customer: CustomerType;
};

export type { MealTypes, MealsContextType, CartItemType, OrderItemType, CustomerType, OrderTypes }
