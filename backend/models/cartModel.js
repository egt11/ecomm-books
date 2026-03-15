import db from '../config/db_connection.js'

export const createOneCart = async (userId) => {
    try {
        const [result] = await db.execute(
            'insert into carts (user_id) value (?)',
            [userId]
        )

        return result
    } catch (error) {
        console.log(error)
    }
}

export const getOneCart = async (userId) => {
    try {
        const [rows] = await db.execute(
            'select * from carts where user_id = ?',
            [userId]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

// export const deleteOneCart = async (userId) => {
//     try {
//         const [result] = await db.execute(
//             'delete from carts where user_id = ?',
//             [userId]
//         )

//         return result.affectedRows
//     } catch (error) {
//         console.log(error)
//     }
// }