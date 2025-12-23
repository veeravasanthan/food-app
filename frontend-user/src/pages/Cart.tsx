import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { Trash2 } from 'lucide-react';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleCheckout = async () => {
        if (!user) return navigate('/login');
        if (cart.length === 0) return;

        try {
            const userId = (user as any).userId || (user as any).id || (user as any).sub;
            console.log('Checkout - User object:', user);
            console.log('Checkout - Extracted userId:', userId);

            if (!userId) {
                console.error('Checkout failed: userId is undefined');
                alert('Unable to identify user. Please try logging in again.');
                return;
            }

            const res = await api.post('/orders', { userId });

            // Backend clears cart, but we can do a local clear or fetch cart
            await clearCart();

            alert(`Order Placed Successfully! ID: ${res.data.orderId}`);
            navigate('/orders');
        } catch (err) {
            console.error('Checkout error:', err);
            alert('Failed to place order. Please try again.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="container mx-auto px-6 py-8">
                <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
                {cart.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <div className="bg-white p-6 rounded shadow max-w-2xl">
                        {cart.map(item => (
                            <div key={item.menuId} className="flex justify-between items-center border-b py-4 last:border-0">
                                <div>
                                    <h3 className="font-bold">{item.name}</h3>
                                    <p className="text-gray-500">₹{item.price}</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center gap-3 bg-gray-100 px-3 py-1 rounded-full">
                                        <button
                                            onClick={() => updateQuantity(item.menuId, -1)}
                                            className="text-gray-600 hover:text-orange-600 transition-colors"
                                        >-</button>
                                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.menuId, 1)}
                                            className="text-gray-600 hover:text-orange-600 transition-colors"
                                        >+</button>
                                    </div>
                                    <span className="font-bold min-w-[60px] text-right">₹{item.price * item.quantity}</span>
                                    <button onClick={() => removeFromCart(item.menuId)} className="text-gray-400 hover:text-red-500 transition-colors">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        <div className="mt-6 pt-6 border-t flex justify-between items-center">
                            <h2 className="text-xl font-bold">Total: ₹{total}</h2>
                            <button
                                onClick={handleCheckout}
                                className="bg-orange-600 text-white px-8 py-3 rounded text-lg font-bold hover:bg-orange-700"
                            >
                                Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
