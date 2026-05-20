import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Loading from '../../components/Loading'
import { getItemsFromCart } from '../../services/cartServices'
import { Navigate, Link, useNavigate } from 'react-router'
import { ArrowLeft, ShoppingBag, MapPin, CreditCard, Truck, Home, Building2, MapPinned, CheckCircle, PlusCircle } from 'lucide-react'
import { getUserAddresses } from '../../services/addressServices'
import { checkout } from '../../services/orderServices'
import Success from '../../components/Success'

const Checkout = () => {
    const { loginInfo, loading } = useAuth()
    const [items, setItems] = useState([])
    const [addresses, setAddresses] = useState([])
    const [selectedAddress, setSelectedAddresses] = useState(null)
    const [success, setSuccess] = useState(null)
    const navigate = useNavigate()

    const subtotal = items.reduce((total, item) => total + parseFloat(item.subtotal), 0)
    const shippingFee = 40
    const total = subtotal + shippingFee

    const placeOrder = async () => {
        setSuccess(null)
        if (!selectedAddress) {
            console.error('Select an address.')
            return
        }
        try {
            const userId = loginInfo?.id
            const addressId = selectedAddress?.id
            const order = {
                items,
                address: selectedAddress?.id
            }

            const response = await checkout(userId, order)
            setSuccess(response?.data?.message)
        } catch (error) {
            console.log(error)
        } finally {
            setSelectedAddresses(null)
            navigate('/order-placed')
        }
    }

    useEffect(() => {
        setSuccess(null)
        const id = loginInfo?.id
        const fetchItems = async () => {
            try {
                const items = await getItemsFromCart(id)
                const addresses = await getUserAddresses(id)
                setItems(items?.data?.items)
                setAddresses(addresses?.data?.addresses)
            } catch (error) {
                console.log(error)
            }
        }
        fetchItems()
    }, [])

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

                    {success && (
                        <div className="mb-6">
                            <Success message={success} />
                        </div>
                    )}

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
                                    <p className="text-sm text-gray-500 mt-1">Select a delivery address</p>
                                </div>

                                <div className="p-6">
                                    {/* Address Selection */}
                                    <div className="space-y-3">
                                        {addresses.map((address) => (
                                            <label
                                                onClick={() => setSelectedAddresses(address)}
                                                key={address.id}
                                                className="flex items-start gap-3 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                                            >
                                                <input
                                                    type="radio"
                                                    name="shippingAddress"
                                                    value={address.id}
                                                    className="mt-1 w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                                />
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <span className="font-semibold text-gray-900">
                                                            {address.label}
                                                        </span>
                                                    </div>
                                                    <div className="space-y-0.5 text-sm text-gray-600">
                                                        <p>{address.street}</p>
                                                        <p>{address.barangay}, {address.city}</p>
                                                        <p>{address.province}, {address.region}</p>
                                                        <p>Postal Code: {address.postal}</p>
                                                    </div>
                                                </div>
                                            </label>
                                        ))}
                                    </div>

                                    {/* Add New Address Link */}
                                    <div className="mt-4 pt-2">
                                        <Link
                                            to="/address"
                                            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors group"
                                        >
                                            <Home className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                            View My Addresses
                                        </Link>
                                    </div>

                                    {addresses.length === 0 && (
                                        <div className="text-center py-8">
                                            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                                            <p className="text-gray-500">No saved addresses</p>
                                            <p className="text-sm text-gray-400 mt-1">Please add an address to continue</p>
                                        </div>
                                    )}

                                    <div className="mt-8 pt-6 border-t border-gray-200">
                                        <button
                                            type="submit"
                                            className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                                            onClick={placeOrder}
                                        >
                                            <CreditCard className="w-5 h-5" />
                                            Place Order
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
}

export default Checkout