import db from '../config/db_connection.js'

export const getAllCategories = async () => {
    try {
        const [rows] = await db.execute('select * from categories where parent_id is not null')

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const getCategoryById = async (categoryId) => {
    try {
        const [rows] = await db.execute(
            'select * from categories where id = ?',
            [categoryId])

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const getOneCategoryByName = async (name) => {
    try {
        const [rows] = await db.execute(
            'select * from categories where name= ?',
            [name])

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const checkDuplicateCategory = async (categoryId, name) => {
    try {
        const [rows] = await db.execute(
            'select * from categories where name = ? and not id = ?',
            [name, categoryId]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const addOneCategory = async (newCategory) => {
    const { name, description, parentId } = newCategory

    try {
        const [result] = await db.execute(
            'insert into categories (name, description, parent_id) values (?, ?, ?)',
            [name, description, parentId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const deleteOneCategory = async (categoryId) => {
    try {
        const [result] = await db.execute(
            'delete from categories where id = ?',
            [categoryId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const editOneCategory = async (editedCategory) => {
    const { categoryId, name, description, parentId } = editedCategory

    try {
        const [result] = await db.execute(
            'update categories set name = ?, description = ?, parent_id = ? where id = ?',
            [name, description, parentId, categoryId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

