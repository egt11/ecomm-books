import api from './api.js';

export const getUserAddresses = async (userId) => {
    const response = await api.get(`/users/${userId}/addresses`)

    return response
}

export const deleteUserAddress = async (userId, addressId) => {
    const response = await api.delete(`/users/${userId}/addresses/${addressId}`)

    return response
}

export const addUserAddress = async (userId, newAddress) => {
    const response = await api.post(`/users/${userId}/addresses`, newAddress)

    return response
}

export const editUserAddress = async (userId, editedAddress, addressId) => {
    const response = await api.put(`/users/${userId}/addresses/${addressId}`, editedAddress)

    return response
}