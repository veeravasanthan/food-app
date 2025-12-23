import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';

export default function RestaurantForm() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '',
        address: '',
        description: '',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=60',
        rating: 4.0
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await api.post('/restaurants', form);
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded shadow w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6">Add Restaurant</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        placeholder="Name"
                        className="w-full p-2 border rounded"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                    />
                    <input
                        placeholder="Address"
                        className="w-full p-2 border rounded"
                        value={form.address}
                        onChange={e => setForm({ ...form, address: e.target.value })}
                    />
                    <textarea
                        placeholder="Description"
                        className="w-full p-2 border rounded"
                        value={form.description}
                        onChange={e => setForm({ ...form, description: e.target.value })}
                    />
                    <input
                        placeholder="Image URL"
                        className="w-full p-2 border rounded"
                        value={form.image}
                        onChange={e => setForm({ ...form, image: e.target.value })}
                    />
                    <button className="w-full bg-blue-600 text-white py-2 rounded">Save</button>
                </form>
            </div>
        </div>
    );
}
