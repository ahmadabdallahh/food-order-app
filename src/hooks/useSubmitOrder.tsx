import { useState } from 'react';

type OrderItem = {
    id: number | undefined;
    name: string;
    price: number;
    quantity: number;
};

type CustomerDetails = {
    email: string;
    name: string;
    street: string;
    'postal-code': string;
    city: string;
};

export function useSubmitOrder() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    const sendOrder = async (items: OrderItem[], customer: CustomerDetails) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    order: {
                        items,
                        customer,
                    },
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to submit order.');
            }

            setIsSuccess(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    return { sendOrder, isLoading, error, isSuccess };
}
