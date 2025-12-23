import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, User, LogOut, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { cart, total } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-black text-orange-600 tracking-tighter flex items-center gap-1">
                    FOOD<span className="text-black">DELIVERY</span>
                </Link>

                <div className="hidden md:flex flex-1 max-w-lg mx-8">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search restaurants or dishes..."
                            className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <Link to="/orders" className="hidden md:block text-gray-600 hover:text-orange-600 font-medium">
                        My Orders
                    </Link>

                    <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors group">
                        <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-orange-600" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                                {cartCount}
                            </span>
                        )}
                        {total > 0 && (
                            <span className="hidden lg:inline ml-2 text-sm font-bold text-gray-800">
                                ₹{total.toFixed(2)}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <>
                            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                    <User className="w-4 h-4" />
                                </div>
                                <span className="font-semibold text-slate-700 hidden sm:inline">{user.name}</span>
                                <button onClick={handleLogout} className="p-2 rounded-full hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-slate-600 hover:text-orange-600 font-semibold px-4 py-2 transition-colors">Login</Link>
                            <Link to="/register" className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2 rounded-full font-bold shadow-lg shadow-slate-200 transition-all">
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
