import { useEffect, useState } from 'react';
import api from '../lib/api';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, ChevronRight } from 'lucide-react';
import heroImage from '../assets/hero-food.png';

interface Restaurant {
    _id: string;
    name: string;
    image: string;
    description: string;
    rating: number;
}

export default function Home() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

    useEffect(() => {
        api.get('/restaurants').then((res) => setRestaurants(res.data));
    }, []);

    return (
        <div className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[500px] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
                </div>

                <div className="container mx-auto px-6 relative z-10 text-white max-w-2xl">
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                        Deliciousness <br />
                        <span className="text-orange-500">Delivered Fast.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg">
                        Order from the best restaurants in your city and enjoy gourmet meals in the comfort of your home.
                    </p>
                    <div className="flex gap-4">
                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold transition flex items-center gap-2">
                            Order Now <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            <main className="container mx-auto px-6 py-12">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 border-b-4 border-orange-500 inline-block">Popular Restaurants</h2>
                        <p className="text-slate-500 mt-2">Explore top-rated picks around you</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {restaurants.map((r) => (
                        <Link
                            key={r._id}
                            to={`/restaurants/${r._id}`}
                            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <img src={r.image} alt={r.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                                    <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                                    <span className="font-bold text-sm">{r.rating}</span>
                                </div>
                                <div className="absolute bottom-4 left-4 flex gap-2">
                                    <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> 25-35 min
                                    </span>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="text-xl font-bold group-hover:text-orange-600 transition-colors mb-2">{r.name}</h3>
                                <p className="text-slate-500 text-sm mb-4 line-clamp-2">{r.description}</p>
                                <div className="flex items-center gap-1 text-slate-400 text-xs">
                                    <MapPin className="w-3 h-3" />
                                    <span>Fast Delivery • Free Shipping</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}
