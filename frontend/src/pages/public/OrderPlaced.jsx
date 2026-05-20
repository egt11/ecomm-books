import React from 'react'
import { Link } from 'react-router'
import { CheckCircle, ShoppingBag, Package, Truck } from 'lucide-react'

const OrderPlaced = () => {
    return (
        <div className="bg-gray-50 min-h-screen flex items-center justify-center py-12">
            <div className="container mx-auto px-6 max-w-2xl">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12 text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                        Order Placed Successfully!
                    </h1>
                    
                    <p className="text-gray-600 mb-6">
                        Thank you for your purchase. Your order has been received and is being processed.
                    </p>
                    
                    <div className="border-t border-gray-200 pt-6 mb-6">
                        <div className="flex flex-col gap-4 text-left max-w-sm mx-auto">
                            <div className="flex items-center gap-3">
                                <Truck className="w-5 h-5 text-blue-600" />
                                <span className="text-gray-700">Estimated delivery: 3-5 business days</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link 
                            to="/shop" 
                            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                        >
                            <ShoppingBag className="w-4 h-4" />
                            Continue Shopping
                        </Link>
                        <Link 
                            to="/user-orders" 
                            className="inline-flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                        >
                            View My Orders
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OrderPlaced