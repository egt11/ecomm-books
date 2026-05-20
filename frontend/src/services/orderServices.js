import api from "./api.js";

export const checkout = async (userId, order) => {
    const response = await api.post(`/users/${userId}/orders`, order)

    return response
}