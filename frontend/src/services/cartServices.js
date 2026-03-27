import api from './api.js';

export const addToCart = async (userId, item) => {
    const response = await api.post(`/users/${userId}/carts`, item)
    
    return response
}

export const getItemsFromCart = async (userId) => {
    const response = await api.get(`/users/${userId}/carts`)

    return response
}

export const deleteItemFromCart = async (userId, productId) => {
    const response = await api.delete(`/users/${userId}/carts/${productId}`)

    return response
}

export const editItemQuantity = async (userId, item) => {
    const response = await api.put(`/users/${userId}/carts`, item)

    return response
}