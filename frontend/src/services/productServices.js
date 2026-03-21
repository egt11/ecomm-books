import api from "./api.js";

export const getAllProducts = async () => {
    const response = api.get('/products')

    return response
}

export const getOneProduct = async (id) => {
    const response = api.get(`/products/${id}`)

    return response
}

export const getFeaturedProducts = async () => {
    const response = api.get('/products/featured')

    return response
}

export const searchProduct = async (search) => {
    const response = api.get(`/products/?search=${search}`)

    return response
}

export const filterProducts = async (filter) => {
    const response = api.get(`/products/?category=${filter}`)

    return response
}