import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Zap } from 'lucide-react';

interface Menu {
    _id: string;
    name: string;
    price: number;
    description: string;
    image: string;
    restaurantId: string;
}

interface Restaurant {
    _id: string;
    name: string;
    image: string;
    description: string;
    rating: number;
    address: string;
}

export default function RestaurantPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
    const [menu, setMenu] = useState<Menu[]>([]);
    const { addToCart, cart, updateQuantity } = useCart();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        api.get(`/restaurants/${id}`).then((res) => setRestaurant(res.data));
        api.get(`/restaurants/${id}/menu`).then((res) => setMenu(res.data));
    }, [id]);

    const handleOrderNow = async (item: Menu) => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        const cartItem = {
            menuId: item._id,
            name: item.name,
            price: item.price,
            quantity: 1,
            restaurantId: id!
        };
        await addToCart(cartItem);
        navigate('/cart');
    };

    const handleAddToCart = async (item: Menu) => {
        console.log('handleAddToCart called with item:', item);
        if (!isAuthenticated) {
            console.log('User not authenticated, redirecting to login');
            navigate('/login');
            return;
        }
        console.log('User authenticated, calling addToCart');
        await addToCart({
            menuId: item._id,
            name: item.name,
            price: item.price,
            quantity: 1,
            restaurantId: restaurant!._id
        });
    };

    if (!restaurant) return <div>Loading...</div>; // Kept original loading message

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="h-64 md:h-80 w-full relative">
                <img src={restaurant.image} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-8">
                    <div className="text-white">
                        <h1 className="text-4xl font-bold">{restaurant.name}</h1>
                        <p className="text-lg opacity-90">{restaurant.description}</p>
                        <p className="opacity-75">{restaurant.address} • {restaurant.rating} ⭐</p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-8">
                <h2 className="text-2xl font-bold mb-6">Menu</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {menu.map(item => {
                        const cartItem = cart.find(i => i.menuId === item._id);
                        return (
                            <div key={item._id} className="bg-white p-4 rounded-lg shadow flex justify-between">
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg">{item.name}</h3>
                                    <p className="text-gray-500 text-sm mb-2">{item.description}</p>
                                    <p className="font-bold">₹{item.price}</p>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    {item.image && <img src={item.image} className="w-24 h-24 object-cover rounded" />}

                                    {cartItem ? (
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-3 bg-green-50 border border-green-200 px-2 py-1 rounded">
                                                <button
                                                    onClick={() => updateQuantity(item._id, -1)}
                                                    className="text-green-700 font-bold px-2 hover:bg-green-100 rounded"
                                                >-</button>
                                                <span className="font-bold text-green-800">{cartItem.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item._id, 1)}
                                                    className="text-green-700 font-bold px-2 hover:bg-green-100 rounded"
                                                >+</button>
                                            </div>
                                            <button
                                                onClick={() => navigate('/cart')}
                                                className="bg-orange-600 text-white px-4 py-1.5 rounded flex items-center justify-center gap-1 hover:bg-orange-700 transition-colors text-sm font-bold shadow-sm"
                                            >
                                                Checkout <Zap className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col gap-2">
                                            <button
                                                onClick={() => handleAddToCart(item)}
                                                className="bg-green-600 text-white px-4 py-1.5 rounded flex items-center justify-center gap-1 hover:bg-green-700 transition-colors text-sm font-bold shadow-sm"
                                            >
                                                ADD <Plus className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleOrderNow(item)}
                                                className="bg-orange-600 text-white px-4 py-1.5 rounded flex items-center justify-center gap-1 hover:bg-orange-700 transition-colors text-sm font-bold shadow-sm"
                                            >
                                                Order Now <Zap className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
