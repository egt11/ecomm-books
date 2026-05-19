import React from 'react'
import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import {
    addUserAddress,
    deleteUserAddress,
    editUserAddress,
    getUserAddresses
} from '../../services/addressServices'
import Loading from '../../components/Loading'
import ConfirmModal from '../../components/ConfirmModal'
import Success from '../../components/Success'
import { Link } from 'react-router'
import { ArrowLeft, Plus, Edit2, Trash2, MapPin, Home, Building2, MapPinned, Truck, X, CheckCircle } from 'lucide-react'

const Address = () => {
    const { loginInfo, loading } = useAuth()

    const [addresses, setAddresses] = useState([])
    const [selectedAddress, setSelectedAddress] = useState(null)

    const [formData, setFormData] = useState({
        label: '',
        street: '',
        barangay: '',
        city: '',
        province: '',
        region: '',
        postal: ''
    })

    const [isFormVisible, setIsFormVisible] = useState(false)
    const [isModalVisible, setIsModalVisible] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [success, setSuccess] = useState(null)

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleAdd = () => {
        setSelectedAddress(null)
        setIsEditing(false)

        setFormData({
            label: '',
            street: '',
            barangay: '',
            city: '',
            province: '',
            region: '',
            postal: ''
        })

        setIsFormVisible(true)
    }

    const handleEdit = (address) => {
        setSelectedAddress(address)
        setIsEditing(true)

        setFormData({
            label: address.label || '',
            street: address.street || '',
            barangay: address.barangay || '',
            city: address.city || '',
            province: address.province || '',
            region: address.region || '',
            postal: address.postal || ''
        })

        setIsFormVisible(true)
    }

    const handleDelete = (address) => {
        setSelectedAddress(address)
        setIsModalVisible(true)
    }

    const addAddressAPI = async () => {
        try {
            const userId = loginInfo?.id

            const response = await addUserAddress(
                userId,
                formData
            )

            setSuccess(response?.data?.message)

            const addresses = await getUserAddresses(userId)
            setAddresses(addresses?.data?.addresses)
        } catch (error) {
            console.log(error)
        } finally {
            setIsFormVisible(false)
        }
    }

    const editAddressAPI = async () => {
        try {
            const userId = loginInfo?.id
            const addressId = selectedAddress.id
            const response = await editUserAddress(userId, formData, addressId)

            setSuccess(response?.data?.message)

            const addresses = await getUserAddresses(userId)
            setAddresses(addresses?.data?.addresses)
        } catch (error) {
            console.log(error)
        } finally {
            setIsFormVisible(false)
        }
    }

    const deleteAddressAPI = async () => {
        try {
            const userId = loginInfo?.id
            const addressId = selectedAddress.id

            const response = await deleteUserAddress(
                userId,
                addressId
            )

            setSuccess(response?.data?.message)

            const addresses = await getUserAddresses(userId)
            setAddresses(addresses?.data?.addresses)
        } catch (error) {
            console.log(error)
        } finally {
            setIsModalVisible(false)
            setSelectedAddress(null)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSuccess(null)

        if (isEditing) {
            editAddressAPI()
        } else {
            addAddressAPI()
        }
    }

    const cancelEdit = () => {
        setSelectedAddress(null)
        setIsFormVisible(false)
        setIsEditing(false)
    }

    const closeModal = () => {
        setIsModalVisible(false)
    }

    useEffect(() => {
        if (!loginInfo?.id) return

        setSuccess(null)

        const fetchAddresses = async () => {
            try {
                const addresses = await getUserAddresses(loginInfo.id)
                setAddresses(addresses?.data?.addresses)
            } catch (error) {
                console.log(error)
            }
        }

        fetchAddresses()
    }, [loginInfo?.id])

    if (loading) return <Loading />

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-6 max-w-4xl">
                {/* Header */}
                <div className="mb-8">
                    <div className="mb-6">
                        <Link to="/cart" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                            Go to Cart
                        </Link>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">My Addresses</h1>
                            <p className="text-gray-600 mt-1">Manage your shipping addresses</p>
                        </div>

                        <button
                            className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
                            onClick={handleAdd}
                        >
                            <Plus className="w-4 h-4" />
                            Add New Address
                        </button>
                    </div>
                </div>

                {/* Success Message */}
                {success && (
                    <div className="mb-6">
                        <Success message={success} />
                    </div>
                )}

                {/* Address List */}
                {addresses.length > 0 ? (
                    <div className="space-y-4">
                        {addresses.map((address) => (
                            <div
                                key={address.id}
                                className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Home className="w-5 h-5 text-blue-600" />
                                            <h3 className="font-semibold text-gray-900 text-lg">{address.label}</h3>
                                            {address.isDefault && (
                                                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">
                                                    <CheckCircle className="w-3 h-3" />
                                                    Default
                                                </span>
                                            )}
                                        </div>
                                        <div className="space-y-0.5 text-gray-600 ml-7">
                                            <p>{address.street}</p>
                                            <p>{address.barangay}, {address.city}</p>
                                            <p>{address.province}, {address.region}</p>
                                            <p>Postal Code: {address.postal}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-2 ml-7 sm:ml-0">
                                        <button
                                            onClick={() => handleEdit(address)}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(address)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
                        <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No addresses yet</h3>
                        <p className="text-gray-500 mb-6">Add your first shipping address to get started</p>
                        <button
                            onClick={handleAdd}
                            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            Add New Address
                        </button>
                    </div>
                )}

                {/* Address Form Modal */}
                {isFormVisible && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
                        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
                            <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-blue-600" />
                                        <h2 className="text-xl font-semibold text-gray-900">
                                            {isEditing ? 'Edit Address' : 'Add New Address'}
                                        </h2>
                                    </div>
                                    <button
                                        onClick={cancelEdit}
                                        className="text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="p-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            <div className="flex items-center gap-1">
                                                <Home className="w-3.5 h-3.5" />
                                                <span>Address Label</span>
                                            </div>
                                        </label>
                                        <input
                                            type="text"
                                            name="label"
                                            placeholder="e.g., Home, Office, School"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            onChange={handleChange}
                                            value={formData.label}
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
                                            name="street"
                                            placeholder="House number, street name"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            onChange={handleChange}
                                            value={formData.street}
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
                                            name="barangay"
                                            placeholder="Enter your barangay"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            onChange={handleChange}
                                            value={formData.barangay}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            <div className="flex items-center gap-1">
                                                <Building2 className="w-3.5 h-3.5" />
                                                <span>City/Municipality</span>
                                            </div>
                                        </label>
                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="Enter your city or municipality"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            onChange={handleChange}
                                            value={formData.city}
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
                                            name="province"
                                            placeholder="Enter your province"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            onChange={handleChange}
                                            value={formData.province}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            <div className="flex items-center gap-1">
                                                <Building2 className="w-3.5 h-3.5" />
                                                <span>Region</span>
                                            </div>
                                        </label>
                                        <input
                                            type="text"
                                            name="region"
                                            placeholder="Enter your region"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            onChange={handleChange}
                                            value={formData.region}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                                        <input
                                            type="text"
                                            name="postal"
                                            placeholder="Enter postal code"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                                            onChange={handleChange}
                                            value={formData.postal}
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                                    >
                                        {isEditing ? 'Update Address' : 'Save Address'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={cancelEdit}
                                        className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>

            {/* Confirm Delete Modal */}
            {isModalVisible && (
                <ConfirmModal
                    onClose={closeModal}
                    onConfirm={deleteAddressAPI}
                />
            )}
        </div>
    )
}

export default Address