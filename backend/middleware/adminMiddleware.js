import db from '../config/db_connection.js'

export const verifyAdminRole = async (req, res, next) => {
    const id = req.user.id
    const role = req.user.role

    try {
        const [rows] = await db.execute(
            'select * from users where id = ?',
            [id]
        )

        if (!rows) return res.status(404).json({ message: 'User does not exist.' })

        if (role !== rows[0].role) {
            return res.status(403).json({ message: 'Admin role required.' })
        }
    } catch (error) {
        console.log(error)
    }

    next()
}