import { useEffect, useState } from 'react';
import api from '../lib/api';
import { LogOut, CheckCircle, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Order {
    _id: string;
    orderId: string;
    userId: string;
    totalAmount: number;
    status: string;
    items: any[];
    createdAt: string;
}

export default function AdminOrders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 10000); // Poll every 10s
        return () => clearInterval(interval);
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders');
            setOrders(res.data);
        } catch (err) {
            console.error('Failed to fetch orders', err);
        }
    };

    const updateStatus = async (id: string, status: string) => {
        try {
            await api.put(`/orders/${id}/status`, { status });
            fetchOrders();
        } catch (err) {
            alert('Failed to update status');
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
                    <button onClick={() => navigate('/dashboard')} className="text-gray-600 hover:text-black">Restaurants</button>
                    <button onClick={() => navigate('/orders')} className="text-orange-600 font-bold">Orders</button>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-2 text-red-600">
                    <LogOut className="w-5 h-5" /> Logout
                </button>
            </nav>

            <div className="container mx-auto px-6 py-8">
                <h2 className="text-2xl font-bold mb-6">Manage Orders</h2>
                <div className="bg-white rounded shadow overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b">
                                <th className="p-4">Order ID</th>
                                <th className="p-4">Customer</th>
                                <th className="p-4">Items</th>
                                <th className="p-4">Total</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order._id} className="border-b last:border-0 hover:bg-gray-50">
                                    <td className="p-4 text-sm font-mono text-gray-500 font-bold">{order.orderId || `#${order._id.slice(-6).toUpperCase()}`}</td>
                                    <td className="p-4">{order.userId}</td>
                                    <td className="p-4">
                                        <div className="text-sm">
                                            {order.items.map((i, idx) => (
                                                <div key={idx}>{i.quantity} x {i.name}</div>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="p-4 font-bold">₹{order.totalAmount}</td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${order.status === 'PENDING' ? 'bg-amber-100 text-amber-700' :
                                                order.status === 'ACCEPTED' ? 'bg-blue-100 text-blue-700' :
                                                    order.status === 'PREPARING' ? 'bg-orange-100 text-orange-700' :
                                                        order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                                                            'bg-gray-100 text-gray-700'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex gap-2">
                                            {order.status === 'PENDING' && (
                                                <button
                                                    onClick={() => updateStatus(order._id, 'ACCEPTED')}
                                                    className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                                                    title="Accept Order"
                                                >
                                                    <CheckCircle className="w-5 h-5" />
                                                </button>
                                            )}
                                            {order.status === 'ACCEPTED' && (
                                                <button
                                                    onClick={() => updateStatus(order._id, 'PREPARING')}
                                                    className="bg-orange-600 text-white p-2 rounded hover:bg-orange-700"
                                                    title="Start Preparing"
                                                >
                                                    <CheckCircle className="w-5 h-5" />
                                                </button>
                                            )}
                                            {order.status === 'PREPARING' && (
                                                <button
                                                    onClick={() => updateStatus(order._id, 'DELIVERED')}
                                                    className="bg-green-600 text-white p-2 rounded hover:bg-green-700"
                                                    title="Mark as Delivered"
                                                >
                                                    <Truck className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {orders.length === 0 && <div className="p-12 text-center text-gray-500">No orders found.</div>}
                </div>
            </div>
        </div>
    );
}
