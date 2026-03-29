import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Loading from '../../components/Loading'
import { deleteItemFromCart, editItemQuantity, getItemsFromCart } from '../../services/cartServices'
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, Edit2, Check, X } from 'lucide-react'
import { Link } from 'react-router'
import Success from '../../components/Success'
import ConfirmModal from '../../components/ConfirmModal'

const Cart = () => {
    const { loginInfo, loading } = useAuth()
    const [items, setItems] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [quantity, setQuantity] = useState(1)
    const [selectedItem, setSelectedItem] = useState(null)
    const [success, setSuccess] = useState(null)

    const closeModal = () => setIsVisible(false)

    const handleDelete = (item) => {
        setSelectedItem(item)
        setIsVisible(true)
    }

    const handleEdit = (item) => {
        setSelectedItem(item)
        setQuantity(item.quantity)
        setIsEditing(true)
    }

    const cancelEdit = () => {
        setIsEditing(false)
        setSelectedItem(null)
        setQuantity(1)
    }

    const deleteItemAPI = async () => {
        try {
            const userId = loginInfo?.id
            const response = await deleteItemFromCart(userId, selectedItem.id)
            setSuccess(response?.data?.message)
        } catch (error) {
            console.log(error)
        } finally {
            setIsVisible(false)
            setSelectedItem(null)
        }
    }

    const editQuantityAPI = async (productId) => {
        try {
            const userId = loginInfo?.id
            const item = {
                productId,
                quantity
            }
            const response = await editItemQuantity(userId, item)
            setSuccess(response?.data?.message)
        } catch (error) {
            console.log(error)
        } finally {
            setIsEditing(false)
            setSelectedItem(null)
        }
    }

    useEffect(() => {
        setSuccess(null)
        const fetchItems = async () => {
            const { id } = loginInfo
            const items = await getItemsFromCart(id)
            setItems(items?.data?.items)
        }
        fetchItems()
    }, [success])

    useEffect(() => {
        if (selectedItem) {
            setQuantity(selectedItem.quantity)
        }
    }, [selectedItem])

    if (loading) return <Loading />

    if (items.length < 1) return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
                <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg mb-4">No items yet. Add books to your cart to view them here.</p>
                <Link to="/shop" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Continue Shopping
                </Link>
            </div>
        </div>
    )

    return (
        <div className="bg-gray-50 py-12">
            <div className="container mx-auto px-6 max-w-6xl flex flex-col gap-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                    <p className="text-gray-600 mt-2">{items.length} {items.length === 1 ? 'item' : 'items'} in your cart</p>
                </div>

                {success && <Success message={success} />}

                {/* Cart Items */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    {/* Desktop Table Header - Hidden on mobile */}
                    <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-600">
                        <div className="col-span-6">Product</div>
                        <div className="col-span-2 text-center">Price</div>
                        <div className="col-span-2 text-center">Quantity</div>
                        <div className="col-span-2 text-right">Subtotal</div>
                    </div>

                    {/* Cart Items List */}
                    <div className="divide-y divide-gray-200">
                        {items.map(item => (
                            <div key={item.id} className="p-6">
                                {/* Mobile Layout */}
                                <div className="md:hidden">
                                    <div className="flex gap-4 mb-4">
                                        <div className="w-24 h-32 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                            <img
                                                src={`${import.meta.env.VITE_IMG_URL}${item.image}`}
                                                alt={item.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900 text-lg">{item.title}</h3>
                                            <p className="text-gray-600 text-sm">by {item.author}</p>
                                            <p className="text-blue-600 font-semibold mt-2">${item.price}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 mt-4 pt-4 border-t border-gray-100">
                                        <div className="flex items-center gap-2">
                                            {isEditing && selectedItem?.id === item.id ? (
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="number"
                                                        value={quantity}
                                                        onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                                        min="1"
                                                        className="w-20 h-8 text-center border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                                    />
                                                </div>
                                            ) : (
                                                <>
                                                    <button 
                                                        onClick={() => handleEdit(item)} 
                                                        className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors shrink-0"
                                                    >
                                                        <Minus className="w-4 h-4 text-gray-600" />
                                                    </button>
                                                    <span className="w-10 text-center font-medium">{item.quantity || 1}</span>
                                                    <button 
                                                        onClick={() => handleEdit(item)} 
                                                        className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors shrink-0"
                                                    >
                                                        <Plus className="w-4 h-4 text-gray-600" />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold text-gray-900">${item.subtotal}</span>
                                            {isEditing && selectedItem?.id === item.id ? (
                                                <div className="flex items-center gap-2">
                                                    <button 
                                                        onClick={() => editQuantityAPI(item.id)} 
                                                        className="text-green-600 hover:text-green-700 transition-colors shrink-0"
                                                    >
                                                        <Check className="w-5 h-5" />
                                                    </button>
                                                    <button 
                                                        onClick={cancelEdit} 
                                                        className="text-red-500 hover:text-red-700 transition-colors shrink-0"
                                                    >
                                                        <X className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <button 
                                                    onClick={() => handleEdit(item)} 
                                                    className="text-blue-600 hover:text-blue-700 transition-colors shrink-0"
                                                >
                                                    <Edit2 className="w-5 h-5" />
                                                </button>
                                            )}
                                            <button onClick={() => handleDelete(item)} className="text-red-500 hover:text-red-700 transition-colors shrink-0">
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Desktop Layout */}
                                <div className="hidden md:grid md:grid-cols-12 gap-4 items-center">
                                    <div className="col-span-6 flex items-center gap-4">
                                        <div className="w-20 h-28 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                            <img
                                                src={`${import.meta.env.VITE_IMG_URL}${item.image}`}
                                                alt={item.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{item.title}</h3>
                                            <p className="text-gray-600 text-sm">by {item.author}</p>
                                        </div>
                                    </div>
                                    <div className="col-span-2 text-center">
                                        <span className="text-gray-900">${item.price}</span>
                                    </div>
                                    <div className="col-span-2">
                                        <div className="flex items-center justify-center gap-2">
                                            {isEditing && selectedItem?.id === item.id ? (
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="number"
                                                        value={quantity}
                                                        onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                                        min="1"
                                                        className="w-20 h-10 text-center border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                                    />
                                                    <button
                                                        onClick={() => editQuantityAPI(item.id)}
                                                        className="p-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shrink-0"
                                                    >
                                                        <Check className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={cancelEdit}
                                                        className="p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shrink-0"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <button
                                                        onClick={() => handleEdit(item)}
                                                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors shrink-0"
                                                    >
                                                        <Edit2 className="w-4 h-4" />
                                                    </button>
                                                    <span className="w-10 text-center font-medium">{item.quantity || 1}</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-span-2 text-right flex items-center justify-end gap-4">
                                        <span className="font-bold text-gray-900">${item.subtotal}</span>
                                        <button onClick={() => handleDelete(item)} className="text-red-500 hover:text-red-700 transition-colors shrink-0">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Cart Footer */}
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <Link to="/shop" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors whitespace-nowrap">
                                <ArrowLeft className="w-4 h-4" />
                                Continue Shopping
                            </Link>
                            <div className="flex flex-col md:flex-row items-center gap-4">
                                <div className="text-right">
                                    <p className="text-sm text-gray-600">Total</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        ${items.reduce((total, item) => total + parseFloat(item.subtotal), 0).toFixed(2)}
                                    </p>
                                </div>
                                <Link to="/checkout" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap">
                                    Proceed to Checkout
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {isVisible && <ConfirmModal onClose={closeModal} onConfirm={deleteItemAPI} />}
        </div>
    )
}

export default Cart