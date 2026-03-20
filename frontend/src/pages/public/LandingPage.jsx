import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getFeaturedProducts } from '../../services/productServices.js';
import {
    Truck,
    BookOpen,
    Zap,
    ShoppingBag,
    ArrowRight,
    Sparkles,
    Library
} from 'lucide-react';

const LandingPage = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const features = [
        {
            title: 'Fast Delivery',
            desc: 'Get your books within 24 hours of ordering.',
            icon: <Truck className="w-6 h-6" />,
        },
        {
            title: 'Best Prices',
            desc: 'Unbeatable prices on all latest titles.',
            icon: <Zap className="w-6 h-6" />,
        },
        {
            title: 'Curated Selection',
            desc: 'Hand-picked titles from Manga to Classics.',
            icon: <Library className="w-6 h-6" />,
        },
    ];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const products = await getFeaturedProducts();
                setFeaturedProducts(products?.data?.products || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50">
                <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-blue-600 font-medium tracking-tight">Opening the library...</p>
            </div>
        );
    }

    return (
        <div className="bg-blue-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
            {/* Hero Section */}
            <section className="relative pt-16 pb-20 lg:pt-32 lg:pb-32 border-b border-blue-100 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="flex-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 mb-6">
                                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Edition 2026</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8 text-slate-900">
                                Discover your <br />
                                <span className="text-blue-500">next great story</span>
                            </h1>
                            <p className="text-lg text-slate-600 max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
                                Browse thousands of curated titles at ReadMe. From gripping manga to
                                modern thrillers, find the sparks for your imagination.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link to="/shop" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 transition-all flex items-center justify-center shadow-sm">
                                    Browse Shop
                                    <ShoppingBag className="ml-2 w-5 h-5" />
                                </Link>
                                <a href="#products" className="bg-white text-blue-600 border border-blue-200 px-8 py-4 rounded-lg font-bold hover:bg-blue-50 transition-all flex items-center justify-center">
                                    Learn More
                                </a>
                            </div>
                        </div>

                        <div className="flex-1 w-full max-w-2xl">
                            <img
                                src="/images/bg_hero.jpg"
                                alt="Bookshelf"
                                className="rounded-2xl shadow-lg object-cover w-full h-87.5 md:h-125 border border-blue-100"
                                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200" }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="py-24 bg-blue-50" id="products">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 text-slate-900">Featured Selection</h2>
                            <p className="text-blue-600">Handpicked treasures for your reading pleasure.</p>
                        </div>
                        <Link to="/shop" className="flex items-center text-blue-600 font-bold hover:gap-2 transition-all group">
                            View All Collection
                            <ArrowRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
                        {featuredProducts.map((product, index) => (
                            <div
                                key={index}
                                className="group flex flex-col h-full bg-white border border-slate-100 rounded-2xl p-3 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-200"
                            >
                                {/* Image Container */}
                                <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-slate-50 mb-4">
                                    <img
                                        src={`${import.meta.env.VITE_IMG_URL}${product.image_url}`}
                                        alt={product.title}
                                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800" }}
                                    />

                                    {/* Category Badge - Clean & Minimal */}
                                    <div className="absolute top-2.5 left-2.5">
                                        <span className="bg-white/95 backdrop-blur-sm text-slate-900 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg border border-slate-100 shadow-sm">
                                            {product.category || 'General'}
                                        </span>
                                    </div>
                                </div>

                                {/* Content Area */}
                                <div className="flex flex-col grow px-1 pb-2">
                                    <h3 className="font-bold text-slate-800 text-sm md:text-base leading-tight line-clamp-2 mb-2 group-hover:text-slate-600 transition-colors">
                                        {product.title}
                                    </h3>

                                    {/* Price - Bottom Aligned */}
                                    <div className="mt-auto pt-2 border-t border-slate-50">
                                        <p className="text-lg font-black text-slate-900">
                                            ${product.price}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white border-t border-blue-100">
                <div className="container mx-auto px-6 text-center">
                    <div className="max-w-xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold mb-4 tracking-tight text-slate-900">The ReadMe Experience</h2>
                        <p className="text-blue-600 leading-relaxed">Simple, fast, and reliable. We focus on getting you the books you love without the hassle.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {features.map((feature, idx) => (
                            <div key={idx} className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-blue-600">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-slate-800">{feature.title}</h3>
                                <p className="text-slate-600 max-w-xs">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;