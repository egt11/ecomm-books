import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export const verifyToken = (req, res, next) => {
    const header = req.headers.authorization
    if (!header) return res.status(400).json({ message: 'No token provided.' })

    const token = header.split(" ")[1]

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_STRING)
        if (!decodedToken) return res.status(400).json({ message: 'Invalid token provided.' })

        req.user = decodedToken
        next()
    } catch (error) {
        console.log(error)
    }
}

