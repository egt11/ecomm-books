import api from "./api.js";

export const registerUser = async (newUser) => {
    const response = await api.post('/auth/register', newUser)

    return response
}

export const loginUser = async (userData) => {
    const response = await api.post('/auth/login', userData)

    return response
}