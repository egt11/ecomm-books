import { createOneCart, getOneCart } from "../models/cartModel.js";
import { getItemFromCart, addItemToCart, updateItemQuantity, deleteItemFromCart, getItemsFromCart } from "../models/cartItemsModel.js";


export const addToCart = async (req, res) => {
    const sessionId = req.user.id
    const userId = Number(req.params.id)
    const { productId, quantity } = req.body

    if (!sessionId) return res.status(400).json({ message: 'You must be logged in to add items to your cart.' })

    if (sessionId !== userId) return res.status(400).json({ message: 'Wrong user' })

    if (!productId || !quantity) return res.status(400).json({ message: 'Please input product quantity' })

    try {
        const userCart = await getOneCart(userId)

        if (userCart) {
            const cartId = userCart.id

            const storedItem = await getItemFromCart(productId, cartId)

            if (storedItem) {
                const storedQuantity = storedItem.quantity
                const newQuantity = storedQuantity + quantity

                const result = await updateItemQuantity(cartId, productId, newQuantity)

                if (result < 1) return res.status(400).json({ message: 'Error adding item to cart.' })

                return res.status(200).json({ message: 'Item added to cart successfully.' })
            } else {
                const result = await addItemToCart(cartId, productId, quantity)

                if (result < 1) return res.status(400).json({ message: 'Error adding item to cart.' })

                return res.status(200).json({ message: 'Item added to cart successfully.' })
            }
        } else {
            const newCart = await createOneCart(userId)
            const newCartId = newCart.insertId

            const result = await addItemToCart(newCartId, productId, quantity)

            if (result < 1) return res.status(400).json({ message: 'Error adding item to cart.' })

            return res.status(200).json({ message: 'Item added to cart successfully.' })
        }

    } catch (error) {
        console.log(error)
    }
}

export const editItemFromCart = async (req, res) => {
    const sessionId = req.user.id
    const userId = Number(req.params.id)
    const { productId, quantity } = req.body

    if (!productId || !quantity) return res.status(400).json({ message: 'Please input product quantity' })

    try {
        const cart = await getOneCart(sessionId)
        if (userId !== cart?.user_id) return res.status(400).json({ message: 'Wrong cart.' })
        const cartId = cart?.id

        const result = await updateItemQuantity(cartId, productId, quantity)

        if (result < 1) return res.status(400).json({ message: 'Failed to edit item quantity.' })

        return res.status(200).json({ message: 'Item edited successfully.' })
    } catch (error) {
        console.log(error)
    }
}

export const deleteFromCart = async (req, res) => {
    const sessionId = req.user.id
    const userId = Number(req.params.userId)
    const productId = Number(req.params.productId)

    try {
        const cart = await getOneCart(sessionId)
        if (userId !== cart?.user_id) return res.status(400).json({ message: 'Wrong cart.' })
        const cartId = cart?.id

        const result = await deleteItemFromCart(productId, cartId)

        if (result < 1) return res.status(400).json({ message: 'Error removing item from cart.' })

        return res.status(200).json({ message: 'Item removed successfully' })
    } catch (error) {
        console.log(error)
    }
}

export const getAllCartItems = async (req, res) => {
    const sessionId = req.user.id
    const userId = Number(req.params.id)

    try {
        const cart = await getOneCart(sessionId)
        if (userId !== cart?.user_id) return res.status(400).json({ message: 'Wrong cart.' })
        const cartId = cart?.id

        const items = await getItemsFromCart(cartId)

        return res.status(200).json({ items })
    } catch (error) {
        console.log(error)
    }
}