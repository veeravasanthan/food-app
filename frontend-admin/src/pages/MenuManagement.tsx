import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { LogOut, ArrowLeft, Plus, Trash2 } from 'lucide-react';

interface MenuItem {
    _id?: string;
    name: string;
    price: number;
    description: string;
    image: string;
    category: string;
}

interface Restaurant {
    _id: string;
    name: string;
    menu: MenuItem[];
}

export default function MenuManagement() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newItem, setNewItem] = useState<MenuItem>({
        name: '',
        price: 0,
        description: '',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
        category: 'Main'
    });

    useEffect(() => {
        fetchRestaurant();
    }, [id]);

    const fetchRestaurant = async () => {
        try {
            const res = await api.get(`/restaurants/${id}`);
            setRestaurant(res.data);
        } catch (err) {
            console.error('Failed to fetch restaurant', err);
        }
    };

    const handleAddMenuItem = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post(`/restaurants/${id}/menu`, newItem);
            setShowAddForm(false);
            setNewItem({
                name: '',
                price: 0,
                description: '',
                image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
                category: 'Main'
            });
            fetchRestaurant();
        } catch (err: any) {
            const message = err.response?.data?.message || 'Failed to add menu item';
            alert(message);
        }
    };

    const handleDeleteMenuItem = async (menuId: string) => {
        if (!confirm('Are you sure you want to remove this item?')) return;
        try {
            await api.delete(`/restaurants/${id}/menu/${menuId}`);
            fetchRestaurant();
        } catch (err) {
            alert('Failed to delete menu item');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        navigate('/');
    };

    if (!restaurant) return <div className="p-8 text-center text-gray-500">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold">FoodApp Admin</h1>
                    <button onClick={() => navigate('/dashboard')} className="text-gray-600 hover:text-black">Restaurants</button>
                    <button onClick={() => navigate('/orders')} className="text-gray-600 hover:text-black">Orders</button>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-2 text-red-600">
                    <LogOut className="w-5 h-5" /> Logout
                </button>
            </nav>

            <div className="container mx-auto px-6 py-8">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 text-gray-600 hover:text-black mb-6"
                >
                    <ArrowLeft className="w-5 h-5" /> Back to Restaurants
                </button>

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Menu: {restaurant.name}</h2>
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-green-700"
                    >
                        <Plus className="w-5 h-5" /> Add Food Item
                    </button>
                </div>

                {showAddForm && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
                            <h3 className="text-xl font-bold mb-4">Add New Food Item</h3>
                            <form onSubmit={handleAddMenuItem} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        required
                                        className="w-full p-2 border rounded"
                                        value={newItem.name}
                                        onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                                        <input
                                            type="number"
                                            required
                                            className="w-full p-2 border rounded"
                                            value={newItem.price}
                                            onChange={e => setNewItem({ ...newItem, price: Number(e.target.value) })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                        <input
                                            required
                                            className="w-full p-2 border rounded"
                                            value={newItem.category}
                                            onChange={e => setNewItem({ ...newItem, category: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea
                                        required
                                        className="w-full p-2 border rounded"
                                        value={newItem.description}
                                        onChange={e => setNewItem({ ...newItem, description: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                                    <input
                                        required
                                        className="w-full p-2 border rounded"
                                        value={newItem.image}
                                        onChange={e => setNewItem({ ...newItem, image: e.target.value })}
                                    />
                                </div>
                                <div className="flex gap-4 pt-2">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700"
                                    >
                                        Add Item
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowAddForm(false)}
                                        className="flex-1 bg-gray-200 text-gray-800 py-2 rounded font-bold hover:bg-gray-300"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {restaurant.menu?.map((item, idx) => (
                        <div key={idx} className="bg-white rounded shadow overflow-hidden flex flex-col">
                            <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />
                            <div className="p-4 flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-lg">{item.name}</h4>
                                    <span className="text-orange-600 font-bold">₹{item.price}</span>
                                </div>
                                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                                <div className="flex justify-between items-center mt-auto">
                                    <span className="bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600 uppercase">
                                        {item.category}
                                    </span>
                                    <button
                                        onClick={() => item._id && handleDeleteMenuItem(item._id)}
                                        className="text-red-600 hover:text-red-800 p-1"
                                        title="Remove Item"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {(!restaurant.menu || restaurant.menu.length === 0) && (
                        <p className="col-span-full text-center py-12 text-gray-500 bg-white rounded shadow">
                            No food items found. Add some to get started!
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
