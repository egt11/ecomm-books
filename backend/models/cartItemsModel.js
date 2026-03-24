import db from '../config/db_connection.js'

export const getItemFromCart = async (productId, cartId) => {
    try {
        const [rows] = await db.execute(
            'select * from cart_items where product_id = ? and cart_id = ?',
            [productId, cartId]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const getItemsFromCart = async (cartId) => {
    try {
        const [rows] = await db.execute(
            'select p.id, p.title, p.author, p.price, p.image_url as image, ci.quantity, p.price * ci.quantity as subtotal from products p inner join cart_items ci on p.id = ci.product_id where ci.cart_id = ?',
            [cartId]
        )

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const addItemToCart = async (cartId, productId, quantity) => {
    try {
        const [result] = await db.execute(
            'insert into cart_items (cart_id, product_id, quantity) values (?, ?, ?)',
            [cartId, productId, quantity]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const updateItemQuantity = async (cartId, productId, quantity) => {
    try {
        const [result] = await db.execute(
            'update cart_items set quantity = ? where product_id = ? and cart_id = ?',
            [quantity, productId, cartId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const deleteItemFromCart = async (productId, cartId) => {
    try {
        const [result] = await db.execute(
            'delete from cart_items where product_id = ? and cart_id = ?',
            [productId, cartId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}