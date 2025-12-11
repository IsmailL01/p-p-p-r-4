import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

interface CartItem {
	id: number;
	name: string;
	price: number;
	quantity: number;
	serviceId?: number;
}

const CartContext = createContext<any>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
	const [cart, setCart] = useState<CartItem[]>(() => {
		const saved = localStorage.getItem('cart');
		return saved ? JSON.parse(saved) : [];
	});

	// Сохраняем только в localStorage
	useEffect(() => {
		localStorage.setItem('cart', JSON.stringify(cart));
	}, [cart]);

	// sync с сервером только один раз при монтировании
	useEffect(() => {
		syncCart();
	}, []);

	const syncCart = async () => {
		try {
			const res = await axios.get('/cart');
			setCart(res.data);
		} catch (err) {
			console.error('Cart sync failed');
		}
	};

	const addToCart = async (service: any) => {
		try {
			await axios.post('/cart/add', { serviceId: service.id, quantity: 1 });
			await syncCart();
		} catch (err) {
			console.error('Add to cart failed');
		}
	};

	const removeFromCart = async (id: number) => {
		try {
			await axios.delete(`/cart/${id}`);
			await syncCart();
		} catch (err) {
			console.error('Remove from cart failed');
		}
	};

	const updateQuantity = async (id: number, quantity: number) => {
		if (quantity <= 0) {
			removeFromCart(id);
			return;
		}
		try {
			await axios.put(`/cart/${id}/quantity`, { quantity });
			await syncCart();
		} catch (err) {
			console.error('Update quantity failed');
		}
	};

	const clearCart = async () => {
		setCart([]);
		localStorage.removeItem('cart');
	};

	return (
		<CartContext.Provider
			value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}
		>
			{children}
		</CartContext.Provider>
	);
}

export function useCart() {
	return useContext(CartContext);
}
