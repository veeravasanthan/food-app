import { useEffect, useState } from 'react';
import api from '../lib/api';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

interface Order {
    _id: string;
    orderId: string;
    totalAmount: number;
    status: string;
    items: any[];
    createdAt: string;
}

export default function Orders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            const userId = (user as any).id || (user as any).sub;
            api.get(`/orders?userId=${userId}`).then(res => setOrders(res.data));

            const interval = setInterval(() => {
                api.get(`/orders?userId=${userId}`).then(res => setOrders(res.data));
            }, 3000); // Poll every 3 seconds for faster updates
            return () => clearInterval(interval);
        }
    }, [user]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDING': return 'text-amber-600 bg-amber-100';
            case 'ACCEPTED': return 'text-blue-600 bg-blue-100';
            case 'PREPARING': return 'text-orange-600 bg-orange-100';
            case 'DELIVERED': return 'text-green-600 bg-green-100';
            case 'CANCELLED': return 'text-red-600 bg-red-100';
            default: return 'text-gray-600 bg-gray-100';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="container mx-auto px-6 py-8">
                <h1 className="text-3xl font-bold mb-8">Your Orders</h1>
                <div className="space-y-4">
                    {orders.map(order => (
                        <div key={order._id} className="bg-white p-6 rounded shadow flex justify-between items-center">
                            <div>
                                <p className="font-bold text-lg mb-1">{order.orderId || `Order #${order._id.slice(-6).toUpperCase()}`}</p>
                                <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                                <div className="mt-2 text-gray-600">
                                    {order.items.map((i: any, idx) => (
                                        <span key={idx} className="block">{i.quantity} x {i.name}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-xl mb-2">₹{order.totalAmount}</p>
                                <span className={`px-3 py-1 rounded text-sm font-bold ${getStatusColor(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>
                        </div>
                    ))}
                    {orders.length === 0 && <p>No past orders found.</p>}
                </div>
            </div>
        </div>
    );
}
