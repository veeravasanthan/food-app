import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { data } = await api.post('/auth/login', { email, password });
            if (data.user.role !== 'admin') {
                alert('Access Denied: Not an admin');
                return;
            }
            localStorage.setItem('admin_token', data.access_token);
            navigate('/dashboard');
        } catch (err) {
            alert('Invalid Credentials');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
            <div className="w-full max-w-md bg-gray-800 p-8 rounded-lg shadow-xl">
                <h1 className="text-3xl font-bold mb-6 text-center text-orange-500">Admin Portal</h1>
                <form onSubmit={handleLogin} className="space-y-4">
                    <input
                        className="w-full bg-gray-700 p-3 rounded border border-gray-600 focus:outline-none focus:border-orange-500"
                        placeholder="Admin Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        className="w-full bg-gray-700 p-3 rounded border border-gray-600 focus:outline-none focus:border-orange-500"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                    <button className="w-full bg-orange-600 py-3 rounded font-bold hover:bg-orange-700">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
