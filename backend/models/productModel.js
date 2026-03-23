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
            'select p.title, p.author, p.description, p.price, p.stock, p.image_url, c.name as category from products p inner join categories c on p.category_id = c.id where p.id = ?',
            [id]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const checkDuplicateProduct = async (name, author) => {
    try {
        const [rows] = await db.execute(
            'select * from products where title like ? and author like ?',
            [name, author]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const addOneProduct = async (newProduct) => {
    const { title, author, description, price, stock, image, categoryId } = newProduct

    try {
        const [result] = await db.execute(
            'insert into products (title, author, description, price, stock, image_url, category_id) values (?, ?, ?, ?, ?, ?, ?)',
            [title, author, description, price, stock, image, categoryId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const editOneProduct = async (editedProduct) => {
    const { id, title, author, description, price, stock, image, categoryId } = editedProduct

    try {
        const [result] = await db.execute(
            'update products set title = ?, author = ?, description = ?, price = ?, stock = ?, image_url = ?, category_id = ? where id = ?',
            [title, author, description, price, stock, image, categoryId, id]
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

export const getOrderProducts = async (ids, placeholders) => {
    try {
        const [rows] = await db.execute(
            `select * from products where id in (${placeholders})`,
            ids
        )

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const getFeaturedProducts = async () => {
    try {
        const [rows] = await db.execute(
            'select p.title, p.price, p.image_url, c.name as category from products p inner join categories c on p.category_id = c.id where not c.parent_id = 2 limit 4'
        )

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const getSearchProduct = async (search) => {
    try {
        const [rows] = await db.query(
            `select * from products where title like '%${search}%' or author like '%${search}%'`,
            [search]
        )

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const getProductByCategory = async (categoryId) => {
    try {
        const [rows] = await db.execute(
            'select * from products where category_id = ?',
            [categoryId]
        )

        return rows
    } catch (error) {
        console.log(error)
    }
} 



