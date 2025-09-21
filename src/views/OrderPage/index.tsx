import React, { useEffect, useState } from "react";
import { ProductCardProps } from "../ProductDetailsPage/subs/ProductCard";

export const OrderPage: React.FC = () => {
	const [cartItems, setCartItems] = useState<ProductCardProps["article"][]>([]);

	useEffect(() => {
		const savedCart = localStorage.getItem("cart");
		if (savedCart) {
			setCartItems(JSON.parse(savedCart));
		}
	}, []);

	if (cartItems.length === 0) {
		return <div className="p-4">Ingen beställning hittades.</div>;
	}

	const grouped = cartItems.reduce<Record<string, ProductCardProps["article"][]>>((acc, item) => {
		if (!acc[item.name]) acc[item.name] = [];
		acc[item.name].push(item);
		return acc;
	}, {});

	const totalAmount = cartItems.reduce((sum, item) => sum + item.price, 0);

	return (
		<div className="p-4">
			<h1 className="text-2xl font-bold mb-4">Orderbekräftelse</h1>

			<div className="space-y-2">
				{Object.entries(grouped).map(([itemName, items]) => (
					<div key={itemName} className="border p-3 rounded">
						<div className="flex justify-between mb-1">
							<span className="font-semibold">
								{items.length} x {itemName}
							</span>
							<span>{items.reduce((a, b) => a + b.price, 0)} kr</span>
						</div>
						<div className="text-sm text-gray-600">Styckpris: {items[0].price.toFixed(2)} kr</div>
					</div>
				))}
			</div>

			<hr className="my-4" />

			<p className="text-lg font-semibold">Totalt: {totalAmount} kr</p>
		</div>
	);
};
