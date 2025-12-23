import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../lib/api';
import { useAuth } from './AuthContext';

interface CartItem {
    menuId: string;
    name: string;
    price: number;
    quantity: number;
    restaurantId: string;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (item: CartItem) => Promise<void>;
    removeFromCart: (menuId: string) => Promise<void>;
    updateQuantity: (menuId: string, delta: number) => Promise<void>;
    clearCart: () => Promise<void>;
    total: number;
    isLoading: boolean;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const { user } = useAuth();

    const userId = user ? ((user as any).userId || (user as any).id || (user as any).sub) : null;

    useEffect(() => {
        if (userId) {
            fetchCart();
        } else {
            setCart([]);
        }
    }, [userId]);

    const fetchCart = async () => {
        setIsLoading(true);
        try {
            const res = await api.get(`/cart?userId=${userId}`);
            setCart(res.data.items || []);
        } catch (err) {
            console.error('Failed to fetch cart', err);
        } finally {
            setIsLoading(false);
        }
    };

    const addToCart = async (item: CartItem) => {
        console.log('addToCart context function called with item:', item);
        if (!userId) {
            console.log('userId is missing in CartContext');
            alert('Please login to add items to cart');
            return;
        }
        console.log('Making API request to /cart/add for userId:', userId);
        try {
            const res = await api.post('/cart/add', { userId, item });
            console.log('Successfully added to cart, response:', res.data);
            setCart(res.data.items);
            alert('Added to cart!');
        } catch (err) {
            console.error('Failed to add to cart API call', err);
            alert('Failed to add to cart');
        }
    };

    const removeFromCart = async (menuId: string) => {
        if (!userId) return;
        try {
            const res = await api.delete(`/cart/item/${menuId}?userId=${userId}`);
            setCart(res.data.items);
        } catch (err) {
            console.error('Failed to remove from cart', err);
        }
    };

    const updateQuantity = async (menuId: string, delta: number) => {
        if (!userId) return;
        try {
            const res = await api.put('/cart/update', { userId, menuId, delta });
            setCart(res.data.items);
        } catch (err) {
            console.error('Failed to update quantity', err);
        }
    };

    const clearCart = async () => {
        if (!userId) return;
        try {
            await api.delete(`/cart/clear?userId=${userId}`);
            setCart([]);
        } catch (err) {
            console.error('Failed to clear cart', err);
        }
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total, isLoading }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within CartProvider');
    return context;
};
