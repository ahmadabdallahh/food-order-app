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
};

export type { MealTypes, MealsContextType }
