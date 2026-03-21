import { getAllProducts, getOneProduct, addOneProduct, editOneProduct, deleteOneProduct, checkDuplicateProduct, getFeaturedProducts, getSearchProduct, getProductByCategory } from "../models/productModel.js";
import fs from 'fs/promises'
import path from "path"

export const getProducts = async (req, res) => {
    const { search, category } = req.query

    try {
        if (search) {
            const products = await getSearchProduct(search)

            return res.status(200).json({ products })
        }

        if (category) {
            const products = await getProductByCategory(category)

            return res.status(200).json({ products })
        }

        const products = await getAllProducts()

        return res.status(200).json({ products })
    } catch (error) {
        console.log(error)
    }
}

export const getProductById = async (req, res) => {
    const productId = req.params.id

    try {
        const product = await getOneProduct(productId)
        if (!product) return res.status(404).json({ message: 'Product not found.' })

        return res.status(200).json({ product })

    } catch (error) {
        console.log(error)
    }
}

export const getFeatured = async (req, res) => {
    try {
        const products = await getFeaturedProducts()

        return res.status(200).json({ products })
    } catch (error) {
        console.log(error)
    }
}

export const addProduct = async (req, res) => {
    const { title, author, description, price, stock, category } = req.body
    const image = req.file?.filename

    if (!title || !author || !price || !category) return res.status(400).json({ message: 'Please fill up title, author, price, and category' })

    try {
        const storedProduct = await checkDuplicateProduct(title, author)
        if (storedProduct) return res.status(409).json({ message: 'Product already exists.' })

        const newProduct = {
            title,
            author,
            description: description || '',
            price,
            stock: stock || 0,
            categoryId: category,
            image: image || null
        }

        const result = await addOneProduct(newProduct)
        if (result < 1) return res.status(400).json({ message: 'Error adding new product.' })

        return res.status(201).json({ message: 'Product added successfully.' })
    } catch (error) {
        console.log(error)
    }
}

export const editProduct = async (req, res) => {
    const productId = req.params.id
    const { title, author, description, price, stock, category } = req.body
    const image = req.file?.filename

    if (!title || !author || !price || !category) {
        if (req.file) {
            const deleteFilePath = path.join('uploads', req.file.filename)
            await fs.unlink(deleteFilePath)
        }

        return res.status(400).json({ message: 'Please fill up title, author, price, and category' })
    }

    try {
        const product = await getOneProduct(productId)
        if (!product) return res.status(404).json({ message: 'Product not found.' })

        if (product.image_url && image) {
            const filePath = path.join('uploads', product.image_url)

            try {
                await fs.unlink(filePath)
            } catch (error) {
                console.log(error)
            }
        }

        const editedProduct = {
            id: productId,
            title,
            author,
            description: description || '',
            price,
            stock: stock || 0,
            categoryId: category,
            image: image || null
        }

        const result = await editOneProduct(editedProduct)
        if (result < 1) return res.status(400).json({ message: 'Failed to edit product.' })

        return res.status(201).json({ message: 'Product edited successfully.' })
    } catch (error) {
        console.log(error)
    }
}

export const deleteProduct = async (req, res) => {
    const productId = req.params.id

    try {
        const product = await getOneProduct(productId)
        if (!product) return res.status(404).json({ message: 'Product not found.' })

        if (product.image_url) {
            const filePath = path.join('uploads', product.image_url)

            try {
                await fs.unlink(filePath)
            } catch (error) {
                console.log(error)
            }
        }

        const result = await deleteOneProduct(productId)
        if (result < 1) return res.status(404).json({ message: 'Failed to delete product.' })

        return res.status(200).json({ message: 'Product deleted successfully.' })
    } catch (error) {
        console.log(error)
    }
}