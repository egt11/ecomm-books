import db from '../config/db_connection.js'

export const getAllCategories = async () => {
    try {
        const [rows] = await db.execute('select * from categories')

        return rows
    } catch (error) {
        console.log(error)
    }
}