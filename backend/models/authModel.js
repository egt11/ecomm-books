import db from '../config/db_connection.js'


export const getUserByEmail = async (email) => {
    try {
        const [rows] = await db.execute(
            'select * from users where email = ?',
            [email])
        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const registerUser = async (firstName, lastName, email, password) => {
    try {
        await db.execute(
            'insert into users (firstname, lastname, email, `password`) values (?, ?, ?, ?)',
            [firstName, lastName, email, password]
        )
    } catch (error) {
        console.log(error)
    }
}