import db from '../config/db_connection.js'
import { getOneUser } from '../models/userModel.js'

export const verifyAdminRole = async (req, res, next) => {
    const id = req.user.id

    try {
        const user = await getOneUser(id)

        if (!user) return res.status(404).json({ message: 'User does not exist.' })

        if (user.role !== 'admin') {
            return res.status(403).json({ message: 'Admin role required.' })
        }
    } catch (error) {
        console.log(error)
    }

    next()
}