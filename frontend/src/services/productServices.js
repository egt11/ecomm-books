import api from "./api.js";

export const getAllProducts = async () => {
    const response = api.get('/products')

    return response
}

export const getFeaturedProducts = async () => {
    const response = api.get('/products/featured')

    return response
}