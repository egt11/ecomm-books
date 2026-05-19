import db from '../config/db_connection.js'

export const getAllAddresses = async () => {
    try {
        const [rows] = await db.execute('select * from addresses')

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const deleteOneAddress = async (addressId) => {
    try {
        const [result] = await db.execute(
            'delete from addresses where id = ?',
            [addressId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const getUserAllAddresses = async (userId) => {
    try {
        const [rows] = await db.execute(
            'select * from addresses where user_id = ?',
            [userId]
        )

        return rows
    } catch (error) {
        console.log(error)
    }
}

export const getUserOneAddress = async (userId, addressId) => {
    try {
        const [rows] = await db.execute(
            'select * from addresses where user_id = ? and id = ?',
            [userId, addressId]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const getUserAddressLabel = async (userId, label) => {
    try {
        const [rows] = await db.execute(
            'select * from addresses where user_id = ? and label = ?',
            [userId, label]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const checkDuplicateAddress = async (userId, label, addressId) => {
    try {
        const [rows] = await db.execute(
            'select * from addresses where user_id = ? and label = ? and not id = ?',
            [userId, label, addressId]
        )

        return rows[0]
    } catch (error) {
        console.log(error)
    }
}

export const addOneAddress = async (newAddress) => {
    const { userId, region, province, city, barangay, street, postal, label } = newAddress

    try {
        const [result] = await db.execute(
            'insert into addresses (user_id, region, province, city, barangay, street, postal, label) values (?, ?, ?, ?, ?, ?, ?, ?)',
            [userId, region, province, city, barangay, street, postal, label]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const editOneAddress = async (editedAddress) => {
    const { userId, addressId, region, province, city, barangay, street, postal, label } = editedAddress

    try {
        const [result] = await db.execute(
            'update addresses set region = ?, province = ?, city = ?, barangay = ?, street = ?, postal = ?, label = ? where user_id = ? and id = ?',
            [region, province, city, barangay, street, postal, label, userId, addressId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}

export const deleteUserAddress = async (addressId, userId) => {
    try {
        const [result] = await db.execute(
            'delete from addresses where id = ? and user_id = ?',
            [addressId, userId]
        )

        return result.affectedRows
    } catch (error) {
        console.log(error)
    }
}