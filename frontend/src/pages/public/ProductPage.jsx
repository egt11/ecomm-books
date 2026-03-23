import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { getOneProduct } from '../../services/productServices';
import { ShoppingCart, ChevronLeft, Minus, Plus } from 'lucide-react';
import { Link } from 'react-router';
import Loading from '../../components/Loading';
import { useAuth } from '../../context/AuthContext';
import { addToCart } from '../../services/cartServices';
import Success from '../../components/Success';

const ProductPage = () => {
    const { loginInfo } = useAuth()
    const { id } = useParams();
    const [product, setProduct] = useState({});
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null)

    const addToCartAPI = async () => {
        const userId = loginInfo?.id
        const item = {
            productId: id,
            quantity
        }
        try {
            const response = await addToCart(userId, item)
            setSuccess(response?.data?.message)
        } catch (error) {
            console.log(error?.response?.data?.message)
        }
    }

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await getOneProduct(id);
                setProduct(response?.data?.product);
            } catch (error) {
                setError('Product not found.');
            }
            setLoading(false);
        };
        fetchProduct();
    }, [id]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    const handleQuantity = (type) => {
        if (type === 'dec' && quantity > 1) setQuantity(quantity - 1);
        if (type === 'inc' && quantity < product.stock) setQuantity(quantity + 1);
    };

    if (loading) return <Loading />

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center bg-white p-6 text-center">
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Oops!</h2>
                <p className="text-slate-500 mb-6">{error}</p>
                <Link to="/shop" className="text-blue-600 font-semibold hover:underline flex items-center gap-2">
                    <ChevronLeft className="w-4 h-4" /> Back to Shop
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-white font-sans text-slate-900 pb-20">
            <div className="container mx-auto px-6 py-8">
                {/* Breadcrumb / Back Link */}
                <Link to="/shop" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-blue-600 mb-8 transition-colors">
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Back to collection
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Product Image Column */}
                    <div className="group w-full flex justify-center">
                        <div className="relative w-full max-w-md aspect-3/4 rounded-3xl bg-slate-50 flex items-center border border-slate-100 shadow-sm overflow-hidden">
                            <img
                                src={`${import.meta.env.VITE_IMG_URL}${product.image_url}`}
                                alt={product.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.target.src = "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1200";
                                }}
                            />
                            {product.stock <= 5 && product.stock > 0 && (
                                <span className="absolute top-4 left-4 lg:left-auto lg:right-4 bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full border border-orange-200 uppercase tracking-wider">
                                    Low Stock: {product.stock} left
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Product Details Column */}
                    <div className="flex flex-col">
                        <div className="mb-8">
                            <span className="text-blue-600 text-sm font-bold uppercase tracking-widest mb-2 block">
                                {product.category || 'Featured Book'}
                            </span>
                            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
                                {product.title}
                            </h1>
                            <p className="text-lg text-slate-500 italic mb-6">by {product.author}</p>

                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-3xl font-black text-slate-900">${product.price}</span>
                                <div className="h-6 w-px bg-slate-200"></div>
                                <span className={`text-sm font-medium ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                                    {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
                                </span>
                            </div>

                            <div className="prose prose-slate prose-lg max-w-none">
                                <p className="text-slate-600 leading-relaxed font-light">
                                    {product.description}
                                </p>
                            </div>
                        </div>

                        {/* Order Section */}
                        {success && <Success message={success} />}
                        <div className="space-y-6 pt-8 border-t border-slate-100">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                                {/* Quantity Selector */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Quantity</label>
                                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                                        <button
                                            onClick={() => handleQuantity('dec')}
                                            className="p-3 hover:bg-slate-50 transition-colors text-slate-600 disabled:opacity-30"
                                            disabled={quantity <= 1}
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <input
                                            type="number"
                                            value={quantity}
                                            readOnly
                                            className="w-12 text-center font-bold text-slate-900 bg-transparent outline-none pointer-events-none"
                                        />
                                        <button
                                            onClick={() => handleQuantity('inc')}
                                            className="p-3 hover:bg-slate-50 transition-colors text-slate-600 disabled:opacity-30"
                                            disabled={quantity >= product.stock}
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Add to Cart Button */}
                                <div className="flex-1 w-full flex flex-col gap-2 pt-6">
                                    <button
                                        onClick={addToCartAPI}
                                        disabled={product.stock <= 0}
                                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                                    >
                                        <ShoppingCart className="w-5 h-5" />
                                        {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;