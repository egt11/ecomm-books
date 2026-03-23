import api from './api.js';

export const addToCart = async (userId, item) => {
    const response = await api.post(`/users/${userId}/carts`, item)
    
    return response
}