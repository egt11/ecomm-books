import api from "./api.js";

export const getFeaturedProducts = async () => {
    const response = api.get('/products/featured')

    return response
}