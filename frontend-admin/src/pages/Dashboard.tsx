import { useEffect, useState } from 'react';
import api from '../lib/api';
import { useNavigate } from 'react-router-dom';
import { LogOut, Plus, Trash2 } from 'lucide-react';

interface Restaurant {
    _id: string;
    name: string;
    address: string;
    rating: number;
}

export default function Dashboard() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchRestaurants();
    }, []);

    const fetchRestaurants = () => {
        api.get('/restaurants').then(res => setRestaurants(res.data));
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure?')) {
            await api.delete(`/restaurants/${id}`);
            fetchRestaurants();
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold">FoodApp Admin</h1>
                    <button onClick={() => navigate('/dashboard')} className="text-orange-600 font-bold">Restaurants</button>
                    <button onClick={() => navigate('/orders')} className="text-gray-600 hover:text-black">Orders</button>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-2 text-red-600">
                    <LogOut className="w-5 h-5" /> Logout
                </button>
            </nav>

            <div className="container mx-auto px-6 py-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Manage Restaurants</h2>
                    <button
                        onClick={() => navigate('/restaurants/new')}
                        className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" /> Add Restaurant
                    </button>
                </div>

                <div className="bg-white rounded shadow text-left">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b bg-gray-50">
                                <th className="p-4">Name</th>
                                <th className="p-4">Address</th>
                                <th className="p-4">Rating</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {restaurants.map(r => (
                                <tr key={r._id} className="border-b">
                                    <td className="p-4 font-medium">{r.name}</td>
                                    <td className="p-4 text-gray-500">{r.address}</td>
                                    <td className="p-4">{r.rating}</td>
                                    <td className="p-4 flex gap-4">
                                        <button
                                            onClick={() => navigate(`/restaurants/${r._id}/menu`)}
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                        >
                                            Manage Menu
                                        </button>
                                        <button onClick={() => handleDelete(r._id)} className="text-red-600 hover:text-red-800">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
