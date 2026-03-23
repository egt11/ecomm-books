import api from "./api.js";

export const getUser = async (id) => {
    const response = await api.get(`/users/${id}`)

    return response
}