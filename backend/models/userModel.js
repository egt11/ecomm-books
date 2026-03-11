import db from '../config/db_connection.js'

export const getAllUsers = async () => {
    try {
        const [rows] = await db.execute('select * from users')

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const getOneUser = async (id) => {
    try {
        const [rows] = await db.execute(
            'select * from users where id = ?',
            [id]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const addOneUser = async (newUser) => {
    const { firstName, lastName, email, password, role } = newUser

    try {
        const [result] = await db.execute(
            'insert into users (firstname, lastname, email, `password`, `role`) values (?, ?, ?, ?, ?)',
            [firstName, lastName, email, password, role]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const editOneUser = async (editUser) => {
    const { id, firstName, lastName, email, password, role } = editUser

    try {
        const [result] = await db.execute(
            'update users set firstname = ?, lastname = ?, email = ?, `password` = ?, `role` = ? where id = ?',
            [firstName, lastName, email, password, role, id]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const deleteOneUser = async (id) => {
    try {
        const [result] = await db.execute(
            'delete from users where id = ?',
            [id]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const checkDuplicateEmail = async (email, id) => {
    try {
        const [rows] = await db.execute(
            'select * from users where email = ? and not id = ?',
            [email, id]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}