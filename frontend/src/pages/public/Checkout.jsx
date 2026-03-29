import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Loading from '../../components/Loading'
import { getItemsFromCart } from '../../services/cartServices'
import { Navigate, Link } from 'react-router'
import { ArrowLeft, ShoppingBag, MapPin, CreditCard, Truck, Home, Building2, MapPinned } from 'lucide-react'

const Checkout = () => {
    const { loginInfo, loading } = useAuth()
    const [items, setItems] = useState([])
    const [region, setRegion] = useState('')
    const [province, setProvince] = useState('')
    const [city, setCity] = useState('')
    const [barangay, setBarangay] = useState('')
    const [street, setStreet] = useState('')
    const [postal, setPostal] = useState('')
    const [label, setLabel] = useState('')

    useEffect(() => {
        const id = loginInfo?.id
        const fetchItems = async () => {
            try {
                const items = await getItemsFromCart(id)
                setItems(items?.data?.items)
            } catch (error) {
                console.log(error)
            }
        }
        fetchItems()
    }, [])

    const subtotal = items.reduce((total, item) => total + parseFloat(item.subtotal), 0)
    const shippingFee = 40
    const total = subtotal + shippingFee

    if (loading) return <Loading />

    return loginInfo.id === undefined
        ? <Navigate to="/" replace />
        : (
            <div className="bg-gray-50 py-12">
                <div className="container mx-auto px-6 max-w-7xl">
                    {/* Header */}
                    <div className="mb-8">
                        <div className='mb-6'>
                            <Link to="/cart" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                                <ArrowLeft className="w-4 h-4" />
                                Back to Cart
                            </Link>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
                            <div className="flex gap-3">
                                <Link to="/shop" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                                    <ShoppingBag className="w-4 h-4" />
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Order Summary - Left side on desktop */}
                        <div className="lg:col-span-2 order-2 lg:order-1">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                                <div className="p-6 border-b border-gray-200">
                                    <div className="flex items-center gap-2">
                                        <ShoppingBag className="w-5 h-5 text-blue-600" />
                                        <h2 className="text-xl font-semibold text-gray-900">Order Summary</h2>
                                    </div>
                                </div>

                                {/* Items Table - Desktop */}
                                <div className="hidden md:block overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50 border-b border-gray-200">
                                            <tr className="text-left text-sm font-medium text-gray-600">
                                                <th className="px-6 py-4">Product</th>
                                                <th className="px-6 py-4">Price</th>
                                                <th className="px-6 py-4">Quantity</th>
                                                <th className="px-6 py-4 text-right">Subtotal</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {items.map(item => (
                                                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-16 h-20 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                                                <img
                                                                    src={`${import.meta.env.VITE_IMG_URL}${item.image}`}
                                                                    alt={item.title}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                            <div>
                                                                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                                                                <p className="text-sm text-gray-500">by {item.author}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-gray-900">${item.price}</td>
                                                    <td className="px-6 py-4 text-gray-900">{item.quantity}</td>
                                                    <td className="px-6 py-4 text-right font-semibold text-gray-900">${item.subtotal}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Items List - Mobile */}
                                <div className="md:hidden divide-y divide-gray-200">
                                    {items.map(item => (
                                        <div key={item.id} className="p-4">
                                            <div className="flex gap-4">
                                                <div className="w-20 h-28 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                                    <img
                                                        src={`${import.meta.env.VITE_IMG_URL}${item.image}`}
                                                        alt={item.title}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                                                    <p className="text-sm text-gray-500">by {item.author}</p>
                                                    <div className="flex justify-between items-center mt-2">
                                                        <span className="text-gray-900">${item.price}</span>
                                                        <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                                                    </div>
                                                    <p className="text-right font-semibold text-gray-900 mt-2">Subtotal: ${item.subtotal}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Order Totals */}
                                <div className="p-6 bg-gray-50 border-t border-gray-200">
                                    <div className="space-y-2 max-w-md ml-auto">
                                        <div className="flex justify-between text-gray-600">
                                            <span>Subtotal</span>
                                            <span>${subtotal.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                            <span>Shipping Fee</span>
                                            <span>${shippingFee.toFixed(2)}</span>
                                        </div>
                                        <div className="border-t border-gray-200 pt-3 mt-3">
                                            <div className="flex justify-between text-xl font-bold text-gray-900">
                                                <span>Total</span>
                                                <span>${total.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Shipping Address Form - Right side on desktop */}
                        <div className="lg:col-span-1 order-1 lg:order-2">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 sticky top-6">
                                <div className="p-6 border-b border-gray-200">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-blue-600" />
                                        <h2 className="text-xl font-semibold text-gray-900">Shipping Address</h2>
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">Enter your delivery details</p>
                                </div>

                                <form className="p-6">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                <div className="flex items-center gap-1">
                                                    <Building2 className="w-3.5 h-3.5" />
                                                    <span>Region</span>
                                                </div>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Enter your region"
                                                value={region}
                                                onChange={(e) => setRegion(e.target.value)}
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                <div className="flex items-center gap-1">
                                                    <MapPinned className="w-3.5 h-3.5" />
                                                    <span>Province</span>
                                                </div>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Enter your province"
                                                value={province}
                                                onChange={(e) => setProvince(e.target.value)}
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                <div className="flex items-center gap-1">
                                                    <Home className="w-3.5 h-3.5" />
                                                    <span>City/Municipality</span>
                                                </div>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Enter your city"
                                                value={city}
                                                onChange={(e) => setCity(e.target.value)}
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                <div className="flex items-center gap-1">
                                                    <MapPinned className="w-3.5 h-3.5" />
                                                    <span>Barangay</span>
                                                </div>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Enter your barangay"
                                                value={barangay}
                                                onChange={(e) => setBarangay(e.target.value)}
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                <div className="flex items-center gap-1">
                                                    <Truck className="w-3.5 h-3.5" />
                                                    <span>Street Address</span>
                                                </div>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="House number, street name"
                                                value={street}
                                                onChange={(e) => setStreet(e.target.value)}
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                                                <input
                                                    type="text"
                                                    placeholder="Postal code"
                                                    value={postal}
                                                    onChange={(e) => setPostal(e.target.value)}
                                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Address Label</label>
                                                <input
                                                    type="text"
                                                    placeholder="e.g., Home, Office"
                                                    value={label}
                                                    onChange={(e) => setLabel(e.target.value)}
                                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-gray-200">
                                        <button
                                            type="submit"
                                            className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <CreditCard className="w-5 h-5" />
                                            Place Order
                                        </button>
                                        <p className="text-xs text-gray-500 text-center mt-4">
                                            By placing your order, you agree to our Terms of Service
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
}

export default Checkout