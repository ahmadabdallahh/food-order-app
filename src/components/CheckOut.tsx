// INFO: Checkout Component

import { useMeals } from "../context/MealsConext";
import { useSubmitOrder } from "../hooks/useSubmitOrder";
import Button from "./ui/Button";
import FormField from "./ui/FormField";
import Modal from "./ui/Modal";
import ModalHeader from "./ui/ModalHeader";

type CheckoutProps = {
    onClose?: () => void;
};

export default function Checkout({ onClose }: CheckoutProps) {
    const { cart } = useMeals()

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    const { sendOrder, isLoading, error, isSuccess } = useSubmitOrder()

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        const items = cart.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
        }))

        const customer = {
            email: formData.get('email') as string,
            name: formData.get('name') as string,
            street: formData.get('street') as string,
            'postal-code': formData.get('postal-code') as string,
            city: formData.get('city') as string,
        }

        await sendOrder(items, customer)
    }

    if (isLoading || error || isSuccess) {
        return (
            <Modal>
                <div className="text-center">
                    {isLoading && (
                        <h2 className="text-xl font-bold text-amber-500">Loading...</h2>
                    )}
                    {error && (
                        <>
                            <h2 className="text-xl font-bold text-red-400">Something went wrong...</h2>
                            <p className="mt-3 text-stone-400 text-sm">{error}</p>
                        </>
                    )}
                    {isSuccess && (
                        <h2 className="text-2xl font-bold text-stone-100">
                            Order Submitted Successfully!
                        </h2>
                    )}
                    {onClose && !isLoading && (
                        <Button variant="secondary" type="button" onClick={onClose} className="mt-6">
                            Close
                        </Button>
                    )}
                </div>
            </Modal>
        )
    }

    return (
        <Modal>
            <ModalHeader title="Checkout" onClose={onClose || (() => {})} />

            {/* Total Amount Summary */}
            <div className="mb-6 p-4 bg-stone-900/60 rounded-xl border border-stone-800/80 flex justify-between items-center">
                <span className="text-stone-400 font-medium">Total Amount</span>
                <span className="text-xl font-bold text-amber-500">
                    ${total ? total.toFixed(2) : 0}
                </span>
            </div>

            {/* Customer Details Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <FormField label="Name" id="name" name="name" type="text" />
                <FormField label="E-Mail Address" id="email" name="email" type="email" />
                <FormField label="Street" id="street" name="street" type="text" />

                {/* Postal Code & City Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <FormField label="Postal Code" id="postal-code" name="postal-code" type="text" />
                    <FormField label="City" id="city" name="city" type="text" />
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 text-sm font-semibold pt-4">
                    {onClose && (
                        <Button variant="secondary" type="button" onClick={onClose}>
                            Close
                        </Button>
                    )}
                    <Button variant="primary" type="submit">
                        Submit Order
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
