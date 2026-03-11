import db from '../config/db_connection.js'

export const getAllProducts = async () => {
    try {
        const [rows] = await db.execute('select * from products')

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const getOneProduct = async (id) => {
    try {
        const [rows] = await db.execute(
            'select * from products where id = ?',
            [id]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const addOneProduct = async (newProduct) => {
    const { name, description, price, stock, categoryId, image } = newProduct

    try {
        const [result] = await db.execute(
            'insert into products (name, description, price, stock, category_id, image_url) values (?, ?, ?, ?, ?, ?)',
            [name, description, price, stock, categoryId, image]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const editOneProduct = async (editedProduct) => {
    const { id, name, description, price, stock, categoryId, image } = editedProduct

    try {
        const [result] = await db.execute(
            'update products set name = ?, description = ?, price = ?, stock = ?, category_id = ?, image_url = ? where id = ?',
            [name, description, price, stock, categoryId, image, id]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const deleteOneProduct = async (id) => {
    try {
        const [result] = await db.execute(
            'delete from products where id = ?',
            [id]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

