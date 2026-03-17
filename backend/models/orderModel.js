import db from '../config/db_connection.js'


export const getAllOrders = async () => {
    try {
        const [rows] = await db.execute('select * from orders')

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const getAllUserOrders = async (userId) => {
    try {
        const [rows] = await db.execute(
            'select * from orders where user_id = ?',
            [userId]
        )

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const getOneUserOrder = async (userId) => {
    try {
        const [rows] = await db.execute(
            'select * from orders where user_id = ?',
            [userId]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const updateOneOrderStatus = async (userId, status, orderId) => {
    try {
        const [result] = await db.execute(
            'update orders set `status` = ? where user_id = ? and id = ?',
            [status, userId, orderId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const deleteOneOrder = async (orderId) => {
    try {
        const [result] = await db.execute(
            'delete from orders where id = ?',
            [orderId]
        )
        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const addOneOrder = async (userId, addressId, totalPrice, products) => {
    const connection = await db.getConnection()

    try {
        await connection.beginTransaction()

        const [result] = await connection.execute(
            'insert into orders (user_id, address_id, total_price) values (?, ?, ?)',
            [userId, addressId, totalPrice])

        const orderId = result.insertId

        const values = products.map(product => [
            orderId, product.id, product.quantity, product.price
        ])

        await connection.query(
            'insert into order_items (order_id, product_id, quantity, price) values ?',
            [values])

        const cases = products.map(product =>
            `when ${Number(product.id)} then stock - ${Number(product.quantity)}`
        ).join(" ")

        const ids = products.map(product => product.id)

        await connection.query(
            `update products set stock = case id ${cases} end where id in (${ids})`
        )

        await connection.commit()

        return orderId
    } catch (error) {
        await connection.rollback()
        throw error
    } finally {
        connection.release()
    }
}

